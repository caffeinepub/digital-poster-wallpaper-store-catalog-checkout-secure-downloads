import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

import AccessControl "authorization/access-control";
import Stripe "stripe/stripe";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import OutCall "http-outcalls/outcall";

actor {
  // Include prefabricated mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  //-------------------------------------------
  // Types & Data Models
  //-------------------------------------------
  public type ProductType = {
    #poster;
    #wallpaper;
  };

  public type Product = {
    id : Text;
    title : Text;
    description : Text;
    productType : ProductType;
    category : Text;
    priceCents : Nat; // USD in cents
    available : Bool;
    createdAt : Time.Time;
    previewImage : Storage.ExternalBlob;
    digitalFiles : [Storage.ExternalBlob];
  };

  public type OrderStatus = {
    #pending;
    #paid : { stripeSessionId : Text };
    #cancelled;
  };

  public type Order = {
    id : Text;
    user : Principal;
    items : [Text]; // Product IDs
    totalCents : Nat;
    createdAt : Time.Time;
    status : OrderStatus;
  };

  public type CartItem = {
    productId : Text;
    quantity : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  //-------------------------------------------
  // Data Structures
  //-------------------------------------------
  let products = Map.empty<Text, Product>();
  let orders = Map.empty<Text, Order>();
  let userCarts = Map.empty<Principal, List.List<CartItem>>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var stripeSecretKey : ?Text = null;

  //-------------------------------------------
  // User Profile Management
  //-------------------------------------------
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not (Principal.equal(caller, user) or AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  //-------------------------------------------
  // Product Management
  //-------------------------------------------
  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    products.add(product.id, product);
  };

  public query func getProducts() : async [Product] {
    // Public browsing - no authentication required (guests allowed)
    products.values().toArray();
  };

  //-------------------------------------------
  // Cart Management
  //-------------------------------------------
  public shared ({ caller }) func addToCart(productId : Text, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add items to cart");
    };

    let currentCart = switch (userCarts.get(caller)) {
      case (null) { List.empty<CartItem>() };
      case (?cart) { cart };
    };

    if (currentCart.size() >= 50) {
      Runtime.trap("Cart is full. Please remove items first.");
    };

    currentCart.add({ productId; quantity });
    userCarts.add(caller, currentCart);
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear cart");
    };
    userCarts.remove(caller);
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cart");
    };
    switch (userCarts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  //-------------------------------------------
  // Checkout & Payment - Stripe Integration
  //-------------------------------------------
  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can checkout");
    };

    // Verify products exist and calculate total
    let validatedItems = items.map(
      func(item) {
        // Validate product exists (simulated check using productName)
        let productExists = products.values().toArray().find(
          func(p) {
            p.title == item.productName;
          }
        ) != null;
        if (not productExists) {
          Runtime.trap("Product does not exist: " # item.productName);
        } else {
          item;
        };
      }
    );

    if (validatedItems.size() > 4000) {
      Runtime.trap("Cart is too big");
    };

    let stripeConfig = switch (stripeSecretKey) {
      case (null) { Runtime.trap("Stripe must be configured") };
      case (?key) {
        {
          secretKey = key;
          allowedCountries = ["US"];
        };
      };
    };

    // Create Stripe Checkout Session
    await Stripe.createCheckoutSession(
      stripeConfig,
      caller,
      validatedItems,
      successUrl,
      cancelUrl,
      transform,
    );
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeSecretKey := ?config.secretKey;
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    let stripeConfig = switch (stripeSecretKey) {
      case (null) { Runtime.trap("Stripe must be configured") };
      case (?key) {
        {
          secretKey = key;
          allowedCountries = ["US"];
        };
      };
    };
    await Stripe.getSessionStatus(stripeConfig, sessionId, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  //-------------------------------------------
  // Digital Delivery & Downloads
  //-------------------------------------------
  public query ({ caller }) func getDownloads(user : Principal) : async [Storage.ExternalBlob] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access downloads");
    };
    if (not (Principal.equal(caller, user) or AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Can only view your own downloads");
    };

    let digitalFilesList = List.empty<Storage.ExternalBlob>();

    // Iterate through all orders to find user's paid orders
    for ((orderId, order) in orders.entries()) {
      if (Principal.equal(order.user, user)) {
        switch (order.status) {
          case (#paid(_)) {
            // User has paid for this order, grant access to digital files
            for (productId in order.items.values()) {
              switch (products.get(productId)) {
                case (null) { () };
                case (?product) {
                  for (file in product.digitalFiles.values()) {
                    digitalFilesList.add(file);
                  };
                };
              };
            };
          };
          case (_) { () }; // Skip non-paid orders
        };
      };
    };

    digitalFilesList.toArray();
  };

  //-------------------------------------------
  // Admin Functions
  //-------------------------------------------
  public query func isStripeConfigured() : async Bool {
    // Public query - no authentication required
    switch (stripeSecretKey) {
      case (null) { false };
      case (?_) { true };
    };
  };

  public query ({ caller }) func getOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray();
  };

  public query ({ caller }) func getUserOrders(user : Principal) : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view orders");
    };
    if (not (Principal.equal(caller, user) or AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Can only view your own orders");
    };

    let userOrdersList = List.empty<Order>();
    for ((orderId, order) in orders.entries()) {
      if (Principal.equal(order.user, user)) {
        userOrdersList.add(order);
      };
    };
    userOrdersList.toArray();
  };
};

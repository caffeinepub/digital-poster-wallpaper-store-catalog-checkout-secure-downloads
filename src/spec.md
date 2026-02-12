# Specification

## Summary
**Goal:** Build a digital poster and wallpaper storefront with browsing, Stripe Checkout payments, Internet Identity accounts, secure post-purchase downloads, and an admin dashboard for managing products and assets.

**Planned changes:**
- Implement product catalog backend model and APIs (list products, fetch by id) with fields for title, description, type (poster/wallpaper), price, preview image URLs, tags, and active/inactive availability.
- Build storefront pages: Home (hero + featured/new items), Catalog (filter by type + sort by price), Product Detail (multiple previews, description, price, buy/add-to-cart), responsive navigation and footer.
- Add cart and checkout flow for single/multiple items, order creation with line items and totals, and paid status enabling downloads.
- Integrate Internet Identity sign-in/sign-out and an account page showing purchase history with download access for purchased items only.
- Integrate Stripe hosted Checkout with success/cancel pages and backend-side payment verification before marking orders as paid.
- Implement secure digital delivery for one-or-more files per product, enforcing entitlement checks and clear errors for unauthorized download attempts.
- Create an admin-only dashboard to create/edit/deactivate products, attach preview image metadata, upload/attach downloadable files, and view orders with statuses.
- Add policy pages (Terms of Use, Privacy Policy, Digital Download/refund/usage notice) linked from the footer, in English.
- Apply a cohesive creative storefront theme (no blue/purple primary palette) consistently across components and pages.

**User-visible outcome:** Users can browse posters and wallpapers, view product details, add items to a cart, pay via Stripe Checkout, and then securely download purchased files from their account; admins can manage products/assets and view orders.

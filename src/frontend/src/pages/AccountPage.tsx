import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useGetUserOrders, useGetDownloads } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Download, Package, User } from 'lucide-react';
import ProfileSetupDialog from '../components/auth/ProfileSetupDialog';
import { Skeleton } from '@/components/ui/skeleton';

export default function AccountPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  
  const principal = identity?.getPrincipal();
  const { data: orders = [], isLoading: ordersLoading } = useGetUserOrders(principal!);
  const { data: downloads = [], isLoading: downloadsLoading } = useGetDownloads(principal!);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (!isAuthenticated) {
    return (
      <div className="container py-16 text-center">
        <User className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-bold">Account Access Required</h1>
        <p className="mt-2 text-muted-foreground">Please login to view your account and downloads.</p>
      </div>
    );
  }

  if (showProfileSetup) {
    return <ProfileSetupDialog open={true} />;
  }

  const paidOrders = orders.filter((order) => order.status.__kind__ === 'paid');

  return (
    <div className="container py-8 md:py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">My Account</h1>
          {userProfile && (
            <p className="text-muted-foreground">Welcome back, {userProfile.name}!</p>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders" className="gap-2">
              <Package className="h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="downloads" className="gap-2">
              <Download className="h-4 w-4" />
              Downloads
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
                <CardDescription>View your past purchases and order status</CardDescription>
              </CardHeader>
              <CardContent>
                {ordersLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <Skeleton key={i} className="h-24 w-full" />
                    ))}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="py-12 text-center">
                    <Package className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-semibold">No orders yet</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Your order history will appear here after your first purchase.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const total = (Number(order.totalCents) / 100).toFixed(2);
                      const date = new Date(Number(order.createdAt) / 1000000).toLocaleDateString();
                      const isPaid = order.status.__kind__ === 'paid';

                      return (
                        <div key={order.id} className="rounded-lg border p-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">Order #{order.id.slice(0, 8)}</span>
                                <Badge variant={isPaid ? 'default' : 'secondary'}>
                                  {order.status.__kind__}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {order.items.length} item(s) • {date}
                              </p>
                            </div>
                            <span className="text-lg font-bold">${total}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Downloads Tab */}
          <TabsContent value="downloads" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>My Downloads</CardTitle>
                <CardDescription>Access your purchased digital files</CardDescription>
              </CardHeader>
              <CardContent>
                {downloadsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : paidOrders.length === 0 ? (
                  <div className="py-12 text-center">
                    <Download className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-semibold">No downloads available</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Purchase digital art to access your downloads here.
                    </p>
                  </div>
                ) : downloads.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-muted-foreground">
                      Your downloads are being processed. Please check back shortly.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {downloads.map((file, index) => {
                      const downloadUrl = file.getDirectURL();
                      return (
                        <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                          <div className="flex items-center gap-3">
                            <Download className="h-5 w-5 text-muted-foreground" />
                            <span className="font-medium">Digital File {index + 1}</span>
                          </div>
                          <Button asChild size="sm">
                            <a href={downloadUrl} download>
                              Download
                            </a>
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Package, FileImage, CreditCard } from 'lucide-react';
import ProductEditor from '../components/admin/ProductEditor';
import OrdersTable from '../components/admin/OrdersTable';
import AdminStripeSetupPanel from '../components/admin/AdminStripeSetupPanel';

export default function AdminDashboardPage() {
  const { data: isAdmin = false, isLoading } = useIsCallerAdmin();

  if (isLoading) {
    return (
      <div className="container py-16 text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container py-16 text-center">
        <Shield className="mx-auto h-12 w-12 text-destructive" />
        <h1 className="mt-4 text-2xl font-bold">Access Denied</h1>
        <p className="mt-2 text-muted-foreground">
          You don't have permission to access the admin dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage products, orders, and store settings</p>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList>
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" />
              Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <FileImage className="h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="stripe" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Stripe Setup
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <ProductEditor />
          </TabsContent>

          <TabsContent value="orders">
            <OrdersTable />
          </TabsContent>

          <TabsContent value="stripe">
            <AdminStripeSetupPanel />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

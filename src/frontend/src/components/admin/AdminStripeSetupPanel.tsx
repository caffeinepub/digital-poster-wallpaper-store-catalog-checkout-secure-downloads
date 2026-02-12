import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useIsStripeConfigured } from '../../hooks/useQueries';
import { useActor } from '../../hooks/useActor';
import { toast } from 'sonner';
import type { StripeConfiguration } from '../../backend';

export default function AdminStripeSetupPanel() {
  const { data: isConfigured = false, isLoading } = useIsStripeConfigured();
  const { actor } = useActor();
  const [secretKey, setSecretKey] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!secretKey.trim()) {
      toast.error('Please enter your Stripe secret key');
      return;
    }

    if (!actor) {
      toast.error('Actor not available');
      return;
    }

    setSaving(true);
    try {
      const config: StripeConfiguration = {
        secretKey: secretKey.trim(),
        allowedCountries: ['US', 'CA', 'GB', 'AU', 'DE', 'FR', 'ES', 'IT', 'NL', 'SE'],
      };
      await actor.setStripeConfiguration(config);
      toast.success('Stripe configured successfully');
      setSecretKey('');
    } catch (error) {
      toast.error('Failed to configure Stripe');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Stripe Payment Configuration</CardTitle>
        <CardDescription>
          Configure Stripe to accept payments for digital products
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isLoading ? (
          <p className="text-muted-foreground">Loading configuration...</p>
        ) : isConfigured ? (
          <Alert>
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription>
              Stripe is configured and ready to accept payments. You can update your configuration below if needed.
            </AlertDescription>
          </Alert>
        ) : (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Stripe is not configured. Customers won't be able to complete purchases until you set up Stripe.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="secretKey">Stripe Secret Key</Label>
            <Input
              id="secretKey"
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="sk_test_..."
            />
            <p className="text-sm text-muted-foreground">
              Get your secret key from the{' '}
              <a
                href="https://dashboard.stripe.com/apikeys"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                Stripe Dashboard
              </a>
            </p>
          </div>

          <div className="space-y-2">
            <Label>Allowed Countries</Label>
            <p className="text-sm text-muted-foreground">
              Currently configured: US, CA, GB, AU, DE, FR, ES, IT, NL, SE
            </p>
          </div>

          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : isConfigured ? 'Update Configuration' : 'Configure Stripe'}
          </Button>
        </form>

        <div className="rounded-lg border bg-muted/30 p-4 text-sm">
          <h4 className="font-semibold mb-2">Setup Instructions:</h4>
          <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
            <li>Create a Stripe account at stripe.com</li>
            <li>Get your secret key from the API keys section</li>
            <li>Paste the key above and save</li>
            <li>Test with Stripe test mode before going live</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}

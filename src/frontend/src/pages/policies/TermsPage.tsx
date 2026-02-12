import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Terms of Use</CardTitle>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using ArtWall, you accept and agree to be bound by the terms and provision of this agreement.
          </p>

          <h2>2. Digital Products</h2>
          <p>
            All products sold on ArtWall are digital downloads. Upon successful payment, you will receive immediate access to download your purchased files.
          </p>

          <h2>3. License Grant</h2>
          <p>
            When you purchase a digital product, you are granted a non-exclusive, non-transferable license for personal use. You may:
          </p>
          <ul>
            <li>Download and save the files for personal use</li>
            <li>Print the files for personal display</li>
            <li>Use the files as wallpapers on your personal devices</li>
          </ul>
          <p>You may not:</p>
          <ul>
            <li>Resell, redistribute, or share the files</li>
            <li>Use the files for commercial purposes without explicit permission</li>
            <li>Claim the artwork as your own creation</li>
          </ul>

          <h2>4. Payment and Pricing</h2>
          <p>
            All prices are listed in USD. Payment is processed securely through Stripe. We reserve the right to change prices at any time.
          </p>

          <h2>5. Refund Policy</h2>
          <p>
            Due to the nature of digital products, all sales are final. Please review product details carefully before purchase.
          </p>

          <h2>6. Intellectual Property</h2>
          <p>
            All content on ArtWall, including but not limited to images, text, and designs, is protected by copyright and other intellectual property laws.
          </p>

          <h2>7. Limitation of Liability</h2>
          <p>
            ArtWall shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.
          </p>

          <h2>8. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.
          </p>

          <h2>9. Contact</h2>
          <p>
            For questions about these terms, please contact us through our website.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DigitalDownloadsPolicyPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Digital Downloads Policy</CardTitle>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <h2>1. Digital Product Nature</h2>
          <p>
            All products sold on ArtWall are digital downloads. You will not receive any physical items. Upon successful payment, you gain immediate access to download your purchased files.
          </p>

          <h2>2. Download Access</h2>
          <p>
            After completing your purchase:
          </p>
          <ul>
            <li>You will receive instant access to your downloads</li>
            <li>Files are available in your account's Downloads section</li>
            <li>You have lifetime access to re-download your purchases</li>
            <li>No expiration date on download availability</li>
          </ul>

          <h2>3. File Formats and Quality</h2>
          <p>
            Our digital products are provided in high-resolution formats suitable for:
          </p>
          <ul>
            <li>Printing at standard poster sizes</li>
            <li>Digital display on screens and devices</li>
            <li>Personal use and enjoyment</li>
          </ul>

          <h2>4. License and Usage Rights</h2>
          <p>
            When you purchase a digital product, you receive a non-exclusive personal use license. This means:
          </p>
          <ul>
            <li>You may use the files for personal, non-commercial purposes</li>
            <li>You may print the files for personal display in your home or office</li>
            <li>You may use the files as wallpapers on your personal devices</li>
            <li>You may NOT resell, redistribute, or share the files</li>
            <li>You may NOT use the files for commercial purposes without explicit permission</li>
          </ul>

          <h2>5. Refund Policy</h2>
          <p>
            Due to the instant delivery and nature of digital products, all sales are final. We cannot offer refunds once you have gained access to download the files.
          </p>
          <p>
            We encourage you to:
          </p>
          <ul>
            <li>Carefully review product previews and descriptions before purchase</li>
            <li>Check file format and size information</li>
            <li>Contact us with any questions before completing your purchase</li>
          </ul>

          <h2>6. Technical Issues</h2>
          <p>
            If you experience technical difficulties downloading your files:
          </p>
          <ul>
            <li>Ensure you have a stable internet connection</li>
            <li>Try using a different browser or device</li>
            <li>Contact our support team for assistance</li>
          </ul>
          <p>
            We will work with you to resolve any legitimate technical issues preventing you from accessing your purchased files.
          </p>

          <h2>7. Copyright and Intellectual Property</h2>
          <p>
            All digital products remain the intellectual property of their creators. Your purchase grants you a license to use the files as specified, but does not transfer ownership or copyright.
          </p>

          <h2>8. Prohibited Uses</h2>
          <p>
            You may not:
          </p>
          <ul>
            <li>Share or distribute the files to others</li>
            <li>Upload the files to file-sharing or torrent sites</li>
            <li>Sell or resell the files in any format</li>
            <li>Use the files in products for sale</li>
            <li>Claim the artwork as your own creation</li>
            <li>Remove or alter any copyright notices or watermarks</li>
          </ul>

          <h2>9. Account Security</h2>
          <p>
            You are responsible for maintaining the security of your account. Do not share your login credentials with others. Any downloads made through your account are your responsibility.
          </p>

          <h2>10. Changes to This Policy</h2>
          <p>
            We reserve the right to update this policy at any time. Continued use of the service after changes constitutes acceptance of the updated policy.
          </p>

          <h2>11. Questions and Support</h2>
          <p>
            If you have questions about digital downloads, licensing, or this policy, please contact us through our website.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

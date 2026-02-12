import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Privacy Policy</CardTitle>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <h2>1. Information We Collect</h2>
          <p>
            When you use ArtWall, we collect the following information:
          </p>
          <ul>
            <li>Account information (name, Internet Identity principal)</li>
            <li>Purchase history and transaction details</li>
            <li>Payment information (processed securely by Stripe)</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use your information to:
          </p>
          <ul>
            <li>Process your purchases and deliver digital products</li>
            <li>Maintain your account and purchase history</li>
            <li>Provide customer support</li>
            <li>Improve our services and user experience</li>
          </ul>

          <h2>3. Data Storage and Security</h2>
          <p>
            Your data is stored securely on the Internet Computer blockchain. We implement appropriate technical and organizational measures to protect your personal information.
          </p>

          <h2>4. Payment Processing</h2>
          <p>
            Payment information is processed by Stripe and is not stored on our servers. Please refer to Stripe's privacy policy for information about how they handle your payment data.
          </p>

          <h2>5. Internet Identity</h2>
          <p>
            We use Internet Identity for authentication. Your Internet Identity principal is used to identify your account and purchases. We do not have access to your Internet Identity credentials.
          </p>

          <h2>6. Data Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share information with service providers (like Stripe) only as necessary to provide our services.
          </p>

          <h2>7. Your Rights</h2>
          <p>
            You have the right to:
          </p>
          <ul>
            <li>Access your personal information</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your account and data</li>
            <li>Download your purchase history</li>
          </ul>

          <h2>8. Cookies and Tracking</h2>
          <p>
            We use minimal tracking technologies necessary for the functionality of the website. We do not use third-party advertising cookies.
          </p>

          <h2>9. Changes to Privacy Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify users of any material changes by posting the new policy on this page.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            If you have questions about this privacy policy or your personal data, please contact us through our website.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

import { Metadata } from 'next'
import { getPageBySlug, getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read our privacy policy to understand how we collect, use, and protect your personal information.',
}

export default async function PrivacyPolicyPage() {
  const [page, settings] = await Promise.all([
    getPageBySlug('privacy-policy').catch(() => null),
    getSettings().catch(() => null),
  ])

  const siteName = settings?.siteName || 'Direct Title Loans'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy', href: '/privacy-policy' },
        ]}
      />

      <section className="section">
        <div className="container">
          {page?.content ? (
            <RichText content={page.content} />
          ) : (
            <div className="rich-text" style={{ maxWidth: '800px' }}>
              <h1>Privacy Policy</h1>
              <p><em>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</em></p>

              <h2>Introduction</h2>
              <p>
                {siteName} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your information when you visit our
                website or use our services.
              </p>

              <h2>Information We Collect</h2>
              <p>We may collect information about you in various ways, including:</p>

              <h3>Personal Information</h3>
              <p>
                When you apply for a loan or contact us, we may collect personal information such as:
              </p>
              <ul>
                <li>Name, address, email, and phone number</li>
                <li>Social Security number (for identity verification)</li>
                <li>Date of birth</li>
                <li>Employment and income information</li>
                <li>Vehicle information (make, model, year, VIN)</li>
                <li>Bank account information</li>
              </ul>

              <h3>Automatically Collected Information</h3>
              <p>
                When you visit our website, we may automatically collect certain information, including:
              </p>
              <ul>
                <li>IP address and browser type</li>
                <li>Device information</li>
                <li>Pages visited and time spent on our site</li>
                <li>Referring website addresses</li>
              </ul>

              <h2>How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Process and evaluate your loan application</li>
                <li>Verify your identity and prevent fraud</li>
                <li>Communicate with you about your application or loan</li>
                <li>Comply with legal and regulatory requirements</li>
                <li>Improve our website and services</li>
                <li>Send you marketing communications (with your consent)</li>
              </ul>

              <h2>Information Sharing</h2>
              <p>We may share your information with:</p>
              <ul>
                <li><strong>Service Providers:</strong> Third parties who help us operate our business</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with a merger or acquisition</li>
              </ul>
              <p>
                We do not sell your personal information to third parties for marketing purposes.
              </p>

              <h2>Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal
                information against unauthorized access, alteration, disclosure, or destruction. However,
                no method of transmission over the Internet is 100% secure.
              </p>

              <h2>Your Rights</h2>
              <p>Depending on your location, you may have the right to:</p>
              <ul>
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt out of marketing communications</li>
                <li>File a complaint with a data protection authority</li>
              </ul>

              <h2>Cookies</h2>
              <p>
                We use cookies and similar technologies to enhance your experience on our website.
                You can control cookies through your browser settings, but disabling cookies may
                affect the functionality of our site.
              </p>

              <h2>Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for
                the privacy practices of these external sites.
              </p>

              <h2>Children&apos;s Privacy</h2>
              <p>
                Our services are not intended for individuals under the age of 18. We do not
                knowingly collect personal information from children.
              </p>

              <h2>Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any
                changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
              </p>

              <h2>Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or our privacy practices, please
                contact us at:
              </p>
              <p>
                {siteName}<br />
                Email: privacy@titleloan.com<br />
                Phone: (800) 555-1234
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

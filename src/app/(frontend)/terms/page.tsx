import { Metadata } from 'next'
import { getPageBySlug, getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read our terms of service for using our website and title loan services.',
}

export default async function TermsPage() {
  const [page, settings] = await Promise.all([
    getPageBySlug('terms').catch(() => null),
    getSettings().catch(() => null),
  ])

  const siteName = settings?.siteName || 'Direct Title Loans'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Service', href: '/terms' },
        ]}
      />

      <section className="section">
        <div className="container">
          {page?.content ? (
            <RichText content={page.content} />
          ) : (
            <div className="rich-text" style={{ maxWidth: '800px' }}>
              <h1>Terms of Service</h1>
              <p><em>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</em></p>

              <h2>Agreement to Terms</h2>
              <p>
                By accessing or using the {siteName} website and services, you agree to be bound by these
                Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>

              <h2>Eligibility</h2>
              <p>To use our services, you must:</p>
              <ul>
                <li>Be at least 18 years of age</li>
                <li>Be a legal resident of a state where we operate</li>
                <li>Own a vehicle with a clear title in your name</li>
                <li>Provide accurate and truthful information</li>
              </ul>

              <h2>Title Loan Services</h2>
              <p>
                {siteName} provides title loan services where your vehicle title is used as collateral
                for a loan. By applying for a title loan, you understand and agree that:
              </p>
              <ul>
                <li>All loans are subject to approval based on vehicle evaluation and verification</li>
                <li>You will retain possession of your vehicle during the loan term</li>
                <li>You must maintain valid insurance on your vehicle</li>
                <li>Failure to repay may result in repossession of your vehicle</li>
                <li>Interest rates and terms vary by state and individual circumstances</li>
              </ul>

              <h2>Application Process</h2>
              <p>
                When you submit an application, you authorize us to:
              </p>
              <ul>
                <li>Verify your identity and the information you provide</li>
                <li>Evaluate your vehicle&apos;s value</li>
                <li>Contact you regarding your application</li>
                <li>Share information with service providers as necessary</li>
              </ul>

              <h2>Repayment</h2>
              <p>
                You agree to repay your loan according to the terms specified in your loan agreement.
                This includes making timely payments and paying any applicable fees. Late or missed
                payments may result in additional fees and could affect your credit.
              </p>

              <h2>Default and Repossession</h2>
              <p>
                If you default on your loan, we may exercise our rights under the loan agreement,
                which may include repossessing your vehicle. You will be notified of any default
                and given an opportunity to cure the default before repossession occurs, as required
                by law.
              </p>

              <h2>Website Use</h2>
              <p>When using our website, you agree not to:</p>
              <ul>
                <li>Provide false or misleading information</li>
                <li>Attempt to access accounts or information that is not yours</li>
                <li>Interfere with the operation of our website</li>
                <li>Use our website for any illegal purpose</li>
                <li>Transmit viruses or malicious code</li>
              </ul>

              <h2>Intellectual Property</h2>
              <p>
                All content on our website, including text, graphics, logos, and software, is the
                property of {siteName} and is protected by copyright and trademark laws. You may
                not reproduce, distribute, or create derivative works without our permission.
              </p>

              <h2>Disclaimer of Warranties</h2>
              <p>
                Our website and services are provided &quot;as is&quot; without warranties of any kind.
                We do not guarantee that our website will be error-free or uninterrupted.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, {siteName} shall not be liable for any
                indirect, incidental, special, or consequential damages arising from your use of
                our services.
              </p>

              <h2>Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless {siteName} from any claims, losses, or
                damages arising from your violation of these terms or your use of our services.
              </p>

              <h2>Governing Law</h2>
              <p>
                These terms shall be governed by the laws of the state in which your loan is
                originated, without regard to conflict of law principles.
              </p>

              <h2>Dispute Resolution</h2>
              <p>
                Any disputes arising from these terms or your use of our services shall be resolved
                through binding arbitration in accordance with the rules of the American Arbitration
                Association.
              </p>

              <h2>Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. We will notify you of
                significant changes by posting a notice on our website. Your continued use of our
                services after changes are posted constitutes acceptance of the modified terms.
              </p>

              <h2>Contact Us</h2>
              <p>
                If you have questions about these Terms of Service, please contact us at:
              </p>
              <p>
                {siteName}<br />
                Email: legal@titleloan.com<br />
                Phone: (800) 555-1234
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

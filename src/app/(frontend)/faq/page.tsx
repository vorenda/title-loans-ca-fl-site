import Link from 'next/link'
import { Metadata } from 'next'
import { getPageBySlug } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

export const metadata: Metadata = {
  title: 'FAQ - Frequently Asked Questions About Title Loans',
  description: 'Find answers to common questions about title loans. Learn about requirements, approval process, rates, and more.',
}

export default async function FAQPage() {
  const page = await getPageBySlug('faq').catch(() => null)

  // FAQ schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a title loan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A title loan is a type of secured loan that uses your vehicle title as collateral. You can borrow money against the value of your car, truck, motorcycle, or RV while continuing to drive it.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much can I borrow with a title loan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The amount you can borrow depends on your vehicle value. Typical title loans range from $1,000 to $50,000, based on the make, model, year, condition, and mileage of your vehicle.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need good credit to get a title loan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, credit score is not the primary factor. We focus on the value of your vehicle. Many customers with poor or no credit history are approved for title loans.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I keep driving my car with a title loan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! You keep your vehicle and continue driving it throughout the loan period. We only hold onto your title until the loan is paid off.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'FAQ', href: '/faq' },
        ]}
      />

      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>{page?.title || 'Frequently Asked Questions'}</h1>
          <p style={{ maxWidth: '600px' }}>
            Find answers to common questions about title loans, our services, and the application process.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {page?.content ? (
            <RichText content={page.content} />
          ) : (
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <h2>About Title Loans</h2>

              <div className="faq-item">
                <div className="faq-question">What is a title loan?</div>
                <div className="faq-answer">
                  A title loan is a type of secured loan that uses your vehicle title as collateral.
                  You can borrow money against the value of your car, truck, motorcycle, or RV while
                  continuing to drive it. When you repay the loan in full, your title is returned to you.
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">How much can I borrow with a title loan?</div>
                <div className="faq-answer">
                  The amount you can borrow depends on your vehicle&apos;s value. Typical title loans range
                  from $1,000 to $50,000, based on the make, model, year, condition, and mileage of your
                  vehicle. We&apos;ll evaluate your vehicle and provide you with a loan amount.
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">What vehicles do you accept?</div>
                <div className="faq-answer">
                  We accept a variety of vehicles including cars, trucks, SUVs, motorcycles, RVs, and
                  commercial vehicles. The vehicle must have a clear title in your name and be in
                  working condition.
                </div>
              </div>

              <h2 style={{ marginTop: '2rem' }}>Application Process</h2>

              <div className="faq-item">
                <div className="faq-question">What do I need to apply for a title loan?</div>
                <div className="faq-answer">
                  To apply, you&apos;ll need:
                  <ul style={{ marginTop: '0.5rem', marginBottom: 0 }}>
                    <li>Clear vehicle title in your name</li>
                    <li>Valid government-issued photo ID</li>
                    <li>Proof of income (pay stubs, bank statements)</li>
                    <li>Proof of residence (utility bill, lease agreement)</li>
                    <li>Your vehicle for inspection</li>
                  </ul>
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">Do I need good credit to get a title loan?</div>
                <div className="faq-answer">
                  No, credit score is not the primary factor in our decision. We focus on the value
                  of your vehicle rather than your credit history. Many customers with poor, bad,
                  or no credit are approved for title loans.
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">How long does the approval process take?</div>
                <div className="faq-answer">
                  Most applications are approved the same day. In many cases, you can receive your
                  cash within 30 minutes of approval. We strive to make the process as fast and
                  convenient as possible.
                </div>
              </div>

              <h2 style={{ marginTop: '2rem' }}>During Your Loan</h2>

              <div className="faq-item">
                <div className="faq-question">Can I keep driving my car with a title loan?</div>
                <div className="faq-answer">
                  Yes! You keep your vehicle and continue driving it throughout the loan period.
                  We only hold onto your title as collateral until the loan is paid off.
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">What are the repayment terms?</div>
                <div className="faq-answer">
                  Repayment terms vary depending on your loan amount and state regulations.
                  We offer flexible payment schedules including weekly, bi-weekly, and monthly
                  options. Your loan terms will be clearly explained before you sign any documents.
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">What happens if I can&apos;t make a payment?</div>
                <div className="faq-answer">
                  If you&apos;re having trouble making payments, contact us immediately. We understand
                  that circumstances can change, and we work with customers to find solutions.
                  We may be able to adjust your payment schedule or explore other options.
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">Can I pay off my loan early?</div>
                <div className="faq-answer">
                  Yes! You can pay off your loan early with no prepayment penalties. Paying off
                  your loan early can save you money on interest charges.
                </div>
              </div>

              <h2 style={{ marginTop: '2rem' }}>Safety and Security</h2>

              <div className="faq-item">
                <div className="faq-question">Is my personal information secure?</div>
                <div className="faq-answer">
                  Yes, we take your privacy seriously. All personal and financial information is
                  encrypted and stored securely. We never sell or share your information with
                  third parties without your consent.
                </div>
              </div>

              <div className="faq-item">
                <div className="faq-question">Are title loans regulated?</div>
                <div className="faq-answer">
                  Yes, title loans are regulated at the state level. We operate in full compliance
                  with all applicable state laws and regulations to ensure you receive fair and
                  transparent service.
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Still Have Questions?</h2>
          <p>Contact us and we&apos;ll be happy to help answer any questions you have.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-accent">
              Contact Us
            </Link>
            <Link href="/apply" className="btn" style={{ background: 'white', color: 'var(--secondary)' }}>
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

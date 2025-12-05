import Link from 'next/link'
import { Metadata } from 'next'
import { getPageBySlug } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

export const metadata: Metadata = {
  title: 'How It Works - Get a Title Loan in 3 Easy Steps',
  description: 'Learn how to get a title loan in 3 easy steps. Apply online, get approved fast, and receive your cash the same day.',
}

export default async function HowItWorksPage() {
  const page = await getPageBySlug('how-it-works').catch(() => null)

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'How It Works', href: '/how-it-works' },
        ]}
      />

      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>{page?.title || 'How It Works'}</h1>
          <p style={{ maxWidth: '600px' }}>
            Getting a title loan is fast and easy. Follow these simple steps to get the cash you need today.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {page?.content ? (
            <RichText content={page.content} />
          ) : (
            <>
              {/* Steps */}
              <div className="features-grid" style={{ marginBottom: '4rem' }}>
                <div className="feature-item" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <div className="feature-icon" style={{ background: 'var(--primary)', color: 'white' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>1</span>
                  </div>
                  <h3>Apply Online or In Person</h3>
                  <p style={{ color: 'var(--muted)' }}>
                    Fill out our simple application with basic information about you and your vehicle.
                    It only takes a few minutes to complete.
                  </p>
                </div>

                <div className="feature-item" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <div className="feature-icon" style={{ background: 'var(--primary)', color: 'white' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>2</span>
                  </div>
                  <h3>Get Approved Fast</h3>
                  <p style={{ color: 'var(--muted)' }}>
                    We review your application and evaluate your vehicle. Most approvals happen
                    the same day, often within 30 minutes.
                  </p>
                </div>

                <div className="feature-item" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <div className="feature-icon" style={{ background: 'var(--primary)', color: 'white' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>3</span>
                  </div>
                  <h3>Receive Your Cash</h3>
                  <p style={{ color: 'var(--muted)' }}>
                    Once approved, get your cash immediately. You keep driving your vehicle
                    while you make affordable payments.
                  </p>
                </div>
              </div>

              {/* What You Need */}
              <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h2>What You&apos;ll Need to Apply</h2>
                <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
                  Have these items ready to speed up your application:
                </p>

                <div className="grid grid-2">
                  <div className="card">
                    <h4>&#128203; Vehicle Title</h4>
                    <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                      Clear title in your name with no liens or outstanding loans
                    </p>
                  </div>

                  <div className="card">
                    <h4>&#128179; Valid ID</h4>
                    <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                      Government-issued photo ID such as driver&apos;s license or passport
                    </p>
                  </div>

                  <div className="card">
                    <h4>&#128176; Proof of Income</h4>
                    <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                      Pay stubs, bank statements, or other proof of regular income
                    </p>
                  </div>

                  <div className="card">
                    <h4>&#127968; Proof of Residence</h4>
                    <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                      Utility bill, lease agreement, or other document showing your address
                    </p>
                  </div>
                </div>

                <h2 style={{ marginTop: '3rem' }}>Frequently Asked Questions</h2>

                <div className="faq-item">
                  <div className="faq-question">How much can I borrow?</div>
                  <div className="faq-answer">
                    The amount you can borrow depends on your vehicle&apos;s value. We typically lend between
                    $1,000 and $50,000, based on the make, model, year, condition, and mileage of your vehicle.
                  </div>
                </div>

                <div className="faq-item">
                  <div className="faq-question">Do I need good credit?</div>
                  <div className="faq-answer">
                    No! We focus on the value of your vehicle, not your credit score. Many customers with
                    poor or no credit history are approved for title loans.
                  </div>
                </div>

                <div className="faq-item">
                  <div className="faq-question">How long does approval take?</div>
                  <div className="faq-answer">
                    Most approvals happen the same day you apply. In many cases, you can walk out with
                    cash in hand within 30 minutes of approval.
                  </div>
                </div>

                <div className="faq-item">
                  <div className="faq-question">Can I still drive my car?</div>
                  <div className="faq-answer">
                    Yes! You keep your vehicle and continue driving it throughout the loan period.
                    We only hold your title until the loan is paid off.
                  </div>
                </div>

                <div className="faq-item">
                  <div className="faq-question">What if I can&apos;t make a payment?</div>
                  <div className="faq-answer">
                    Contact us immediately if you&apos;re having trouble making payments. We work with
                    customers to find solutions and may be able to adjust your payment schedule.
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Apply now and get the cash you need today.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/apply" className="btn btn-accent" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              Apply Now
            </Link>
            <Link href="/contact" className="btn" style={{ background: 'white', color: 'var(--secondary)' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

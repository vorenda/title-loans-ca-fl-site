import Link from 'next/link'
import { Metadata } from 'next'
import { getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Apply Now - Get Your Title Loan Today',
  description: 'Apply for a title loan online. Fast approval, competitive rates, and you keep driving your vehicle. Get cash in as little as 30 minutes.',
}

export default async function ApplyPage() {
  const settings = await getSettings().catch(() => null)
  const phone = settings?.contactInfo?.phone || '(800) 555-1234'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Apply Now', href: '/apply' },
        ]}
      />

      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>Apply for a Title Loan</h1>
          <p style={{ maxWidth: '600px' }}>
            Get the cash you need quickly with our simple application. Most customers are approved the same day!
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
            {/* Application Form */}
            <div>
              <div className="card">
                <h2 style={{ marginBottom: '1.5rem' }}>Start Your Application</h2>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Personal Information */}
                  <div>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                      Personal Information
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">First Name *</label>
                        <input type="text" className="form-input" placeholder="John" required />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Last Name *</label>
                        <input type="text" className="form-input" placeholder="Smith" required />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Email *</label>
                        <input type="email" className="form-input" placeholder="john@example.com" required />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Phone *</label>
                        <input type="tel" className="form-input" placeholder="(555) 123-4567" required />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0, marginTop: '1rem' }}>
                      <label className="form-label">Address *</label>
                      <input type="text" className="form-input" placeholder="123 Main Street, City, State ZIP" required />
                    </div>
                  </div>

                  {/* Vehicle Information */}
                  <div>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                      Vehicle Information
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Year *</label>
                        <input type="number" className="form-input" placeholder="2020" min="1990" max="2025" required />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Make *</label>
                        <input type="text" className="form-input" placeholder="Toyota" required />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Model *</label>
                        <input type="text" className="form-input" placeholder="Camry" required />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Mileage</label>
                        <input type="number" className="form-input" placeholder="50000" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Vehicle Type</label>
                        <select className="form-input">
                          <option value="car">Car</option>
                          <option value="truck">Truck</option>
                          <option value="suv">SUV</option>
                          <option value="motorcycle">Motorcycle</option>
                          <option value="rv">RV</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Loan Information */}
                  <div>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                      Loan Information
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Desired Loan Amount *</label>
                        <input type="number" className="form-input" placeholder="5000" min="500" required />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Purpose of Loan</label>
                        <select className="form-input">
                          <option value="">Select...</option>
                          <option value="emergency">Emergency Expense</option>
                          <option value="bills">Pay Bills</option>
                          <option value="medical">Medical Expenses</option>
                          <option value="home">Home Repairs</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Employment */}
                  <div>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                      Employment Information
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Employment Status</label>
                        <select className="form-input">
                          <option value="employed">Employed</option>
                          <option value="self-employed">Self-Employed</option>
                          <option value="retired">Retired</option>
                          <option value="other">Other Income</option>
                        </select>
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Monthly Income</label>
                        <input type="number" className="form-input" placeholder="3000" />
                      </div>
                    </div>
                  </div>

                  {/* Consent */}
                  <div>
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
                      <input type="checkbox" required style={{ marginTop: '4px' }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
                        I agree to the <Link href="/terms">Terms of Service</Link> and{' '}
                        <Link href="/privacy-policy">Privacy Policy</Link>. I consent to be contacted
                        by phone, email, or text regarding my application.
                      </span>
                    </label>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem' }}>
                    Submit Application
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="card" style={{ marginBottom: '1.5rem', background: 'var(--secondary)', color: 'white' }}>
                <h4 style={{ color: 'white' }}>Prefer to Apply by Phone?</h4>
                <p style={{ marginBottom: '1rem' }}>Call us now and speak with a loan specialist.</p>
                <a
                  href={`tel:${phone.replace(/[^0-9]/g, '')}`}
                  className="btn btn-accent"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Call {phone}
                </a>
              </div>

              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h4>What You&apos;ll Need</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--success)' }}>&#10003;</span>
                    <span>Clear vehicle title in your name</span>
                  </li>
                  <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--success)' }}>&#10003;</span>
                    <span>Valid government ID</span>
                  </li>
                  <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--success)' }}>&#10003;</span>
                    <span>Proof of income</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--success)' }}>&#10003;</span>
                    <span>Proof of residence</span>
                  </li>
                </ul>
              </div>

              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h4>Why Apply With Us?</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '0.5rem' }}>&#9889; Fast approval - same day</li>
                  <li style={{ marginBottom: '0.5rem' }}>&#128176; Competitive rates</li>
                  <li style={{ marginBottom: '0.5rem' }}>&#128663; Keep driving your vehicle</li>
                  <li style={{ marginBottom: 0 }}>&#129309; No credit check required</li>
                </ul>
              </div>

              <div className="card">
                <h4>Have Questions?</h4>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                  Check our FAQ or contact us for help with your application.
                </p>
                <Link href="/faq" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                  View FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section section-alt">
        <div className="container">
          <div className="disclaimer">
            <p style={{ marginBottom: 0 }}>
              <strong>Important:</strong> By submitting this application, you authorize us to verify your
              information and contact you regarding your loan request. This is not a commitment to lend.
              All loans are subject to credit approval, vehicle evaluation, and verification of information.
              Loan terms vary by state. Please review all terms carefully before accepting any loan offer.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

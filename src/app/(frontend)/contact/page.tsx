import Link from 'next/link'
import { Metadata } from 'next'
import { getPageBySlug, getSettings, getStatePages } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

export const metadata: Metadata = {
  title: 'Contact Us - Get In Touch',
  description: 'Contact Direct Title Loans. Call us, email us, or visit one of our locations. We are here to help you get the cash you need.',
}

export default async function ContactPage() {
  const [page, settings, statePages] = await Promise.all([
    getPageBySlug('contact').catch(() => null),
    getSettings().catch(() => null),
    getStatePages(),
  ])

  const siteName = settings?.siteName || 'Direct Title Loans'
  const phone = settings?.contactInfo?.phone || '(800) 555-1234'
  const email = settings?.contactInfo?.email || 'info@titleloan.com'
  const address = settings?.contactInfo?.address

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us', href: '/contact' },
        ]}
      />

      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>{page?.title || 'Contact Us'}</h1>
          <p style={{ maxWidth: '600px' }}>
            Have questions? We are here to help. Reach out to us by phone, email, or visit one of our locations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
            {/* Contact Info */}
            <div>
              {page?.content ? (
                <RichText content={page.content} />
              ) : (
                <>
                  <h2>Get In Touch</h2>
                  <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
                    Our team is ready to assist you with any questions about our title loan services.
                  </p>
                </>
              )}

              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h4>&#128222; Phone</h4>
                <p style={{ marginBottom: 0 }}>
                  <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                    {phone}
                  </a>
                </p>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 0 }}>
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM
                </p>
              </div>

              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h4>&#128231; Email</h4>
                <p style={{ marginBottom: 0 }}>
                  <a href={`mailto:${email}`} style={{ fontSize: '1.125rem' }}>
                    {email}
                  </a>
                </p>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 0 }}>
                  We respond to all emails within 24 hours
                </p>
              </div>

              {address && (
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                  <h4>&#127968; Main Office</h4>
                  <p style={{ marginBottom: 0 }}>{address}</p>
                </div>
              )}

              <div className="card">
                <h4>&#128205; Our Locations</h4>
                <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
                  Visit one of our convenient locations:
                </p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {statePages.map((state) => (
                    <li key={state.slug} style={{ marginBottom: '0.5rem' }}>
                      <Link href={`/locations/${state.slug}`}>
                        Title Loans in {state.state} &rarr;
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2>Send Us a Message</h2>
              <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
                Fill out the form below and we will get back to you as soon as possible.
              </p>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Full Name *</label>
                  <input type="text" className="form-input" placeholder="John Smith" required />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Email Address *</label>
                  <input type="email" className="form-input" placeholder="john@example.com" required />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-input" placeholder="(555) 123-4567" />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Subject</label>
                  <select className="form-input">
                    <option value="">Select a topic...</option>
                    <option value="general">General Inquiry</option>
                    <option value="application">Application Question</option>
                    <option value="existing-loan">Existing Loan</option>
                    <option value="locations">Location Information</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Message *</label>
                  <textarea
                    className="form-input"
                    rows={5}
                    placeholder="How can we help you?"
                    required
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Need Cash Fast?</h2>
          <p>Skip the wait - apply online now and get approved today.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/apply" className="btn btn-accent" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              Apply Now
            </Link>
            <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} className="btn" style={{ background: 'white', color: 'var(--secondary)' }}>
              Call {phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

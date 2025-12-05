import Link from 'next/link'
import { Metadata } from 'next'
import { getPageBySlug, getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

export const metadata: Metadata = {
  title: 'About Us - Our Story and Mission',
  description: 'Learn about Direct Title Loans. We provide fast, reliable title loan services with competitive rates and excellent customer service.',
}

export default async function AboutPage() {
  const [page, settings] = await Promise.all([
    getPageBySlug('about').catch(() => null),
    getSettings().catch(() => null),
  ])

  const siteName = settings?.siteName || 'Direct Title Loans'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
        ]}
      />

      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>{page?.title || 'About Us'}</h1>
          <p style={{ maxWidth: '600px' }}>
            Learn more about {siteName} and our commitment to providing fast, reliable title loan services.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {page?.content ? (
            <RichText content={page.content} />
          ) : (
            <div className="rich-text" style={{ maxWidth: '800px' }}>
              <h2>Our Story</h2>
              <p>
                {siteName} was founded with a simple mission: to provide hardworking people with quick access
                to cash when they need it most. We understand that life can throw unexpected challenges your way,
                and sometimes you need financial help fast.
              </p>
              <p>
                Our team of experienced professionals is dedicated to making the title loan process as simple
                and stress-free as possible. We believe in treating every customer with respect, transparency,
                and fairness.
              </p>

              <h2>Our Mission</h2>
              <p>
                We are committed to providing fast, reliable, and fair title loan services to our customers.
                Our goal is to help you get the cash you need quickly, with competitive rates and flexible
                repayment terms that work for your budget.
              </p>

              <h2>Why Choose Us?</h2>
              <ul>
                <li><strong>Fast Approval:</strong> Get approved in as little as 30 minutes</li>
                <li><strong>Competitive Rates:</strong> We offer some of the best rates in the industry</li>
                <li><strong>Keep Your Vehicle:</strong> Continue driving while you repay</li>
                <li><strong>No Hidden Fees:</strong> We believe in transparent, honest lending</li>
                <li><strong>Local Service:</strong> Multiple locations for your convenience</li>
                <li><strong>Professional Team:</strong> Friendly staff ready to help</li>
              </ul>

              <h2>Our Values</h2>
              <p>
                At {siteName}, we operate on a foundation of core values that guide everything we do:
              </p>
              <ul>
                <li><strong>Integrity:</strong> We are honest and transparent in all our dealings</li>
                <li><strong>Respect:</strong> We treat every customer with dignity and respect</li>
                <li><strong>Excellence:</strong> We strive to provide the best service possible</li>
                <li><strong>Community:</strong> We are committed to serving our local communities</li>
              </ul>

              <h2>Get Started Today</h2>
              <p>
                Ready to get the cash you need? Apply online or visit one of our convenient locations.
                Our team is standing by to help you through the process.
              </p>
            </div>
          )}

          <div style={{ marginTop: '2rem' }}>
            <Link href="/apply" className="btn btn-primary">
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Apply now or contact us to learn more about our services.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/apply" className="btn btn-accent">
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

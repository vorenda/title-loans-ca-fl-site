import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getStatePages, getStatePageBySlug, getCityPagesByState, getServices } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

interface Props {
  params: Promise<{ state: string }>
}

export async function generateStaticParams() {
  const statePages = await getStatePages()
  return statePages.map((state) => ({
    state: state.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params
  const statePage = await getStatePageBySlug(state)

  if (!statePage) {
    return {
      title: 'State Not Found',
    }
  }

  return {
    title: statePage.metaTitle || `Title Loans in ${statePage.state} - Find Locations`,
    description: statePage.metaDescription || `Find title loan services in ${statePage.state}. Fast approval, competitive rates, and multiple convenient locations across ${statePage.state}.`,
  }
}

export default async function StatePage({ params }: Props) {
  const { state } = await params
  const [statePage, services] = await Promise.all([
    getStatePageBySlug(state),
    getServices(),
  ])

  if (!statePage) {
    notFound()
  }

  const cities = await getCityPagesByState(statePage.stateCode)

  // State page schema
  const stateSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: `Title Loans in ${statePage.state}`,
    description: statePage.metaDescription || `Title loan services in ${statePage.state}`,
    areaServed: {
      '@type': 'State',
      name: statePage.state,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stateSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Locations', href: '/locations' },
          { label: statePage.state, href: `/locations/${statePage.slug}` },
        ]}
      />

      {/* Hero Section */}
      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>{statePage.title || `Title Loans in ${statePage.state}`}</h1>
          <p style={{ maxWidth: '700px', fontSize: '1.125rem' }}>
            Serving {cities.length} cities across {statePage.state}. Find a location near you and get fast cash today.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link href="/apply" className="btn btn-accent">
              Apply Now
            </Link>
            <a href="#cities" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
              Find Your City
            </a>
          </div>
        </div>
      </section>

      {/* State Overview */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
            <div>
              <h2>About Title Loans in {statePage.state}</h2>
              {statePage.complianceInfo ? (
                <RichText content={statePage.complianceInfo} />
              ) : (
                <div className="rich-text">
                  <p>
                    We proudly serve customers throughout {statePage.state} with our title loan services.
                    Whether you need quick cash for an emergency, medical bills, home repairs, or any other
                    reason, our team is here to help you get the funds you need fast.
                  </p>
                  <p>
                    Our {statePage.state} locations offer competitive rates, quick approval processes,
                    and flexible repayment terms. You can apply online or visit any of our {cities.length}
                    locations across the state.
                  </p>
                </div>
              )}

              {/* State Compliance Info */}
              {(statePage.maxLoanAmount || statePage.interestRateInfo) && (
                <div className="compliance-box">
                  <h4>{statePage.state} Title Loan Regulations</h4>
                  {statePage.maxLoanAmount && (
                    <p><strong>Maximum Loan Amount:</strong> ${statePage.maxLoanAmount.toLocaleString()}</p>
                  )}
                  {statePage.interestRateInfo && (
                    <p><strong>Interest Rate Information:</strong> {statePage.interestRateInfo}</p>
                  )}
                  <p style={{ marginTop: '1rem', fontSize: '0.75rem', fontStyle: 'italic' }}>
                    This information is for general guidance only and may not reflect the most current legal
                    developments. Please consult with a licensed professional for specific advice.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="card" style={{ marginBottom: '2rem', background: 'var(--primary)', color: 'white' }}>
                <h4 style={{ color: 'white' }}>Apply in {statePage.state}</h4>
                <p style={{ marginBottom: '1rem' }}>Get started with your title loan application today.</p>
                <Link href="/apply" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  Apply Now
                </Link>
              </div>

              <div className="card">
                <h4>Our Services</h4>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                  All services available at every {statePage.state} location:
                </p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {services.map((service) => (
                    <li key={service.slug} style={{ marginBottom: '0.5rem' }}>
                      <Link href={`/services/${service.slug}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--success)' }}>&#10003;</span>
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cities Section */}
      <section id="cities" className="section section-alt">
        <div className="container">
          <h2>Cities We Serve in {statePage.state}</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
            Select a city below to learn more about our services in your area.
          </p>

          <div className="cities-grid">
            {cities.map((city) => {
              const citySlug = city.city
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')

              const landmarks = city.landmarks as Array<{ name: string }> | undefined

              return (
                <Link
                  key={city.slug}
                  href={`/locations/${statePage.slug}/${citySlug}`}
                  className="location-card"
                  style={{ textDecoration: 'none' }}
                >
                  <h4 style={{ marginBottom: '0.5rem' }}>{city.city}</h4>
                  {landmarks && landmarks.length > 0 && (
                    <p style={{ color: 'var(--muted)', fontSize: '0.75rem', marginBottom: 0 }}>
                      Near {landmarks[0].name}
                    </p>
                  )}
                  <span style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.5rem', display: 'block' }}>
                    View Details &rarr;
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <h2>Frequently Asked Questions About Title Loans in {statePage.state}</h2>

          <div style={{ maxWidth: '800px' }}>
            <div className="faq-item">
              <div className="faq-question">Are title loans legal in {statePage.state}?</div>
              <div className="faq-answer">
                Yes, title loans are legal and regulated in {statePage.state}. We operate in full compliance
                with all state laws and regulations to ensure you receive fair and transparent service.
              </div>
            </div>

            <div className="faq-item">
              <div className="faq-question">How do I apply for a title loan in {statePage.state}?</div>
              <div className="faq-answer">
                You can apply online through our website or visit any of our {cities.length} locations
                in {statePage.state}. Bring your vehicle title, valid ID, and proof of income to get started.
              </div>
            </div>

            <div className="faq-item">
              <div className="faq-question">What vehicles are accepted in {statePage.state}?</div>
              <div className="faq-answer">
                We accept cars, trucks, motorcycles, RVs, and other vehicles. The vehicle must have a clear
                title in your name and be in working condition.
              </div>
            </div>

            <div className="faq-item">
              <div className="faq-question">How quickly can I get cash in {statePage.state}?</div>
              <div className="faq-answer">
                Most loans are approved and funded the same day. Visit any of our {statePage.state} locations
                and you could walk out with cash in hand within 30 minutes of approval.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started in {statePage.state}?</h2>
          <p>Apply now or select your city above to find a location near you.</p>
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

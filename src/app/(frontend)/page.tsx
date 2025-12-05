import Link from 'next/link'
import { Metadata } from 'next'
import { getServices, getStatePages, getCityPages, getSettings } from '@/lib/payload'

export const metadata: Metadata = {
  title: 'Title Loans - Fast Cash Using Your Vehicle | Direct Title Loans',
  description: 'Get fast title loans with quick approval. Use your car, truck, RV, or motorcycle as collateral. We serve California and Florida with competitive rates.',
}

export default async function HomePage() {
  const [services, statePages, cityPages, settings] = await Promise.all([
    getServices(),
    getStatePages(),
    getCityPages(),
    getSettings().catch(() => null),
  ])

  const siteName = settings?.siteName || 'Direct Title Loans'

  // Count cities per state
  const cityCountByState: Record<string, number> = {}
  cityPages.forEach((city) => {
    const stateCode = city.stateCode as string
    cityCountByState[stateCode] = (cityCountByState[stateCode] || 0) + 1
  })

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div style={{ maxWidth: '800px' }}>
            <h1>Get Fast Cash with a Title Loan</h1>
            <p>
              Use your vehicle as collateral and get the cash you need today. We offer competitive rates,
              quick approvals, and you keep driving your car while you repay.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/apply" className="btn btn-accent" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
                Apply Now - Get Cash Today
              </Link>
              <Link href="/locations" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
                Find a Location
              </Link>
            </div>

            {/* Trust Badges */}
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>&#9989;</span>
                <span>Same Day Approval</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>&#128663;</span>
                <span>Keep Your Vehicle</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>&#128176;</span>
                <span>Competitive Rates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Our Title Loan Services</h2>
            <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto' }}>
              We offer a variety of title loan options to meet your needs. Choose the one that works best for you.
            </p>
          </div>

          <div className="grid grid-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="service-card"
                style={{ textDecoration: 'none' }}
              >
                <h3>{service.title}</h3>
                <p>{service.shortDescription || 'Learn more about this service and how it can help you get the cash you need.'}</p>
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Learn More &rarr;</span>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link href="/services" className="btn btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>How It Works</h2>
            <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto' }}>
              Getting a title loan is fast and easy. Follow these simple steps to get your cash today.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <span style={{ fontSize: '2rem' }}>1</span>
              </div>
              <h4>Apply Online or In Person</h4>
              <p style={{ color: 'var(--muted)' }}>
                Fill out our simple application online or visit one of our locations. It only takes a few minutes.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <span style={{ fontSize: '2rem' }}>2</span>
              </div>
              <h4>Get Approved Fast</h4>
              <p style={{ color: 'var(--muted)' }}>
                We review your application and vehicle details. Most approvals happen the same day.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <span style={{ fontSize: '2rem' }}>3</span>
              </div>
              <h4>Receive Your Cash</h4>
              <p style={{ color: 'var(--muted)' }}>
                Once approved, get your cash immediately. You keep driving your vehicle while you repay.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link href="/how-it-works" className="btn btn-primary">
              Learn More About the Process
            </Link>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Locations We Serve</h2>
            <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto' }}>
              We proudly serve customers across multiple states. Find a location near you.
            </p>
          </div>

          <div className="states-grid">
            {statePages.map((state) => (
              <Link
                key={state.slug}
                href={`/locations/${state.slug}`}
                className="state-card"
                style={{ textDecoration: 'none' }}
              >
                <h4>{state.state}</h4>
                <p>{cityCountByState[state.stateCode] || 0} cities served</p>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link href="/locations" className="btn btn-outline">
              View All Locations
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Why Choose {siteName}?</h2>
          </div>

          <div className="grid grid-4">
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>&#9889;</div>
              <h4>Fast Approval</h4>
              <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                Get approved in as little as 30 minutes
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>&#128176;</div>
              <h4>Competitive Rates</h4>
              <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                We offer some of the best rates in the industry
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>&#128663;</div>
              <h4>Keep Your Car</h4>
              <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                Continue driving while you repay your loan
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>&#129309;</div>
              <h4>No Credit Check</h4>
              <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
                We focus on your vehicle value, not credit score
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Apply now and get the cash you need today. Fast approval, competitive rates, and you keep your vehicle.</p>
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

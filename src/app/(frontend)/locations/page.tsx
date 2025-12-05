import Link from 'next/link'
import { Metadata } from 'next'
import { getStatePages, getCityPages } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Locations - Find Title Loans Near You',
  description: 'Find title loan services in your state. We serve California and Florida with multiple convenient locations. Select your state to get started.',
}

export default async function LocationsPage() {
  const [statePages, cityPages] = await Promise.all([
    getStatePages(),
    getCityPages(),
  ])

  // Count cities per state
  const cityCountByState: Record<string, number> = {}
  cityPages.forEach((city) => {
    const stateCode = city.stateCode as string
    cityCountByState[stateCode] = (cityCountByState[stateCode] || 0) + 1
  })

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Locations', href: '/locations' },
        ]}
      />

      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>Find Title Loans Near You</h1>
          <p style={{ maxWidth: '600px' }}>
            We proudly serve customers across {statePages.length} states with {cityPages.length} convenient locations.
            Select your state below to find a location near you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>States We Serve</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
            Click on a state to view all available cities and locations.
          </p>

          <div className="states-grid">
            {statePages.map((state) => (
              <Link
                key={state.slug}
                href={`/locations/${state.slug}`}
                className="state-card"
                style={{ textDecoration: 'none' }}
              >
                <h4>{state.state}</h4>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>
                  {cityCountByState[state.stateCode] || 0} cities
                </p>
                <span style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600 }}>
                  View Cities &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Cities Quick Links */}
      <section className="section section-alt">
        <div className="container">
          <h2>All Cities</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
            Browse all cities where we offer title loan services.
          </p>

          {statePages.map((state) => {
            const stateCities = cityPages.filter((city) => city.stateCode === state.stateCode)
            return (
              <div key={state.slug} style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>
                  <Link href={`/locations/${state.slug}`}>{state.state}</Link>
                </h3>
                <div className="cities-grid">
                  {stateCities.map((city) => {
                    const citySlug = city.city
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')
                      .replace(/(^-|-$)/g, '')
                    return (
                      <Link
                        key={city.slug}
                        href={`/locations/${state.slug}/${citySlug}`}
                        className="location-card"
                        style={{ textDecoration: 'none' }}
                      >
                        <h4 style={{ marginBottom: 0 }}>{city.city}</h4>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Can&apos;t Find Your City?</h2>
          <p>Contact us and we&apos;ll help you find the nearest location or apply online.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/apply" className="btn btn-accent">
              Apply Online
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

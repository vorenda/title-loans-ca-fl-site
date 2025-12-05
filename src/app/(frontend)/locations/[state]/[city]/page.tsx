import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getStatePages,
  getStatePageBySlug,
  getCityPageBySlugs,
  getCityPagesByState,
  getServices,
} from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

interface Props {
  params: Promise<{ state: string; city: string }>
}

export async function generateStaticParams() {
  const statePages = await getStatePages()
  const params: Array<{ state: string; city: string }> = []

  for (const state of statePages) {
    const cities = await getCityPagesByState(state.stateCode)
    for (const city of cities) {
      const citySlug = city.city
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      params.push({
        state: state.slug,
        city: citySlug,
      })
    }
  }

  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, city } = await params
  const cityPage = await getCityPageBySlugs(state, city)

  if (!cityPage) {
    return {
      title: 'City Not Found',
    }
  }

  return {
    title: cityPage.metaTitle || `Title Loans in ${cityPage.city}, ${cityPage.state}`,
    description: cityPage.metaDescription || `Get fast title loans in ${cityPage.city}, ${cityPage.state}. Same day approval, competitive rates, and you keep driving your vehicle.`,
  }
}

export default async function CityPage({ params }: Props) {
  const { state, city } = await params
  const [statePage, cityPage, services] = await Promise.all([
    getStatePageBySlug(state),
    getCityPageBySlugs(state, city),
    getServices(),
  ])

  if (!statePage || !cityPage) {
    notFound()
  }

  // Get other cities in this state for "nearby" section
  const allCitiesInState = await getCityPagesByState(statePage.stateCode)
  const nearbyCities = allCitiesInState
    .filter((c) => c.slug !== cityPage.slug)
    .slice(0, 4)

  const landmarks = cityPage.landmarks as Array<{ name: string }> | undefined
  const highways = cityPage.highways as Array<{ name: string }> | undefined
  const neighboringTowns = cityPage.neighboringTowns as Array<{ name: string }> | undefined
  const areaCode = cityPage.areaCode as string | undefined

  // Local business schema
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: `Title Loans ${cityPage.city}`,
    description: cityPage.metaDescription || `Title loan services in ${cityPage.city}, ${statePage.state}`,
    areaServed: {
      '@type': 'City',
      name: cityPage.city,
      containedInPlace: {
        '@type': 'State',
        name: statePage.state,
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: cityPage.city,
      addressRegion: statePage.stateCode,
      addressCountry: 'US',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Locations', href: '/locations' },
          { label: statePage.state, href: `/locations/${statePage.slug}` },
          { label: cityPage.city, href: `/locations/${statePage.slug}/${city}` },
        ]}
      />

      {/* Hero Section */}
      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>{cityPage.title || `Title Loans in ${cityPage.city}, ${statePage.state}`}</h1>
          <p style={{ maxWidth: '700px', fontSize: '1.125rem' }}>
            Get fast cash with a title loan in {cityPage.city}. Same day approval, competitive rates, and you keep driving your vehicle.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link href="/apply" className="btn btn-accent" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              Apply Now for {cityPage.city} Cash
            </Link>
            {areaCode && (
              <a
                href={`tel:${areaCode}5551234`}
                className="btn"
                style={{ background: 'white', color: 'var(--primary)', fontSize: '1.125rem', padding: '1rem 2rem' }}
              >
                Call ({areaCode}) 555-1234
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Local Proof Section - Anti-Doorway */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
            <div>
              <h2>Where to Find Us in {cityPage.city}</h2>

              {/* Local Facts - makes this page unique */}
              {(landmarks && landmarks.length > 0) || (highways && highways.length > 0) ? (
                <div className="local-info">
                  <h4>Local {cityPage.city} Area Information</h4>
                  {landmarks && landmarks.length > 0 && (
                    <p style={{ marginBottom: '0.75rem' }}>
                      We are conveniently located near popular {cityPage.city} landmarks including{' '}
                      {landmarks.slice(0, 3).map((l) => l.name).join(', ')}.
                    </p>
                  )}
                  {highways && highways.length > 0 && (
                    <p style={{ marginBottom: 0 }}>
                      Easy access via {highways.slice(0, 3).map((h) => h.name).join(', ')}.
                    </p>
                  )}
                </div>
              ) : null}

              {/* Main Content */}
              {cityPage.body ? (
                <RichText content={cityPage.body} />
              ) : (
                <div className="rich-text">
                  <p>
                    If you are a {cityPage.city} resident looking for quick cash, our title loan services can help.
                    We offer fast approval, competitive rates, and flexible repayment terms. Best of all, you
                    continue driving your vehicle while you repay the loan.
                  </p>

                  <h3>Why Choose Us in {cityPage.city}?</h3>
                  <ul>
                    <li>Local expertise - we understand the {cityPage.city} community</li>
                    <li>Fast approval - get cash in as little as 30 minutes</li>
                    <li>Competitive rates tailored to {statePage.state} regulations</li>
                    <li>Keep driving your vehicle</li>
                    <li>Friendly, professional service</li>
                  </ul>

                  <h3>What You Need to Apply</h3>
                  <ul>
                    <li>Clear vehicle title in your name</li>
                    <li>Valid government-issued ID</li>
                    <li>Proof of income</li>
                    <li>Proof of {cityPage.city} residence</li>
                    <li>Vehicle for inspection</li>
                  </ul>
                </div>
              )}

              {/* Services Available */}
              <div style={{ marginTop: '2rem' }}>
                <h3>Services Available in {cityPage.city}</h3>
                <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
                  All of our title loan services are available at this location:
                </p>
                <div className="grid grid-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="service-card"
                      style={{ textDecoration: 'none', padding: '1rem' }}
                    >
                      <h4 style={{ marginBottom: '0.25rem', fontSize: '1rem' }}>{service.title}</h4>
                      <span style={{ color: 'var(--primary)', fontSize: '0.875rem' }}>Learn More &rarr;</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* State Compliance */}
              {(statePage.maxLoanAmount || statePage.interestRateInfo) && (
                <div className="compliance-box" style={{ marginTop: '2rem' }}>
                  <h4>Understanding Title Loan Laws in {statePage.state}</h4>
                  <p>
                    Residents of {cityPage.city} are protected by {statePage.state} lending regulations.
                  </p>
                  {statePage.maxLoanAmount && (
                    <p><strong>Maximum loan amount in {statePage.state}:</strong> ${statePage.maxLoanAmount.toLocaleString()}</p>
                  )}
                  {statePage.interestRateInfo && (
                    <p><strong>Interest rate information:</strong> {statePage.interestRateInfo}</p>
                  )}
                  <p style={{ marginTop: '1rem', fontSize: '0.75rem', fontStyle: 'italic' }}>
                    This information is for general guidance only and may not reflect the most current
                    legal developments. Consult with a licensed attorney or contact the {statePage.state}
                    Department of Financial Services for the most accurate and up-to-date information.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              {/* Apply CTA */}
              <div className="card" style={{ marginBottom: '2rem', background: 'var(--primary)', color: 'white' }}>
                <h4 style={{ color: 'white' }}>Apply in {cityPage.city}</h4>
                <p style={{ marginBottom: '1rem' }}>Get started with your title loan application today.</p>
                <Link href="/apply" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  Apply Now
                </Link>
                {areaCode && (
                  <a
                    href={`tel:${areaCode}5551234`}
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      marginTop: '1rem',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  >
                    Or Call ({areaCode}) 555-1234
                  </a>
                )}
              </div>

              {/* Landmarks */}
              {landmarks && landmarks.length > 0 && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                  <h4>Near These {cityPage.city} Landmarks</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {landmarks.map((landmark, index) => (
                      <li key={index} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>&#128205;</span>
                        <span>{landmark.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Back to State */}
              <div className="card">
                <h4>More {statePage.state} Locations</h4>
                <Link
                  href={`/locations/${statePage.slug}`}
                  className="btn btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  View All {statePage.state} Cities
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Cities - Neural Mesh */}
      {nearbyCities.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2>Also Serving Nearby {statePage.state} Cities</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
              Can&apos;t make it to our {cityPage.city} location? We also serve:
            </p>
            <div className="nearby-cities">
              {nearbyCities.map((nearbyCity) => {
                const nearbyCitySlug = nearbyCity.city
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)/g, '')
                return (
                  <Link
                    key={nearbyCity.slug}
                    href={`/locations/${statePage.slug}/${nearbyCitySlug}`}
                    className="nearby-city-link"
                  >
                    <span style={{ fontWeight: 600 }}>{nearbyCity.city}</span>
                    <span>&rarr;</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Also Serving Towns */}
      {neighboringTowns && neighboringTowns.length > 0 && (
        <section className="section">
          <div className="container">
            <h3>Also Serving Nearby Towns</h3>
            <p style={{ color: 'var(--muted)' }}>
              In addition to {cityPage.city}, we also serve customers from: {neighboringTowns.map((t) => t.name).join(', ')}.
            </p>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Cash in {cityPage.city}?</h2>
          <p>Apply now and get the cash you need today. Fast approval, competitive rates.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/apply" className="btn btn-accent" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              Apply Now
            </Link>
            {areaCode && (
              <a
                href={`tel:${areaCode}5551234`}
                className="btn"
                style={{ background: 'white', color: 'var(--secondary)', fontSize: '1.125rem', padding: '1rem 2rem' }}
              >
                Call ({areaCode}) 555-1234
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

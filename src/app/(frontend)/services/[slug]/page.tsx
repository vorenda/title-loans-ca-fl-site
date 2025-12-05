import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServices, getServiceBySlug, getStatePages } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RichText } from '@/components/RichText'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service Not Found',
    }
  }

  return {
    title: service.metaTitle || `${service.title} - Get Cash Fast`,
    description: service.metaDescription || service.shortDescription || `Learn about our ${service.title} service. Fast approval, competitive rates, and you keep your vehicle.`,
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const [service, allServices, statePages] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getStatePages(),
  ])

  if (!service) {
    notFound()
  }

  // Get other services for related section
  const otherServices = allServices.filter((s) => s.slug !== slug)

  // Service schema markup
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialProduct',
    name: service.title,
    description: service.shortDescription || service.metaDescription,
    provider: {
      '@type': 'FinancialService',
      name: 'Direct Title Loans',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      />

      {/* Hero Section */}
      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>{service.title}</h1>
          <p style={{ maxWidth: '700px', fontSize: '1.125rem' }}>
            {service.shortDescription || `Get fast cash with our ${service.title} service. Quick approval, competitive rates, and you keep driving your vehicle.`}
          </p>
          <Link href="/apply" className="btn btn-accent" style={{ marginTop: '1rem' }}>
            Apply Now
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
            {/* Main Content */}
            <div>
              <h2>About {service.title}</h2>
              {service.description ? (
                <RichText content={service.description} />
              ) : (
                <div className="rich-text">
                  <p>
                    Our {service.title} service provides you with a fast and convenient way to get the cash you need
                    using your vehicle as collateral. Whether you need money for an emergency expense, home repairs,
                    medical bills, or any other reason, we are here to help.
                  </p>

                  <h3>How It Works</h3>
                  <ol>
                    <li><strong>Apply Online or In Person:</strong> Fill out our simple application with basic information about you and your vehicle.</li>
                    <li><strong>Vehicle Evaluation:</strong> We will assess your vehicle to determine how much cash you can receive.</li>
                    <li><strong>Get Your Cash:</strong> Once approved, receive your money quickly - often the same day.</li>
                    <li><strong>Keep Driving:</strong> You continue to use your vehicle while making affordable payments.</li>
                  </ol>

                  <h3>Benefits</h3>
                  <ul>
                    <li>Fast approval process - get cash in as little as 30 minutes</li>
                    <li>Competitive interest rates</li>
                    <li>Flexible repayment terms</li>
                    <li>No credit check required</li>
                    <li>Keep driving your vehicle</li>
                    <li>Friendly and professional service</li>
                  </ul>

                  <h3>Requirements</h3>
                  <ul>
                    <li>Clear vehicle title in your name</li>
                    <li>Valid government-issued ID</li>
                    <li>Proof of income</li>
                    <li>Proof of residence</li>
                    <li>Vehicle for inspection</li>
                  </ul>
                </div>
              )}

              {/* FAQ Section */}
              <div style={{ marginTop: '3rem' }}>
                <h3>Frequently Asked Questions</h3>

                <div className="faq-item">
                  <div className="faq-question">How much can I borrow?</div>
                  <div className="faq-answer">
                    The amount you can borrow depends on your vehicle&apos;s value. We will evaluate your vehicle and provide
                    you with a loan amount based on its current market value. Typical loans range from $1,000 to $50,000.
                  </div>
                </div>

                <div className="faq-item">
                  <div className="faq-question">How quickly can I get my money?</div>
                  <div className="faq-answer">
                    Most loans are approved and funded the same day you apply. In many cases, you can walk out with
                    cash in hand within 30 minutes of approval.
                  </div>
                </div>

                <div className="faq-item">
                  <div className="faq-question">Will I still be able to drive my vehicle?</div>
                  <div className="faq-answer">
                    Yes! You keep your vehicle and continue driving it throughout the loan period. We only hold
                    onto your title until the loan is paid off.
                  </div>
                </div>

                <div className="faq-item">
                  <div className="faq-question">What if I have bad credit?</div>
                  <div className="faq-answer">
                    We focus on the value of your vehicle, not your credit score. Many customers with poor or
                    no credit history are approved for title loans.
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              {/* Apply CTA */}
              <div className="card" style={{ marginBottom: '2rem', background: 'var(--primary)', color: 'white' }}>
                <h4 style={{ color: 'white' }}>Ready to Apply?</h4>
                <p style={{ marginBottom: '1rem' }}>Get started with your {service.title} application today.</p>
                <Link href="/apply" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  Apply Now
                </Link>
              </div>

              {/* Related Services */}
              <div className="card" style={{ marginBottom: '2rem' }}>
                <h4>Other Services</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {otherServices.slice(0, 5).map((s) => (
                    <li key={s.slug} style={{ marginBottom: '0.75rem' }}>
                      <Link href={`/services/${s.slug}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>&rarr;</span>
                        <span>{s.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Locations */}
              <div className="card">
                <h4>Find a Location</h4>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                  Visit one of our locations to apply in person.
                </p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {statePages.map((state) => (
                    <li key={state.slug} style={{ marginBottom: '0.5rem' }}>
                      <Link href={`/locations/${state.slug}`}>
                        {service.title} in {state.state}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/locations" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                  View All Locations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Get Cash Today with {service.title}</h2>
          <p>Apply now and get the cash you need quickly. Fast approval, competitive rates.</p>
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

import Link from 'next/link'
import { Metadata } from 'next'
import { getServices } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Our Title Loan Services',
  description: 'Explore our title loan services. We offer car title loans, motorcycle title loans, RV title loans, and more. Find the right solution for your needs.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />

      <section className="hero" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1>Our Title Loan Services</h1>
          <p style={{ maxWidth: '600px' }}>
            We offer a variety of title loan options to help you get the cash you need quickly.
            Choose the service that best fits your vehicle and needs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '2rem' }}>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="service-card"
                style={{ textDecoration: 'none' }}
              >
                <h3>{service.title}</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                  {service.shortDescription || 'Learn more about this service and how it can help you get the cash you need quickly and easily.'}
                </p>
                <span className="btn btn-primary">Learn More</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Not Sure Which Service is Right for You?</h2>
          <p>Contact us and we will help you find the best option for your situation.</p>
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

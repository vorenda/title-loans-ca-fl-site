import Link from 'next/link'

interface Service {
  slug: string
  title: string
}

interface State {
  slug: string
  state: string
}

interface FooterProps {
  siteName: string
  phone?: string
  email?: string
  address?: string
  services: Service[]
  states: State[]
}

export function Footer({ siteName, phone, email, address, services, states }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-column">
            <h4>{siteName}</h4>
            <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '1rem' }}>
              Fast, reliable title loans when you need cash quickly. We offer competitive rates and quick approvals.
            </p>
            {phone && (
              <p style={{ marginBottom: '0.5rem' }}>
                <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} style={{ color: '#3b82f6' }}>
                  {phone}
                </a>
              </p>
            )}
            {email && (
              <p style={{ marginBottom: '0.5rem' }}>
                <a href={`mailto:${email}`} style={{ color: '#9ca3af' }}>
                  {email}
                </a>
              </p>
            )}
            {address && (
              <p style={{ color: '#9ca3af', fontSize: '14px' }}>{address}</p>
            )}
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4>Our Services</h4>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/services">View All Services</Link>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div className="footer-column">
            <h4>Locations</h4>
            <ul>
              {states.map((state) => (
                <li key={state.slug}>
                  <Link href={`/locations/${state.slug}`}>{state.state}</Link>
                </li>
              ))}
              <li>
                <Link href="/locations">View All Locations</Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/how-it-works">How It Works</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/apply">Apply Now</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div
          style={{
            background: '#1f2937',
            padding: '1.5rem',
            borderRadius: '8px',
            marginBottom: '2rem',
          }}
        >
          <p style={{ color: '#9ca3af', fontSize: '12px', lineHeight: 1.6, marginBottom: 0 }}>
            <strong style={{ color: '#d1d5db' }}>Disclosure:</strong> This website is not a lender or lending partner.
            We connect you with lenders who may provide title loans. Loan approval, terms, and conditions are determined
            by the individual lender. APR can range from 36% to 360% depending on your state and lender. Title loans
            are high-cost loans and may not be suitable for all borrowers. Please review all terms carefully before
            accepting any loan offer. This information is for educational purposes only and does not constitute
            financial advice.
          </p>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} {siteName}. All rights reserved.</p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <Link href="/sitemap.xml" style={{ color: '#9ca3af' }}>Sitemap</Link>
            <Link href="/privacy-policy" style={{ color: '#9ca3af' }}>Privacy</Link>
            <Link href="/terms" style={{ color: '#9ca3af' }}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

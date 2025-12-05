import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '500px' }}>
        <h1 style={{ fontSize: '5rem', color: '#e5e7eb', marginBottom: '1rem' }}>404</h1>
        <h2 style={{ marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Here are some helpful links:</p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/" className="btn btn-primary">
              Go to Homepage
            </Link>
            <Link href="/locations" className="btn btn-outline">
              Find Locations
            </Link>
          </div>

          <div style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--muted)' }}>
            <p style={{ marginBottom: '0.5rem' }}>Looking for something specific?</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.25rem' }}>
                <Link href="/services">Our Services</Link>
              </li>
              <li style={{ marginBottom: '0.25rem' }}>
                <Link href="/contact">Contact Us</Link>
              </li>
              <li>
                <Link href="/apply">Apply Now</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

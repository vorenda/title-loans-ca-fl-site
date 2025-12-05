'use client'

import Link from 'next/link'
import { useState } from 'react'

interface Service {
  slug: string
  title: string
}

interface State {
  slug: string
  state: string
  stateCode: string
  cityCount?: number
}

interface HeaderProps {
  siteName: string
  phone?: string
  services: Service[]
  states: State[]
}

export function Header({ siteName, phone, services, states }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="header-logo">
          {siteName}
        </Link>

        <nav className="header-nav">
          <Link href="/">Home</Link>

          {/* Services Dropdown */}
          <div
            className="nav-dropdown"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
            style={{ position: 'relative' }}
          >
            <Link href="/services" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              Services
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            {activeDropdown === 'services' && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  width: '250px',
                  background: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                  padding: '8px 0',
                  zIndex: 1000,
                }}
              >
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    style={{
                      display: 'block',
                      padding: '10px 16px',
                      color: '#374151',
                      fontSize: '14px',
                    }}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Locations Dropdown */}
          <div
            className="nav-dropdown"
            onMouseEnter={() => setActiveDropdown('locations')}
            onMouseLeave={() => setActiveDropdown(null)}
            style={{ position: 'relative' }}
          >
            <Link href="/locations" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              Locations
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            {activeDropdown === 'locations' && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  width: '220px',
                  background: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                  padding: '8px 0',
                  zIndex: 1000,
                }}
              >
                {states.map((state) => (
                  <Link
                    key={state.slug}
                    href={`/locations/${state.slug}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 16px',
                      color: '#374151',
                      fontSize: '14px',
                    }}
                  >
                    <span>{state.state}</span>
                    {state.cityCount && (
                      <span style={{ color: '#9ca3af', fontSize: '12px' }}>
                        {state.cityCount} cities
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/how-it-works">How It Works</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="header-cta">
          {phone && (
            <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} className="header-phone">
              {phone}
            </a>
          )}
          <Link href="/apply" className="btn btn-primary">
            Apply Now
          </Link>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            {mobileMenuOpen ? (
              <path d="M6 18L18 6M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            ) : (
              <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            padding: '1rem',
            borderTop: '1px solid #e5e7eb',
            background: 'white',
          }}
        >
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link>
            <Link href="/locations" onClick={() => setMobileMenuOpen(false)}>Locations</Link>
            <Link href="/how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <Link href="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
            {phone && (
              <a
                href={`tel:${phone.replace(/[^0-9]/g, '')}`}
                style={{
                  background: 'var(--primary)',
                  color: 'white',
                  padding: '12px',
                  borderRadius: '8px',
                  textAlign: 'center',
                  fontWeight: 600,
                }}
              >
                Call {phone}
              </a>
            )}
            <Link
              href="/apply"
              style={{
                background: 'var(--secondary)',
                color: 'white',
                padding: '12px',
                borderRadius: '8px',
                textAlign: 'center',
                fontWeight: 600,
              }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Apply Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

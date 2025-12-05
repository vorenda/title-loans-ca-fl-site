'use client'

import { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '500px' }}>
        <h1 style={{ fontSize: '5rem', color: '#e5e7eb', marginBottom: '1rem' }}>500</h1>
        <h2 style={{ marginBottom: '1rem' }}>Something Went Wrong</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          We apologize for the inconvenience. Our team has been notified and is working to fix the issue.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={reset} className="btn btn-primary">
            Try Again
          </button>
          <Link href="/" className="btn btn-outline">
            Go to Homepage
          </Link>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <Link href="/contact" style={{ fontSize: '0.875rem' }}>
            Contact Support
          </Link>
        </div>

        {process.env.NODE_ENV === 'development' && error.digest && (
          <p style={{ marginTop: '2rem', fontSize: '0.75rem', color: 'var(--muted)' }}>
            Error ID: {error.digest}
          </p>
        )}
      </div>
    </div>
  )
}

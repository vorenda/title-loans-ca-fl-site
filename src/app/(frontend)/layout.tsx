import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getNavigationData, getSettings } from '@/lib/payload'
import './globals.css'

export const metadata = {
  title: {
    default: 'Title Loans - Fast Cash Using Your Vehicle',
    template: '%s | Title Loans',
  },
  description: 'Get fast title loans with quick approval. We serve California and Florida with competitive rates and easy application process.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  let navData = { services: [] as { slug: string; title: string }[], states: [] as { slug: string; state: string; stateCode: string; cityCount: number }[] }
  let settings = null

  try {
    [navData, settings] = await Promise.all([
      getNavigationData(),
      getSettings().catch(() => null),
    ])
  } catch (error) {
    // Fallback for build time when DB might not be available
    console.error('Failed to load navigation data:', error)
  }

  const siteName = settings?.siteName || 'Direct Title Loans'
  const phone = settings?.contactInfo?.phone || '(800) 555-1234'
  const email = settings?.contactInfo?.email || 'info@titleloan.com'
  const address = settings?.contactInfo?.address || ''

  return (
    <html lang="en">
      <body>
        <Header
          siteName={siteName}
          phone={phone}
          services={navData.services}
          states={navData.states}
        />
        <main>{children}</main>
        <Footer
          siteName={siteName}
          phone={phone}
          email={email}
          address={address}
          services={navData.services}
          states={navData.states}
        />
      </body>
    </html>
  )
}

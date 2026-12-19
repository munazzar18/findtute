import './globals.css'
import './styles/style.css'
import './styles/output.css'
import type { Metadata, Viewport } from 'next'
import { Nunito } from 'next/font/google'
import { Toaster } from 'react-hot-toast'

// Variable font: one file per style instead of one per weight (was 18 files).
const nunito = Nunito({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-nunito',
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://findtute.com'
const DESCRIPTION =
  'FindTute connects students and parents with qualified tutors for online and in-person (home) tuition. Browse verified teachers by subject, grade and location, compare hourly and monthly rates, and start learning today.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'FindTute – Find Online & Home Tutors Near You',
    template: '%s | FindTute',
  },
  description: DESCRIPTION,
  applicationName: 'FindTute',
  openGraph: {
    type: 'website',
    siteName: 'FindTute',
    locale: 'en_US',
    url: '/',
    title: 'FindTute – Find Online & Home Tutors Near You',
    description: DESCRIPTION,
    images: [{ url: '/assets/images/about/about-1.png', alt: 'FindTute tutors' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FindTute – Find Online & Home Tutors Near You',
    description: DESCRIPTION,
    images: ['/assets/images/about/about-1.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#1CBBB4',
  width: 'device-width',
  initialScale: 1,
}

// No cookies are read here: public pages are prerendered as static HTML. Signed-in UI
// (navbar account menu) loads as small client islands, and the dashboard/admin layouts
// read the session themselves.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${nunito.variable}`}>
      <body className={nunito.className}>
        <Toaster position="top-right" toastOptions={{ duration: 5000 }} />
        {children}
      </body>
    </html>
  )
}

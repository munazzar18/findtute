import type { Metadata } from 'next'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'How It Works – Find a Tutor in 3 Steps',
  description: 'Search tutors by subject, grade and location, compare rates and profiles, then message your tutor and start online or home lessons.',
  path: '/how-it-works',
})

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The (home) layout already provides <main>; nesting another one is invalid HTML.
  return children
}

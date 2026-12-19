import type { Metadata } from 'next'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'About FindTute – Connecting Students with Great Tutors',
  description: 'Learn how FindTute helps students and parents find trusted online and home tutors, and helps teachers reach new students across Pakistan.',
  path: '/about',
})

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The (home) layout already provides <main>; nesting another one is invalid HTML.
  return children
}

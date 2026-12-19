import type { Metadata } from 'next'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about finding tutors, online and home lessons, payments and teacher subscriptions on FindTute.',
  path: '/faqs',
})

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The (home) layout already provides <main>; nesting another one is invalid HTML.
  return children
}

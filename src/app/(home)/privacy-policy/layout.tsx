import type { Metadata } from 'next'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'How FindTute collects, uses and protects your personal information.',
  path: '/privacy-policy',
})

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The (home) layout already provides <main>; nesting another one is invalid HTML.
  return children
}

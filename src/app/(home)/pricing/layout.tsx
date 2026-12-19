import type { Metadata } from 'next'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Pricing for Teachers – List Your Tutoring Profile',
  description: 'Teachers can list their tutoring profile on FindTute for Rs. 499 per month or Rs. 3,999 per year. Students and parents use FindTute for free.',
  path: '/pricing',
})

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The (home) layout already provides <main>; nesting another one is invalid HTML.
  return children
}

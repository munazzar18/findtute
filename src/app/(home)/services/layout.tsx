import type { Metadata } from 'next'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Tutoring Services – Online & Home Tuition',
  description: 'One-to-one online lessons and in-person home tuition for school and college students, across subjects and grades, with qualified tutors.',
  path: '/services',
})

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The (home) layout already provides <main>; nesting another one is invalid HTML.
  return children
}

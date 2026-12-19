import type { Metadata } from 'next'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Create an Account',
  description: 'Join FindTute as a student, parent or teacher.',
  path: '/auth/register',
})

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <main>{children}</main>
}

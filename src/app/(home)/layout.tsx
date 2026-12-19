import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Metadata lives on each page (see app/lib/seo.ts) so every URL has its own title,
// description and canonical link.
export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

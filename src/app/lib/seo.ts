import type { Metadata } from 'next'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://findtute.com').replace(/\/$/, '')

const DEFAULT_IMAGE = '/assets/images/about/about-1.png'

/**
 * Per-page metadata with a unique title/description and a self-referencing canonical URL.
 * Every page must set its own canonical; otherwise it would inherit the home page's.
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  image = DEFAULT_IMAGE,
}: {
  title: string
  description: string
  path: string
  noindex?: boolean
  image?: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'FindTute',
      url: path,
      title,
      description,
      images: [{ url: image }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

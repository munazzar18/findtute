import type { MetadataRoute } from 'next'
import { SITE_URL } from './lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Signed-in areas and APIs have nothing to index.
      disallow: ['/dashboard', '/admin', '/api/', '/auth/login', '/auth/forgot-password', '/auth/reset-password', '/auth/verify-otp', '/onboarding'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

/** @type {import('next').NextConfig} */
const securityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    // Online sessions need camera, microphone and screen sharing; the profile uses location.
    { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), display-capture=(self), geolocation=(self)' },
]

const nextConfig = {
    reactStrictMode: false,
    poweredByHeader: false,
    images: {
        // `domains` is deprecated; remotePatterns is the supported equivalent.
        remotePatterns: [
            { protocol: 'https', hostname: 'findtute.com' },
            { protocol: 'https', hostname: 'www.findtute.com' },
            { protocol: 'http', hostname: 'localhost' },
        ],
        // Serve modern formats: AVIF/WebP are typically 30-70% smaller than the PNGs.
        formats: ['image/avif', 'image/webp'],
    },
    async headers() {
        return [{ source: '/:path*', headers: securityHeaders }]
    },
};

export default nextConfig;

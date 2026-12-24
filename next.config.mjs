/** @type {import('next').NextConfig} */
const nextConfig = {
    // Public pages hold no visitor data. These headers are also sent with error responses,
    // so only Vercel, which never stores a 5xx response, may keep a page (two minutes).
    // Browsers and other shared caches must check with the server before every reuse.
    // Account pages keep the private default.
    async headers() {
        return [{
            source: '/((?!admin|agent|auth|login|register|forgot-password|profile|book-appointment|api|_next|social|opengraph-image|twitter-image|.*\\.).*)',
            headers: [
                { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
                { key: 'Vercel-CDN-Cache-Control', value: 'max-age=120, stale-while-revalidate=600' },
            ],
        }, {
            source: '/sitemap.xml',
            headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
        }];
    },
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'assets.performic.in',
            },
            {
                protocol: 'https',
                hostname: '*.r2.dev',
            },
            {
                protocol: 'https',
                hostname: 'placehold.co',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
            },
            {
                protocol: 'https',
                hostname: 'images.shiksha.com',
            },
        ]
    }
};

export default nextConfig;

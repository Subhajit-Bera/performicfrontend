// Proves domain control to IndexNow (Bing and other engines). Set INDEXNOW_KEY to a
// random value of 8 to 128 letters, numbers or hyphens to switch it on.
export const dynamic = 'force-dynamic';

export function GET() {
    const key = process.env.INDEXNOW_KEY?.trim();
    if (!key || !/^[a-z0-9-]{8,128}$/i.test(key)) return new Response('Not configured', { status: 404 });
    return new Response(key, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
}

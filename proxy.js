import { NextResponse } from 'next/server';

export function proxy(request) {
    const path = request.nextUrl.pathname;
    const headers = new Headers(request.headers);
    headers.set('x-performic-locale', path.match(/^\/(bn|hi)(?:\/|$)/)?.[1] || 'en');
    const response = NextResponse.next({ request: { headers } });
    if (process.env.VERCEL_ENV === 'preview' || process.env.SEARCH_NOINDEX === 'true' ||
        /^\/(admin|agent|auth|login|register|forgot-password|profile)(?:\/|$)/.test(path)) {
        response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    } else if (/^\/book-appointment(?:\/|$)/.test(path)) {
        response.headers.set('X-Robots-Tag', 'noindex, follow');
    }
    return response;
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };

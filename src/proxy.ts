import { NextResponse, type NextRequest } from 'next/server';
import { ACCESS_COOKIE, REFRESH_COOKIE } from '@/helpers/cookie-names';

type Payload = { role?: string; exp?: number };

const decode = (part: string) => Uint8Array.from(atob(part.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function verifyToken(token: string | undefined): Promise<Payload | null> {
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!token || !secret) return null;
    try {
        const [header, payload, signature] = token.split('.');
        const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
            'verify',
        ]);
        const valid = await crypto.subtle.verify('HMAC', key, decode(signature), new TextEncoder().encode(`${header}.${payload}`));
        if (!valid) return null;
        const data = JSON.parse(new TextDecoder().decode(decode(payload))) as Payload;
        if (data.exp && data.exp * 1000 < Date.now()) return null;
        return data;
    } catch {
        return null;
    }
}

export async function proxy(request: NextRequest) {
    const access = request.cookies.get(ACCESS_COOKIE)?.value;
    const hasRefresh = request.cookies.has(REFRESH_COOKIE);

    if (!access && !hasRefresh) {
        const url = new URL('/login', request.url);
        url.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
        return NextResponse.redirect(url);
    }

    if (request.nextUrl.pathname.startsWith('/admin') && access) {
        const payload = await verifyToken(access);
        if (payload?.role !== 'ADMIN') return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/my-tickets/:path*',
        '/settings/:path*',
        '/tickets/:path*',
        '/checkout/:path*',
        '/result/:path*',
        '/seats/:path*',
    ],
};

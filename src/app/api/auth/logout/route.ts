import { NextResponse } from 'next/server';
import { env } from '@/config/env';
import { clearAuthCookies, getRefreshToken } from '@/helpers/cookies';

export async function POST() {
    const refreshToken = await getRefreshToken();

    if (refreshToken) {
        await fetch(`${env.API_URL}/auth/logout`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken }),
            cache: 'no-store',
        }).catch(() => null);
    }

    await clearAuthCookies();

    return new NextResponse(null, { status: 204 });
}

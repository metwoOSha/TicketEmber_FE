import { NextResponse } from 'next/server';
import { env } from '@/config/env';
import { setAuthCookies } from '@/helpers/cookies';

export async function signIn(path: string, body: unknown) {
    const res = await fetch(`${env.API_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        cache: 'no-store',
    });
    const data = await res.json().catch(() => null);

    if (!res.ok) {
        return NextResponse.json(data, { status: res.status });
    }

    const tokens = data as { accessToken: string; refreshToken: string };
    await setAuthCookies(tokens);

    const meRes = await fetch(`${env.API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
        cache: 'no-store',
    });

    return NextResponse.json(await meRes.json(), { status: meRes.status });
}

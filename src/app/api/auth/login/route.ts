import { NextResponse } from 'next/server';
import { env } from '@/config/env';
import { setAuthCookies } from '@/helpers/cookies';

export async function POST(req: Request) {
    const body = await req.json();

    const loginRes = await fetch(`${env.API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        cache: 'no-store',
    });
    const loginData = await loginRes.json().catch(() => null);

    if (!loginRes.ok) {
        return NextResponse.json(loginData, { status: loginRes.status });
    }

    const tokens = loginData as { accessToken: string; refreshToken: string };
    await setAuthCookies(tokens);

    const meRes = await fetch(`${env.API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
        cache: 'no-store',
    });

    return NextResponse.json(await meRes.json(), { status: meRes.status });
}

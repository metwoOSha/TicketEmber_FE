import { NextResponse } from 'next/server';
import { refreshTokens } from '@/helpers/refresh';

export async function POST() {
    const accessToken = await refreshTokens();

    if (!accessToken) {
        return NextResponse.json({ message: 'Session expired' }, { status: 401 });
    }

    return new NextResponse(null, { status: 204 });
}

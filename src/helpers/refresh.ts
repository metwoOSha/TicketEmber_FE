import { env } from '@/config/env';
import { clearAuthCookies, getRefreshToken, setAuthCookies } from '@/helpers/cookies';

type Tokens = { accessToken: string; refreshToken: string };

export async function refreshTokens(): Promise<string | null> {
    const refreshToken = await getRefreshToken();
    if (!refreshToken) return null;

    const res = await fetch(`${env.API_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
        cache: 'no-store',
    });

    if (!res.ok) {
        await clearAuthCookies();
        return null;
    }

    const tokens = (await res.json()) as Tokens;
    await setAuthCookies(tokens);

    return tokens.accessToken;
}

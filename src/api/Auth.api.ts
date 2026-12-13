import type { ForgotValues, LoginValues, RegisterValues, ResetValues } from '@/schemas/auth.schema';
import type { User } from '@/types/user.types';
import { ApiError, get, post } from '@/api/http';

export async function login(values: LoginValues): Promise<User> {
    return post<User>('/auth/login', values);
}

export async function register({ name, email, password }: RegisterValues): Promise<User> {
    await post('/auth/register', { name, email, password });
    return login({ email, password });
}

export async function forgotPassword({ email }: ForgotValues): Promise<void> {
    await post('/auth/forgot-password', { email });
}

export async function resetPassword({ token, password }: ResetValues & { token: string }): Promise<User> {
    return post<User>('/auth/reset-password', { token, password });
}

export async function logout(): Promise<void> {
    await post('/auth/logout');
}

export async function getMe(): Promise<User | null> {
    try {
        return await get<User>('/users/me');
    } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
    }
}

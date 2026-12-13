'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ApiError } from '@/api/http';
import Button from '@/components/Button/Button';
import Input from '@/components/Input/Input';
import { useLogin } from '@/hooks/useAuth';
import { type LoginValues, loginSchema } from '@/schemas/auth.schema';
import { useBookingStore } from '@/store/booking.store';
import cls from './Auth.module.css';
import AuthTabs from './AuthTabs';
import HoldNotice from './HoldNotice';

function loginError(error: Error) {
    return error instanceof ApiError && error.status === 401 ? 'Wrong email or password' : error.message;
}

export default function LoginForm() {
    const hasHold = useBookingStore((s) => !!s.selection);
    const { mutate, isPending, error } = useLogin();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

    return (
        <form className={cls.form} onSubmit={handleSubmit((values) => mutate(values))} noValidate>
            <HoldNotice />
            <AuthTabs active="/login" />
            <div className={cls.fields}>
                <Input label="EMAIL" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
                <Input
                    label="PASSWORD"
                    type="password"
                    placeholder="At least 8 characters"
                    error={errors.password?.message}
                    {...register('password')}
                />
            </div>
            <div className={cls.actions}>
                <Button type="submit" arrow loading={isPending}>
                    {hasHold ? 'Log in and continue' : 'Log in'}
                </Button>
                {error && (
                    <p className={cls.error} role="alert">
                        {loginError(error)}
                    </p>
                )}
            </div>
            <p className={cls.note}>Demo project: payments are fake, no real money. Use any email.</p>
        </form>
    );
}

'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Button from '@/components/Button/Button';
import Input from '@/components/Input/Input';
import { useRegister } from '@/hooks/useAuth';
import { type RegisterValues, registerSchema } from '@/schemas/auth.schema';
import { useBookingStore } from '@/store/booking.store';
import cls from './Auth.module.css';
import AuthTabs from './AuthTabs';
import HoldNotice from './HoldNotice';

export default function RegisterForm() {
    const hasHold = useBookingStore((s) => !!s.selection);
    const { mutate, isPending, error } = useRegister();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

    return (
        <form className={cls.form} onSubmit={handleSubmit((values) => mutate(values))} noValidate>
            <HoldNotice />
            <AuthTabs active="/register" />
            <div className={cls.fields}>
                <Input label="NAME" placeholder="Your name" error={errors.name?.message} {...register('name')} />
                <Input label="EMAIL" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
                <Input
                    label="PASSWORD"
                    type="password"
                    placeholder="At least 8 characters"
                    error={errors.password?.message}
                    {...register('password')}
                />
                <Input
                    label="REPEAT PASSWORD"
                    type="password"
                    placeholder="Repeat password"
                    error={errors.repeatPassword?.message}
                    {...register('repeatPassword')}
                />
            </div>
            <div className={cls.actions}>
                <Button type="submit" arrow loading={isPending}>
                    {hasHold ? 'Create account and continue' : 'Create account'}
                </Button>
                {error && (
                    <p className={cls.error} role="alert">
                        {error.message}
                    </p>
                )}
            </div>
            <p className={cls.note}>Demo project: payments are fake, no real money. Use any email.</p>
        </form>
    );
}

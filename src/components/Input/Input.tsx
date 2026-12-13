import clsx from 'clsx';
import { type InputHTMLAttributes, type Ref, useId } from 'react';
import cls from './Input.module.css';

type Props = {
    label: string;
    error?: string;
    ref?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>;

/**
 * Underlined field with a caps label. Works with react-hook-form's `register`.
 * The error is the field's description (aria-describedby), not part of its name.
 */
export default function Input({ label, error, className, ref, id, ...rest }: Props) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const errorId = `${inputId}-error`;

    return (
        <div className={clsx(cls.field, className)}>
            <div className={cls.top}>
                <label htmlFor={inputId} className={cls.label}>
                    {label}
                </label>
                {error && (
                    <span id={errorId} className={cls.error}>
                        {error}
                    </span>
                )}
            </div>
            <input
                ref={ref}
                id={inputId}
                className={clsx(cls.input, error && cls.invalid)}
                aria-invalid={!!error}
                aria-describedby={error ? errorId : undefined}
                {...rest}
            />
        </div>
    );
}

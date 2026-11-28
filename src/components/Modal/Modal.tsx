'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import cls from './Modal.module.css';

type Props = { label: string; onClose: () => void; children: ReactNode };

/**
 * Full-screen dimmed overlay. Closes on ESC and on click outside the content.
 * Opened with showModal(): it goes to the browser's top layer, so it's always above the header
 * whatever the z-index, and the page behind can't be focused or clicked.
 */
export default function Modal({ label, onClose, children }: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        // Unmounting removes the dialog before close() runs, so the browser can't return focus itself
        const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        dialog?.showModal();
        closeRef.current?.focus();
        document.body.style.overflow = 'hidden';
        return () => {
            dialog?.close();
            document.body.style.overflow = '';
            opener?.focus();
        };
    }, []);

    return (
        <dialog
            ref={ref}
            className={cls.overlay}
            aria-label={label}
            onCancel={(e) => {
                // ESC: let the parent unmount us instead of the browser closing the dialog on its own
                e.preventDefault();
                onClose();
            }}
        >
            <button type="button" className={cls.backdrop} aria-label="Close" tabIndex={-1} onClick={onClose} />
            <button ref={closeRef} type="button" className={cls.close} onClick={onClose} aria-label="Close">
                <span className={cls.esc}>ESC</span>Close
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M2 2l10 10M12 2L2 12" />
                </svg>
            </button>
            <div className={cls.content}>{children}</div>
        </dialog>
    );
}

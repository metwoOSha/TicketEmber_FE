'use client';

import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import Highlight from '@/components/Highlight/Highlight';
import NavLink from '@/components/NavLink/NavLink';
import { useSearch } from '@/hooks/useSearch';
import type { SearchHit } from '@/types/movie.types';
import { tmdbImage } from '@/utils/tmdb';
import cls from './SearchModal.module.css';

type Props = { initialQuery?: string; onClose: () => void };

export default function SearchModal({ initialQuery = '', onClose }: Props) {
    const router = useRouter();
    const [query, setQuery] = useState(initialQuery);
    const [active, setActive] = useState(0);
    const { data } = useSearch(query);

    const hits = useMemo(() => [...(data?.nowShowing ?? []), ...(data?.comingSoon ?? [])], [data]);
    const hasQuery = query.trim().length > 0;
    const nowCount = data?.nowShowing.length ?? 0;

    const ref = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // showModal() puts the search in the browser's top layer: full screen whatever the header's
    // transform, focus stays inside, and the page behind can't be clicked or tabbed to
    useEffect(() => {
        const dialog = ref.current;
        // Unmounting removes the dialog before close() runs, so the browser can't return focus itself
        const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        dialog?.showModal();
        // React's autoFocus is not the HTML attribute, so showModal() would focus the backdrop button
        inputRef.current?.focus();
        document.body.style.overflow = 'hidden';
        return () => {
            dialog?.close();
            document.body.style.overflow = '';
            opener?.focus();
        };
    }, []);

    const open = (hit: SearchHit, comingSoon: boolean) => {
        router.push(comingSoon ? '/coming-soon' : `/movies/${hit.id}`);
        onClose();
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((i) => Math.min(i + 1, hits.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
        } else if (e.key === 'Enter' && hits[active]) {
            open(hits[active], active >= nowCount);
        }
    };

    const renderGroup = (title: string, items: SearchHit[], offset: number, comingSoon: boolean) =>
        items.length > 0 && (
            <>
                <div className={cls.group}>{title}</div>
                {items.map((hit, i) => {
                    const poster = tmdbImage(hit.posterPath, 'w185');
                    return (
                        <button
                            key={hit.id}
                            type="button"
                            className={clsx(cls.hit, offset + i === active && cls.active)}
                            onMouseEnter={() => setActive(offset + i)}
                            onClick={() => open(hit, comingSoon)}
                        >
                            <span className={cls.thumb} style={{ background: `linear-gradient(170deg, ${hit.tint[0]}, #050507)` }}>
                                {poster && <img src={poster} alt="" />}
                            </span>
                            <span className={cls.text}>
                                <span className={cls.title}>
                                    <Highlight text={hit.title} query={query} />
                                </span>
                                <span className={cls.meta}>{hit.meta}</span>
                            </span>
                            <span className={cls.note}>{hit.note}</span>
                        </button>
                    );
                })}
            </>
        );

    return (
        <dialog
            ref={ref}
            className={cls.overlay}
            aria-label="Search films"
            onKeyDown={onKeyDown}
            onCancel={(e) => {
                // ESC: the parent unmounts us
                e.preventDefault();
                onClose();
            }}
        >
            <button type="button" className={cls.backdrop} aria-label="Close search" tabIndex={-1} onClick={onClose} />
            <div className={cls.panel}>
                <div className={cls.field}>
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="M20 20l-4-4" />
                    </svg>
                    <input
                        ref={inputRef}
                        className={cls.input}
                        placeholder="Search films"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setActive(0);
                        }}
                    />
                    <span className={cls.esc}>ESC</span>
                </div>
                {renderGroup('NOW SHOWING', data?.nowShowing ?? [], 0, false)}
                {renderGroup('COMING SOON', data?.comingSoon ?? [], nowCount, true)}
                {hasQuery && data && hits.length === 0 && (
                    <div className={cls.empty}>
                        <div className={cls.emptyTitle}>No films match &quot;{query}&quot;</div>
                        <p>Check the spelling or try a shorter title. You can also browse everything we have:</p>
                        <div className={cls.browse}>
                            <NavLink href="/" onClick={onClose}>
                                Now showing →
                            </NavLink>
                            <NavLink href="/coming-soon" onClick={onClose}>
                                Coming soon →
                            </NavLink>
                        </div>
                    </div>
                )}
                <div className={cls.footer}>
                    {hits.length > 0 && (
                        <>
                            <span>↑↓ navigate</span>
                            <span>Enter open</span>
                        </>
                    )}
                    <span>Esc close</span>
                    {hasQuery && (
                        <span className={cls.count}>
                            {hits.length} result{hits.length === 1 ? '' : 's'}
                        </span>
                    )}
                </div>
            </div>
        </dialog>
    );
}

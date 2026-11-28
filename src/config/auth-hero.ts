// Big headline and eyebrow on the poster side of auth pages, by route.

const HEROES: Record<string, [string, string]> = {
    '/register': ['Book in', 'two clicks.'],
};

export const DEFAULT_HERO: [string, string] = ['Welcome', 'back.'];
export const DEFAULT_EYEBROW = 'CINEMA SEATS IN A FEW CLICKS';

/** Seats picked before logging in change the headline, in the right number. */
export function getAuthHero(pathname: string, heldSeats: number) {
    if (pathname === '/login' && heldSeats > 0) {
        const many = heldSeats > 1;
        return {
            eyebrow: many ? 'YOUR SEATS ARE WAITING' : 'YOUR SEAT IS WAITING',
            lines: (many ? ['Your seats', 'are waiting.'] : ['Your seat', 'is waiting.']) as [string, string],
        };
    }
    return { eyebrow: DEFAULT_EYEBROW, lines: HEROES[pathname] ?? DEFAULT_HERO };
}

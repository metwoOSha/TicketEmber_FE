// Big headline and eyebrow on the poster side of auth pages, by route.

const HEROES: Record<string, [string, string]> = {
    '/register': ['Book in', 'two clicks.'],
};

export const DEFAULT_HERO: [string, string] = ['Welcome', 'back.'];
export const DEFAULT_EYEBROW = 'CINEMA SEATS IN A FEW CLICKS';

export function getAuthHero(pathname: string) {
    return { eyebrow: DEFAULT_EYEBROW, lines: HEROES[pathname] ?? DEFAULT_HERO };
}

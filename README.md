# Ticketember

Cinema booking site and admin CRM in one Next.js app — pick a session, hold seats for 15 minutes, pay on a fake checkout and get tickets with a QR code.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5-FF4154?logo=reactquery&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-443E38)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?logo=zod&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS%20Modules-1572B6?logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

**[Live demo](https://ticketember.vercel.app)** · **[Backend repo](https://github.com/metwoOSha/TicketEmber_BE)** · **[API docs](https://ticketember-api.onrender.com/api)** · **[FakePay](https://github.com/metwoOSha/FakePay)**

## Try it

Create an account with any email — no confirmation needed. Payments go through [FakePay](https://github.com/metwoOSha/FakePay), a fake provider: any 16-digit card number pays and no money moves. The tickets arrive by email with QR codes.

## Screenshots

<p float="left">
  <img src="docs/screenshots/home.png" width="49%" />
  <img src="docs/screenshots/home-hover.png" width="49%" />
</p>

<p float="left">
  <img src="docs/screenshots/movie.png" width="49%" />
  <img src="docs/screenshots/seats-selected.png" width="49%" />
</p>

<p float="left">
  <img src="docs/screenshots/checkout.png" width="49%" />
  <img src="docs/screenshots/ticket.png" width="49%" />
</p>

<p float="left">
  <img src="docs/screenshots/my-tickets.png" width="49%" />
  <img src="docs/screenshots/result-paid.png" width="49%" />
</p>

**On a phone**

<p float="left">
  <img src="docs/screenshots/phone-home.png" width="24%" />
  <img src="docs/screenshots/phone-seats-selected.png" width="24%" />
  <img src="docs/screenshots/phone-checkout.png" width="24%" />
  <img src="docs/screenshots/phone-ticket.png" width="24%" />
</p>

**Admin CRM**

<p float="left">
  <img src="docs/screenshots/admin-dashboard.png" width="49%" />
  <img src="docs/screenshots/admin-showtimes.png" width="49%" />
</p>

<p float="left">
  <img src="docs/screenshots/admin-showtime.png" width="49%" />
  <img src="docs/screenshots/admin-orders-light.png" width="49%" />
</p>

<details>
<summary><b>Every other screen</b></summary>

**Site**

<p float="left">
  <img src="docs/screenshots/home-signed-in.png" width="49%" />
  <img src="docs/screenshots/search.png" width="49%" />
  <img src="docs/screenshots/coming-soon.png" width="49%" />
  <img src="docs/screenshots/seats.png" width="49%" />
  <img src="docs/screenshots/seats-unpaid.png" width="49%" />
  <img src="docs/screenshots/seats-guest-login.png" width="49%" />
  <img src="docs/screenshots/my-tickets-past.png" width="49%" />
  <img src="docs/screenshots/result-expired.png" width="49%" />
  <img src="docs/screenshots/settings.png" width="49%" />
  <img src="docs/screenshots/not-found.png" width="49%" />
</p>

**Auth**

<p float="left">
  <img src="docs/screenshots/login.png" width="49%" />
  <img src="docs/screenshots/login-errors.png" width="49%" />
  <img src="docs/screenshots/register.png" width="49%" />
  <img src="docs/screenshots/forgot.png" width="49%" />
  <img src="docs/screenshots/forgot-sent.png" width="49%" />
  <img src="docs/screenshots/reset.png" width="49%" />
</p>

**Admin**

<p float="left">
  <img src="docs/screenshots/admin-movies.png" width="49%" />
  <img src="docs/screenshots/admin-movie.png" width="49%" />
  <img src="docs/screenshots/admin-halls.png" width="49%" />
  <img src="docs/screenshots/admin-orders.png" width="49%" />
  <img src="docs/screenshots/admin-check-in.png" width="49%" />
  <img src="docs/screenshots/admin-dashboard-light.png" width="49%" />
  <img src="docs/screenshots/admin-showtimes-light.png" width="49%" />
  <img src="docs/screenshots/admin-movies-light.png" width="49%" />
</p>

**Phone**

<p float="left">
  <img src="docs/screenshots/phone-menu.png" width="24%" />
  <img src="docs/screenshots/phone-search.png" width="24%" />
  <img src="docs/screenshots/phone-movie.png" width="24%" />
  <img src="docs/screenshots/phone-seats.png" width="24%" />
  <img src="docs/screenshots/phone-seats-unpaid.png" width="24%" />
  <img src="docs/screenshots/phone-my-tickets.png" width="24%" />
  <img src="docs/screenshots/phone-my-tickets-past.png" width="24%" />
  <img src="docs/screenshots/phone-result-paid.png" width="24%" />
  <img src="docs/screenshots/phone-result-expired.png" width="24%" />
  <img src="docs/screenshots/phone-coming-soon.png" width="24%" />
  <img src="docs/screenshots/phone-settings.png" width="24%" />
  <img src="docs/screenshots/phone-login.png" width="24%" />
  <img src="docs/screenshots/phone-login-errors.png" width="24%" />
  <img src="docs/screenshots/phone-register.png" width="24%" />
  <img src="docs/screenshots/phone-forgot.png" width="24%" />
  <img src="docs/screenshots/phone-not-found.png" width="24%" />
</p>

Full-page captures: [home](docs/screenshots/home-full.png), [movie](docs/screenshots/movie-full.png), [movie on a phone](docs/screenshots/phone-movie-full.png), [admin movie form](docs/screenshots/admin-movie-full.png).

</details>

## Highlights

- **The browser never sees a token.** Access and refresh tokens live only in httpOnly cookies. The browser talks to this app's own `/api/*`; the catch-all route handler [`app/api/[...path]/route.ts`](src/app/api/%5B...path%5D/route.ts) adds the `Authorization` header from the cookie and forwards to the NestJS API. On a 401 it refreshes the pair once and retries, and it drops any `Set-Cookie` from upstream — only the `/api/auth/*` handlers write cookies.
- **Admin pages are guarded before they render.** [`proxy.ts`](src/proxy.ts) sends a visitor without a session to `/login?next=…`, and for `/admin` it checks the access token's HMAC signature and `role` with Web Crypto, so a non-admin is redirected without a request reaching the API.
- **Seats you can't lose by accident.** The seat map refetches every 5 seconds. Continuing creates the order and holds the seats for 15 minutes; if someone took a seat a moment earlier, the API answers 409 and that seat flashes on the map instead of a generic error. A second unpaid order is never created: an existing one opens a modal with its countdown, "Continue paying" and "Cancel it and choose new seats".
- **A result page that can't lie.** [`ResultContainer`](src/base/site/Result/ResultContainer.tsx) picks "Enjoy." or "Time ran out." from the order's own status, polls while the payment webhook is still on its way, and sends a pending order back to checkout and a cancelled one to the list — an old link always shows the truth.
- **One app, two visual systems.** The site is dark and cinematic (`styles/tokens.css`, Space Grotesk + Inter), the admin is a calm CRM (`styles/admin-tokens.css`) with a light/dark switch kept in `localStorage`. Each set of tokens is scoped by `data-theme`, so they never leak into each other.
- **Phone layouts, not a squeezed desktop.** Below 768px the home page becomes a list with a day picker, checkout turns into a compact summary with the pay button pinned to the bottom, and the seat map scales with CSS `zoom` so it fits the screen and stays tappable.
- **Loading and errors don't move the layout.** Skeletons have the real block's size, form errors sit next to the field label instead of pushing the form down, and a button shows its spinner only if the request takes longer than a second — done in CSS with `animation-delay`, no timers.
- **Keyboard and screen readers.** Every seat is a button with a label like "Row E, seat 10, standard, $13"; search opens on click, typing or Enter but not on Tab focus alone (WCAG 3.2.1) and is driven with ↑ ↓ Enter Esc; animations are toned down under `prefers-reduced-motion`.
- **Tickets you can print.** Each ticket has a QR code with its ticket ID (`qrcode.react`), and "Download PDF" is the browser's print dialog with a print stylesheet that leaves only the ticket.

## Stack

- **Framework:** Next.js 16 (App Router, route handlers as a backend-for-frontend), React 19, TypeScript 6
- **Data:** TanStack Query 5 for server state, Zustand 5 for auth and admin UI state
- **Forms:** react-hook-form + Zod 4
- **Styling:** CSS Modules over design tokens — no UI or CSS framework
- **Other:** dayjs (Europe/Kyiv time), qrcode.react
- **Tooling:** oxlint, Prettier, Husky + lint-staged, `tsc --noEmit`
- **Hosting:** Vercel

## Project structure

```
src/
├── app/
│   ├── (site)/           # public site: home, movie, seats, checkout, result, tickets, settings
│   ├── (auth)/           # login, register, forgot, reset
│   ├── (admin)/admin/    # CRM: dashboard, movies, showtimes, halls, orders, check-in
│   └── api/              # [...path] proxy to the API, auth/* handlers that set the cookies
├── base/                 # page-level features: site/*, admin/*
├── components/           # shared UI (admin/ for admin-only pieces)
├── layout/               # SiteLayout, AuthLayout, AdminLayout, StatusLayout
├── api/                  # fetch wrappers, one module per resource
├── hooks/                # TanStack Query hooks, useCountdown, useMediaQuery, useDebounced
├── store/                # Zustand stores
├── helpers/              # cookies, token refresh, sign-in
├── utils/                # money, dates, hall layout, TMDB image URLs
├── styles/               # site and admin tokens, globals
├── types/
└── proxy.ts              # route guard (Next.js middleware)
```

## Prerequisites & running locally

- Node.js 22+
- The [backend](https://github.com/metwoOSha/TicketEmber_BE) running locally or reachable

```bash
npm install
cp .env.example .env.local
# point API_URL at the backend, e.g. http://localhost:3001
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Environment variables** (`.env.local`):

| Variable | Description |
|---|---|
| `API_URL` | Backend origin, server-side only. The app refuses to start without it |
| `JWT_ACCESS_SECRET` | The backend's access-token secret. Lets `proxy.ts` check the admin role; without it `/admin` redirects everyone to the home page |

## Lint & checks

```bash
npm run lint        # oxlint
npm run typecheck   # tsc --noEmit
npm run format      # prettier
npm run build       # production build
```

Husky runs lint-staged on every commit. Business rules are covered by the backend's unit and e2e tests.

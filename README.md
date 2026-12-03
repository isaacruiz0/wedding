# Isaac & Kaitlyn — Wedding Site

Vite + React + TypeScript, Framer Motion (page/scroll animations), Lenis (smooth scrolling), React Router.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Editing content

All copy (date, venue, RSVP deadline, story chapters, day-of schedule, optional story photo) lives in
`src/data/content.ts`. Colors and fonts are CSS variables at the top of `src/styles/global.css`.

## Backend contract (MongoDB, not built yet)

The form POSTs JSON to `/api/rsvp` (`src/lib/api.ts`). In dev, Vite proxies `/api` to `http://localhost:5000`.
Until the API exists, `VITE_USE_MOCK_API=true` in `.env.development` simulates a successful submit.
Set it to `false` once the server is running. For a separately hosted API, set `VITE_API_URL`.

`rsvps` collection document (`src/types/rsvp.ts`):

| field                 | type    | notes                                  |
| --------------------- | ------- | -------------------------------------- |
| `fullName`            | string  | required                               |
| `email`               | string  | required, lower-cased                  |
| `attending`           | boolean | required                               |
| `guestCount`          | number  | 1–4 if attending, `0` if declining     |
| `guestNames`          | string? | only when `guestCount > 1`             |
| `dietaryRestrictions` | string? |                                        |
| `songRequest`         | string? | only when attending                    |
| `message`             | string? |                                        |
| `createdAt`           | Date    | set by the server                      |

Expected response: `201` with the inserted document. On error, return `{ "message": "..." }`, which the form shows to the guest.

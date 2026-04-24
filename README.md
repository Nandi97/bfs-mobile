# Mobile

This Expo app is the mobile client for the BFS platform.

## Architecture

- `web` is the source of truth for Prisma, migrations, and the Better Auth server.
- `mobile` does not own a database schema or auth API routes.
- Mobile authentication is handled through the Expo Better Auth client in `lib/auth-client.ts`.

## Environment

Copy `.env.example` to `.env` and set:

```bash
EXPO_PUBLIC_AUTH_URL=http://localhost:3000
```

Use your machine IP instead of `localhost` when testing on a physical device.

## Run

```bash
pnpm install
pnpm start
```

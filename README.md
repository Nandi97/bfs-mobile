<div align="center">

<img src="https://raw.githubusercontent.com/expo/expo/main/.github/resources/banner.png" width="400" alt="Expo" />

# BFS Mobile

**Expo 54 · React Native · TypeScript · Better Auth**

![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white&style=flat-square)
![React Native](https://img.shields.io/badge/React_Native-0.76-61DAFB?logo=react&logoColor=black&style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white&style=flat-square)
![iOS](https://img.shields.io/badge/iOS-supported-000000?logo=apple&logoColor=white&style=flat-square)
![Android](https://img.shields.io/badge/Android-supported-3DDC84?logo=android&logoColor=white&style=flat-square)

</div>

---

## Overview

This is the **mobile client** for the BFS platform. It does not own a database or auth server — all data comes from the `web/` Next.js app via REST API.

- Authentication via `@better-auth/expo`, tokens stored in `expo-secure-store`
- File-based routing with Expo Router v6
- Inventory management: locations, stock levels, purchase orders
- No NativeWind — styling via `StyleSheet.create()` + `useThemeColors()` hook

---

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Copy environment file and set the web server URL
cp .env.example .env
# Set EXPO_PUBLIC_AUTH_URL=http://localhost:3000
# Use your machine IP (not localhost) when testing on a physical device

# 3. Start the Expo dev server
pnpm start
```

Then press `i` for iOS simulator, `a` for Android emulator, or scan the QR code with Expo Go.

---

## Commands

| Command | Description |
|---|---|
| `pnpm start` | Start the Expo dev server |
| `pnpm ios` | Run on iOS simulator |
| `pnpm android` | Run on Android emulator |
| `pnpm web` | Run Expo web target |
| `pnpm lint` | Run ESLint |

---

## Project Structure

```
mobile/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx         # Bottom tab navigator
│   │   ├── index.tsx           # Home tab
│   │   ├── settings.tsx        # Settings tab
│   │   └── inventory/          # Inventory tab
│   │       ├── _layout.tsx     # Stack navigator for all inventory screens
│   │       ├── index.tsx       # Location list
│   │       └── [locationId]/
│   │           ├── index.tsx   # Location dashboard
│   │           ├── products.tsx
│   │           ├── retail.tsx
│   │           ├── consumable.tsx
│   │           └── orders/
│   │               ├── index.tsx       # Orders list
│   │               └── [orderId].tsx   # Order detail + status advance
├── components/
│   ├── inventory/
│   │   ├── status-steps.tsx    # 5-stage progress bar / full timeline
│   │   ├── order-row.tsx       # Order list item
│   │   ├── stock-row.tsx       # Stock list item with low-stock badge
│   │   └── product-row.tsx     # Product item with type tags + price
│   ├── themed-text.tsx
│   └── themed-view.tsx
├── hooks/
│   ├── use-theme-colors.ts          # Color tokens (light/dark)
│   ├── use-inventory-locations.ts
│   ├── use-inventory-dashboard.ts
│   ├── use-purchase-orders.ts
│   ├── use-order-detail.ts
│   ├── use-inventory-stock.ts
│   └── use-inventory-products.ts
├── lib/
│   └── auth-client.ts          # Better Auth Expo client + base URL
└── constants/
    └── theme.ts                # Color palette
```

---

## Architecture Notes

- **Auth**: `@better-auth/expo` client in `lib/auth-client.ts`. The `authBaseURL` exported from there is the base for all API calls.
- **Routing**: Expo Router v6 file-based. All inventory screens live under a single `Stack` in `inventory/_layout.tsx` — no nested `_layout.tsx` files needed.
- **Data fetching**: All hooks follow the `useState` + `useEffect` + `isMounted` cleanup pattern to prevent setState after unmount.
- **Styling**: No NativeWind. Use `StyleSheet.create()` and `useThemeColors()` for all color values. Border radius ≤ 10px everywhere.

---

## Environment Variables

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_AUTH_URL` | URL of the `web/` Next.js server (e.g. `http://192.168.x.x:3000`) |

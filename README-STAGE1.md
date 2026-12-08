# SLICKO — Stage 1 (theme, app shell, header, bottom navigation)

## Run
    npm install
    npx expo start        # press a / i, or scan the QR with Expo Go
    npm run typecheck

## Optional backend
Create `.env`:
    EXPO_PUBLIC_API_BASE_URL=https://your-api.example.com
Without it, search shows a "not connected yet" state (no fake data).

## Key files
- src/theme/colors.ts      official brand palette + gradient (locked) and UI neutrals
- src/components/common/Logo.tsx   displays src/assets/images/slicko-logo-full.png unmodified
- src/components/header/*  header, glass search, location sheet
- src/components/navigation/FloatingTabBar.tsx  floating pill + raised gradient Cart
- app/(tabs)/*            Home, Explore, Cart, Wishlist, Profile
- src/screens/homeSections.ts  the 18 sections in final order (placeholders until Stages 2-5)

# Zen Zhai · 禪宅

A Next.js house search experience inspired by traditional Chinese ink painting.

## Run

Node.js 20+ is required. Run `npm install`, copy `.env.example` to `.env.local`, add your credentials, and run `npm run dev`. Build with `npm run build`; serve with `npm start`.

## What works

- Animated watercolor homepage, white and midnight themes, responsive layouts, reduced motion.
- Distinct original plum-blossom, bamboo, lotus, and mountain artwork across the four tabs.
- Four clearly labeled sample homes and live RealtyAPI Zillow searches.
- Filtering by price, beds, baths, type, square footage, year, amenities, and individual feng shui observations.
- Property photo galleries, floor plans when supplied, original Zillow links, persistent local favorites.
- Firebase Google authentication and authenticated Turso favorites endpoints once configured.
- English, Mandarin, and Cantonese navigation and landing copy. Property descriptions and detailed educational text are currently English.

## RealtyAPI

`REALTY_API_KEY` is server-only. `/api/properties?q=Pasadena&live=true` requests `https://zillow.realtyapi.io/search/byaddress` with the `x-realtyapi-key` header and `listingStatus=For_Sale`. Responses are cached for five minutes and limited to 48 properties in this initial UI. Search without `live=true` uses the four demo homes. Live search currently uses the Zillow US provider; worldwide provider routing is future work. Feature filters only match fields available in the normalized data; the Zillow search response does not reliably include amenities, so these are not guessed.

All live feng shui observations begin as unknown. Users can review images and floor plans and record their observations in the property detail. These personal observations persist on the device. Scores use equal weight across known criteria; coverage is displayed separately. This is an interpretive cultural framework, not a scientific prediction or automated image-analysis system. Demo assessments and photos are illustrative.

## Firebase and Turso

Create a Firebase project, enable Google under Authentication > Sign-in methods, register a web app, and populate the `NEXT_PUBLIC_FIREBASE_*` variables. Add localhost, your preview hostname, and your Vercel hostname to Firebase authorized domains. Set `FIREBASE_SERVICE_ACCOUNT_JSON` to the JSON of a Firebase Admin service account. Keep it server-only.

Create a Turso database and token and populate `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`. The favorites endpoint creates its table on first use. Firebase ID tokens are verified server-side; SQL is parameterized and scoped by the authenticated user ID. Local favorites remain available when these services are absent.

## Vercel

Import this folder as a Next.js project and set the variables from `.env.example` in Vercel settings. Redeploy after changing Firebase public variables, which are compiled into the client. `.env.local` is git-ignored. The included key is stored only there. Deploying and provisioning third-party accounts are not performed by this project.

## Original website font

Zen Zhai Brush is an original Latin display and text font inspired by Chinese
calligraphy: broad downstrokes, lighter cross strokes, tapered terminals, and
a gentle brush angle. The 52 upper/lowercase letterforms are drawn in
`scripts/create-brush-font.mjs`; regenerate the bundled OpenType font with
`node scripts/create-brush-font.mjs`. Numbers, punctuation, and characters
outside the Latin alphabet use the existing fallback fonts. The small logo
subtitle and painting footer retain a plain font for legibility.
The font license is in `public/fonts/zen-zhai-brush-LICENSE.txt`.

## Verification

After `npm run build`, run `node scripts/review-home.mjs` for an isolated local
preview check. It verifies the homepage changes, responsive widths, font loading,
themes, navigation, favorites, and property dialog, and saves screenshots in `scratch/`.

`npm test` checks missing-evidence scoring and the RealtyAPI adapter. `node scripts/check.mjs` exercises desktop/mobile navigation, favorites, galleries, filters, and theme behavior against a running app using `/usr/bin/chromium`. Browser screenshots go to `scratch/`.

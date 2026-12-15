# IRES website

Next.js App Router application written in TypeScript and React. The existing design, photography, desktop text alignment and backend API contracts are preserved.

## Development

Requires Node.js 22 or later.

```powershell

npm ci

npm run dev

```

Open http://127.0.0.1:3000. Navigation uses clean routes such as `/contact/` and `/about/`. Old `.html` development URLs redirect to the clean routes.

## Source

- `src/app/`: native TSX pages, root layout and global design system.

- `src/components/`: shared header, footer, calls to action, React form and motion lifecycle.

- `src/lib/enquiry.ts`: typed enquiry payload, validation and API response handling.

- `src/lib/navigation.ts`: campaign attribution and legacy bookmark destinations.

- `src/lib/page-data.json`: preserved SEO metadata and structured data.

- `public/`: images, brand assets, sitemap, robots and security files.

- `tests/`: API contract and navigation tests using mocked network responses.

Page content is maintained directly in TSX. The Python HTML generator and standalone browser scripts have been removed.

## Verify and build

```powershell

npm run typecheck

npm test

npm run build

npm run check:export

```

The production build creates `out/`. To inspect the exact deployment locally:

```powershell

python -m http.server 4317 --bind 127.0.0.1 --directory out

```

Next.js exports directory index pages such as `out/contact/index.html`, served at `/contact/` by the existing S3 website index configuration. Links, canonical URLs, structured data and the sitemap use clean URLs. The automatic postbuild step adds compatibility redirects from old `.html` URLs and preserves campaign queries and fragments in JavaScript-enabled browsers. The app uses React components and bundled TypeScript; generated HTML is build output only. No Node.js server is needed on AWS.

## Backend contracts

Enquiries still use JSON POST to `https://2s128tbbya.execute-api.eu-west-1.amazonaws.com/enquiries`. The payload fields, consent version `2026-11-v1`, honeypot and UTM data remain intact. The React form preserves validation, success focus, server field errors, rate limiting and WhatsApp fallback. Tests never send a real enquiry.

Email confirmation still uses POST to `https://api-crm.iresglobal.com/api/auth/confirm` with credentials included. Public signup remains closed, and the account route redirects home. Infrastructure and backend code remain in `infra/` and `api/` and are not changed by this migration.

## Deployment

The GitHub Actions workflow installs locked dependencies, checks TypeScript and contracts, builds Next.js and legacy redirect pages, validates the export, and uploads only `out/` to the existing S3 bucket. Fingerprinted Next.js assets receive immutable caching; pages and crawling files revalidate. Existing hashed chunks are retained for visitors with open pages.

The chrome redesign uses self-hosted Archivo, Inter and JetBrains Mono fonts, with their font licences in `src/app/fonts/`. The desktop homepage is a compact choice screen with a persistent service ticker and links to `/residential/`, `/commercial/` and `/developments/`. Short screens, mobile devices and browser zoom can scroll naturally. Motion uses CSS for the brand seal and ticker and a shared reveal observer for inner pages; reduced-motion settings are respected. GSAP and Lenis have been removed.

The three building-type images are real reference photographs, not completed IRES projects: teachers housing and a primary school designed by Francis Kere in Gando, Burkina Faso, and housing courts in Vauban, Freiburg. Visible credits link to each source and Creative Commons licence. Cropped, resized WebP versions live in `public/assets/img/photography/`; the Gando derivatives retain CC BY-SA 3.0 and the Vauban derivatives use CC BY 2.0. The atmospheric homepage and enquiry-section photographs are illustrative material references.

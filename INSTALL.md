# Installation

```bash
# 1. Create the app (or just use the files in this project directly)
npx create-next-app@latest data-analyst-portfolio --typescript --tailwind --app --src-dir=false --import-alias "@/*"
cd data-analyst-portfolio

# 2. Core animation & 3D stack (React 19 compatible)
npm install framer-motion gsap three @react-three/fiber@^9 @react-three/drei@^10

# 3. Smooth scroll
npm install lenis

# 4. Icons
npm install lucide-react

# 5. Forms + email
npm install react-hook-form @emailjs/browser

# 6. Charts (skills radar)
npm install recharts

# 7. Utilities
npm install clsx tailwind-merge

# 8. Dev types
npm install -D @types/three
```

Or simply run `npm install` in this project folder — `package.json` already lists every
dependency at compatible versions.

Then copy the files from this project into the matching paths (`app/`, `components/`, `hooks/`, `lib/`, `styles/`) if starting from a fresh `create-next-app`.

## Environment variables (`.env.local`)

Copy `.env.local.example` to `.env.local` and fill in your EmailJS credentials:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these from https://www.emailjs.com/ after creating a service + template.

## Run

```bash
npm run dev
```

Open http://localhost:3000

## Before deploying

1. Add your real resume PDF at `public/resume/resume.pdf`
2. Update all placeholder text in `lib/constants.ts` and `lib/data.ts` (name, email, phone, social links, projects, experience, certifications)
3. Replace the Google Maps embed URL in `lib/constants.ts` with your own location
4. Set up your EmailJS account and add the credentials above
5. Update `siteUrl` in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` to your real domain
6. Add an Open Graph image at `public/images/og-cover.jpg`

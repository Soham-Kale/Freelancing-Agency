# Freelancing Agency website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit your details: `lib/site-config.ts`
- `whatsappNumber`: country code + number, digits only (e.g. 919876543210)
- `socials`: real profile URLs (an empty string hides that icon)
- `showTestimonials`: set to `true` once real reviews are in `lib/data/testimonials.ts`
- `budgets`: the budget options in the contact form

## Content
- Services: `lib/data/services.ts`
- Projects: `lib/data/projects.ts` (all entries are marked `placeholder: true`)
- Testimonials: `lib/data/testimonials.ts` (placeholders show only in `npm run dev`)
- Process steps: `lib/data/process.ts`

## Contact form email
Copy `.env.example` to `.env.local` and add a Resend API key (resend.com).
Without a key, the form opens the visitor's email app with the message filled in.
Resend's test sender only delivers to your own Resend account email, so verify freelancingagency.in in Resend before launch.

## Logo files
`public/logo/`: mark and full lockup for dark and light backgrounds, plus the app icon. The favicon is `app/icon.svg`.

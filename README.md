# Rudra Astrology

Next.js (App Router, TypeScript) website.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # run the production build
npm run typecheck
```

## Structure

- `app/` - one folder per page, plus `api/contact` for the contact form
- `components/layout/` - header, footer, page header, preloader
- `components/sections/` - page sections (`home/` is the home page, `shared/` is used by several pages)
- `components/ui/` - sliders, lightbox, forms, cursor, animations
- `lib/site.ts` - phone, email, address and menu links
- `styles/custom.css` - main site styles
- `public/images/` - images
- `legacy/` - the original HTML pages and jQuery scripts, for reference only

## To do

`app/api/contact/route.ts` does not deliver messages yet. Connect an email service there.

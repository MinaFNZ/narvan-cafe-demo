# Narvan Café & Roastery

[فارسی](./README.md)

A Persian (RTL) website for a fictional specialty café and roastery, built as a frontend portfolio project. All brand details, addresses, phone numbers (`۰۲۱-۰۰۰۰۰۰۰۰`), and social handles are placeholders.

## What's in it

The site includes a searchable and filterable Persian menu that collapses to four items by default with a "see more" toggle so it stays manageable on mobile. Visitors can add drinks and pastries to a pickup order drawer (with automatic packaging fee calculation), book a table through a reservation modal, switch between roasting/brewing tabs, view a keyboard-accessible photo lightbox, and copy the demo address.

Numbers and prices are formatted in Persian digits and Toman, and forms normalize Persian, Arabic, and Latin digits. Everything runs client-side with no backend or payment integration.

## Running locally

Built with React 19, TypeScript, Vite, and Tailwind CSS v4. Requires Node.js 20+.

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:3000`.

Other useful commands:

- `npm run build` — build for production into `dist/`
- `npm run lint` — type-check with `tsc --noEmit`
- `npx tsx --test src/utils/cafeLogic.test.ts` — run unit tests for filtering, totals, and validation

# Rassies Rugby

Website for Rassies Rugby: rugby tours to South Africa, run from Cape Town.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3009

## Placeholders to replace before going live

- `src/lib/site.ts`: the domain (`SITE_URL`) and the enquiry email (`ENQUIRY_EMAIL`). The enquiry form does not send anywhere yet.
- `src/lib/currency.ts`: GBP and EUR exchange rates, and the group discount percentages (tiers 30+, 50+, 80+ are confirmed).
- `src/data/tours.ts`: prices (copied from Lyft Day Tours for now).
- `src/data/placeholders.ts`: the sample quotes.
- `src/data/clubs.ts`: logos still needed for Tuine Grizzlies and Connect NTK (shown as initials). Monte Grande and San Patricio logos are low resolution.
- `src/components/Logo.tsx` and `src/app/icon.png`: placeholder logo.
- `src/app/transfers/page.tsx`: vehicle sizes table.
- Photos in `public/images/rugby/` are free-to-use stock photos; swap for real tour photos.

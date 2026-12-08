# ChaCha Real Estate

A React + TypeScript + Vite website migrated from the supplied ChaCha Real Estate HTML into the supplied Bolt template foundation.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run typecheck
npm run build
```

## Included features

- Responsive property showcase with six source listings, category filters, keyword search, sorting, saved properties and detail modal.
- Light and dark colour themes with the shark theme switch.
- Faisalabadi 10% discount calculator.
- Company history, leadership, contact details and inquiry form.
- Muzammil Bhatti portrait extracted from the supplied HTML and stored locally in `public/`.
- Inquiry form prepares a WhatsApp message for the published sales hotline. The visitor reviews and sends it themselves.

## Notes

- Property descriptions, names, figures and contact details were carried over from the supplied HTML. They have not been independently verified.
- The contact form opens WhatsApp; it does not write inquiries to a database.
- Property photography other than the supplied leadership portrait uses the image URLs referenced by the source website.
- No `.env` file or service credentials are included. No Supabase connection is required for this version.

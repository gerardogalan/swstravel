# Somewhere With Sarah

Marketing site for Sarah MacDonald’s travel practice. Static pages, no server form.

## Edit the words

All copy, the contact email, the Instagram handle, and the Google Form live in [`src/content/site.ts`](src/content/site.ts).

To show Sarah’s Google Form on the contact page, paste the embed URL into `googleFormEmbedUrl`. Until that field has a `https://docs.google.com/forms/…` address, the page shows an email button and the Instagram link instead.

## Run it

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Pages: `/`, `/about`, `/services`, `/contact`.

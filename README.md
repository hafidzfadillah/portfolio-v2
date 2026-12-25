# hafidz.dev

Portfolio of Hafidz Fadillah. One static page built with Next.js and Tailwind CSS, hosted on Vercel: <https://hafidz.dev>

## Run locally

```sh
pnpm install
pnpm dev
```

Before pushing: `pnpm lint && pnpm build`.

## Edit

- Text, projects and links: `/admin`, or `content/site.json` directly
- CV: upload it in `/admin`, or replace `public/cv/cv-hafidz-fadillah.pdf` (same filename)
- Colors and other design tokens: `app/globals.css`
- Share image and icons: `app/opengraph-image.jpg`, `app/icon.png`, `app/apple-icon.png`

## Environment variables (optional)

- `NEXT_PUBLIC_SITE_URL`: canonical URL, defaults to `https://hafidz.dev`
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 ID; analytics stays off when unset

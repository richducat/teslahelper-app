TeslaHelper App (app.teslahelper.app)

This is the web app backend+frontend that powers Tesla OAuth (Authorization Code + PKCE) and Fleet API access.

## Local dev

1) Copy `.env.local.example` → `.env.local`
2) Fill in `APP_SESSION_SECRET` and Tesla env vars (DO NOT COMMIT secrets)
3) Run:

```bash
npm install
npm run dev
```

Visit:
- http://localhost:3000
- http://localhost:3000/auth/start

## Deploy

Deploy to Vercel. Set Environment Variables in Vercel (never in git).

Required:
- `APP_BASE_URL` (e.g. https://app.teslahelper.app)
- `APP_SESSION_SECRET`
- `TESLA_CLIENT_ID`
- `TESLA_CLIENT_SECRET`
- `TESLA_AUDIENCE`, `TESLA_API_BASE`, `TESLA_TOKEN_ENDPOINT` (region-specific)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

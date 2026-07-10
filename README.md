# Taktline AI

Taktline is an interactive construction supply-chain command centre built for Track 2 of the Kaya AI India Hackathon 2026. It predicts material readiness risk, explains the evidence behind each forecast and helps project teams choose and launch recovery plans.

The current prototype includes a real server-side forecasting core: 20,000 evidence-conditioned Monte Carlo scenarios, P10/P50/P90 arrival dates and counterfactual recovery plans ranked by expected project cost.

## Start the prototype

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Recommended demo path

1. Open the curtain-wall package in the risk queue.
2. Select **Inspect 6 evidence signals**.
3. Open **Review recovery plan** and compare the three options.
4. Select the split-delivery plan and launch the recovery workflow.
5. Open **Ask Taktline** and use one of the suggested questions.

## Submission materials

The written proposal, slide deck, research dossier, model card and two-minute video script are in the `submission` folder. Replace the team placeholders before submitting.

## Development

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

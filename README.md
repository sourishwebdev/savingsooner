This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## Sign-up form

Sign-ups go from the form to `app/actions.ts` on the server, then to a private
Google Sheet through the script in `google-apps-script/signups.gs`.

1. Make a new Google Sheet. Keep it private: it will hold students' details.
2. In the Sheet, open **Extensions > Apps Script**, replace the sample code with
   `google-apps-script/signups.gs`, and save.
3. Choose the `setup` function, click **Run**, and allow access. Copy the secret
   from the execution log.
4. Click **Deploy > New deployment > Web app**. Set **Execute as** to **Me** and
   **Who has access** to **Anyone**, then deploy and copy the web app URL.
   "Anyone" only lets the site reach the script. The Sheet stays private, and
   requests without the secret are refused.
5. Set these in Vercel (**Settings > Environment Variables**), then redeploy. For
   local work, put them in `.env.local`, which Git ignores.

| Name | Value |
| --- | --- |
| `SIGNUP_SHEET_URL` | The web app URL, ending in `/exec` |
| `SIGNUP_SHEET_SECRET` | The secret from step 3 |

Without both values the form shows visitors an error. After editing the script,
use **Deploy > Manage deployments > Edit > New version** to keep the same URL.

### Thank-you email

After a sign-up is saved, `lib/thank-you-email.ts` sends a short thank-you from
`hello@savingsooner.org` through [Resend](https://resend.com). The domain must be
verified in Resend first.

Set `RESEND_API_KEY` in Vercel (**Production** only, so previews don't email
people), using a key with **Sending access** only. Without it, sign-ups still
work and no email is sent.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

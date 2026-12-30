# X TAP by Amolex

Website for X TAP NFC business cards: **https://xtap.amolexdigitaltech.com**

Next.js (App Router) on Cloudflare Workers via OpenNext, same setup as amolex-website.

## Pages

| Address | What it is |
|---|---|
| `/` | Sales page (design B): how it works, price, questions, order form |
| `/demo` | The page a tap opens, using Amolex's own details |
| `/p/<slug>` | A customer's profile page (one per card) |
| `/p/<slug>/contact.vcf` | "Save Contact" file for that profile |
| `/privacy` | Privacy page (draft, please review) |
| `/api/order` | Receives the order form |

## Where to change things

| What | File |
|---|---|
| Contact details, WhatsApp link, social links | `lib/site.ts` |
| Customer profiles (add, edit, turn off a lost card) | `lib/profiles.ts` (photos and logos in `public/profiles/`) |
| Sales page text | `app/(site)/page.tsx` (top) and `components/nfc/NfcSections.tsx` (the rest) |
| Privacy text | `app/(site)/privacy/page.tsx` |

**Adding a customer:** copy an entry in `lib/profiles.ts`, give it a new `slug` (this becomes the card's link, e.g. `/p/abebe-kebede`), fill in the details, commit and push. Program the card with `https://xtap.amolexdigitaltech.com/p/<slug>`.

**Lost card:** set `active: false` for that profile. The page stops showing the details.

## Orders

The order form sends each order by email (Resend) and/or Telegram, like the main site. Set these as Cloudflare secrets:

```
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put TELEGRAM_BOT_TOKEN   # optional
npx wrangler secret put TELEGRAM_CHAT_ID     # optional
```

Optional: `LEAD_EMAIL_TO` (default contact@amolexdigitaltech.com) and `LEAD_EMAIL_FROM` (after the domain is verified in Resend).

## Run and deploy

```
npm install
npm run dev        # http://localhost:3000
npm run preview    # test on the Cloudflare runtime
npm run deploy     # build and deploy to Cloudflare
```

If Cloudflare builds from GitHub, use build command `npx opennextjs-cloudflare build` and deploy command `npx opennextjs-cloudflare deploy`.

**Domain:** in Cloudflare, open Workers & Pages → xtap-website → Domains → Add Domain, and add the subdomain `xtap` on `amolexdigitaltech.com`.

## To do

- Instagram, TikTok and Telegram links once confirmed (`lib/site.ts`)
- Review the privacy page
- Add the first customer profiles

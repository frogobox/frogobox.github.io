# PT Frogobox Media Indonesia — Official Website (`frogoboxmedia.com`)

Official company profile, portfolio showcase, privacy policy, `app-ads.txt`, and partnership proposal website for **PT Frogobox Media Indonesia** (Brand: **Frogobox / Frogobox ID**, Social Media: **Frogobox Media**).

## Identitas Resmi
- **Nama Perusahaan:** PT Frogobox Media Indonesia
- **Nama Brand:** Frogobox / Frogobox ID
- **Nama Media Sosial:** Frogobox Media
- **Website:** https://frogoboxmedia.com
- **Email Utama:** frogoboxmedia@gmail.com
- **Email Founder:** faisalamircs@gmail.com *(Muhammad Faisal Amir)*

## Tech Stack
- **Framework:** Next.js 16 + React 19 + TypeScript
- **Styling & Icons:** Tailwind CSS v4 + Lucide React
- **PWA:** Serwist (`@serwist/turbopack`)
- **Localization:** Bilingual Indonesian (`src/data/site-id.json`) & English (`src/data/site-en.json`)

## Key Routes
- `/` — Company Profile, Services, Portfolio, Testimonials, Contact
- `/business-plan` — Play Store & AdMob Partnership Proposal (9-slide deck + interactive simulator)
- `/privacy-policy` — Official Privacy Policy
- `/admin` — Content Management Panel

## Development
```bash
npm install
npm run dev
npm run build
```

## Contact form email
The contact form and newsletter send email to `frogoboxmedia@gmail.com` through [Resend](https://resend.com). They need one server environment variable:

- `RESEND_API_KEY`: an API key from a Resend account registered with `frogoboxmedia@gmail.com`. Resend's shared sender only delivers to the account's own address.

Set it in Vercel under Environment Variables and redeploy. For local testing put it in `.env.local`. Without it, visitors see an error with a direct email link.

## License
Licensed under the Apache License 2.0. See [LICENSE](LICENSE) for details.

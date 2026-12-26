# Azan Specialized Dental Care and Maxillo-facial surgery center — Demo Concept Website

Dental clinic demo for **Azan Specialized Dental Care and Maxillo-facial
surgery center, Dhaka Uddan, Mohammadpur, Dhaka** (2nd Google Sheet client 2,
NEW-2026-002). Built 26 Dec 2026 from collected Sheet + Google listing +
Facebook data, in the approved blue design. Clinic not contacted.
No GitHub push.

## Run locally

```bash
cd client
npm install
npm run dev
```

## Production build

```bash
npm run build   # output: dist/
npm run preview
```

## Deploy on Vercel

- **Root Directory:** `client`
- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- `vercel.json` is included (cache + security headers). HashRouter is used,
  so no rewrites are needed.

## Structure

```
client/
  public/images/        optimized WebP images: real-*.webp = real clinic photos
                       (Google Maps/Facebook, source-captioned); rest = labelled demo
  src/
    components/common/  logo, buttons, headings, hours pill, icons, reveal
    components/cards/   service, doctor, review, blog, why-choose cards
    components/forms/   WhatsApp appointment form
    components/layout/  navbar, footer
    sections/           hero + homepage sections
    pages/              Home + inner pages (code-split)
    routes/             AppRoutes (HashRouter)
    layouts/            MainLayout (floating WhatsApp, mobile bottom bar)
    hooks/              useOpeningStatus, useReveal
    utils/              whatsapp, booking preselect, safe draft, hours, validation
    constants/          nav links, time slots, service icons
    data/data.json      SINGLE SOURCE OF TRUTH for all client data
    data/blog-data.json demo blog articles
```

Homepage order: Hero, About, Services, Doctors, Appointment, Why Choose Us,
Smile Results, Gallery, Reviews, Social Media, Blog, FAQ, Map, Footer.
Pages: Home, About, Services + detail, Doctors + single, Gallery, Reviews,
Results, Blog + article, Appointment, FAQ, Contact, NotFound. No Prices page.

## Demo items (labelled Demo in the UI)

- Real clinic photos (26 Dec 2026, Google Maps + Facebook) are used in the
  hero (treatment room), logo/favicon, About, Doctors (Dr. Tabassum Islam
  Toma), Why Choose, gallery (real first), Social and Contact/Map, each with
  a source caption. Facebook cover download failed (403) - not used/hotlinked.
  Remaining images (smile result, blog, some service/why/gallery) are demo
  images and stay labelled "Demo image". Sources: ../images/real/README.md.
- 3 demo patient stories, labelled "Demo review", separate from the real
  community recommendations. No Google rating exists - none is shown.
- 9 demo blog articles from clinic Facebook post topics + general care.
- Service description/aftercare text is general demo content.
- Full treatment list completed to 21 names for design (clinic posts claim
  20+ services); the last items must be confirmed with the clinic.
- No prices anywhere - "Price on consultation" on every service.

## Confirm before sending / launch

- **WhatsApp:** booking form opens wa.me/8801685473530 as a DEMO route.
  01685-473530 is verified as the clinic phone, but WhatsApp on it is NOT
  verified. A second number seen in one clinic graphic is not shown anywhere.
  Confirm the WhatsApp number with the clinic before sending.
- **Hours:** every day 9:00 AM - 10:00 PM from the Google listing, Friday
  included - confirm Friday opening, breaks and doctor chamber time.
- **Doctor:** BDS (DU), Chief Consultant per clinic posts; ownership/founder
  status, BMDC registration, experience and full team to confirm.
- **Address:** House 102 / Dhaka-1207 from Monir; listing address is
  incomplete. Map pin 23.7657875, 90.3432424 from the listing - open the
  directions link and check the marker before outreach.
- **Prices:** not found - confirm with clinic before showing any price.
- **Email / Instagram / YouTube / TikTok:** not found - none shown.
- Booking draft saves only name/phone/service on-device for 7 days.

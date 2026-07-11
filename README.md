# Fietsverhuur Heerde

Elektrische fietsen en gewone fietsen huren in Heerde, Wapenveld en Veessen. Statische
site gebouwd met **Astro 5 + Tailwind CSS v4**, gehost op **Cloudflare Pages**.

## Ontwikkelen

```bash
npm install
npm run dev      # lokale dev-server
npm run build    # productie-build -> dist/
npm run preview  # bekijk de productie-build
```

Node 22+ aanbevolen.

## Projectstructuur

```
src/
  data/            content (fietsen, pagina's, SEO, site-config)
  components/       Header, Footer, BikeCard, BookingForm, etc.
  layouts/          BaseLayout (SEO/JSON-LD), LegalLayout
  pages/            index, [bike], over-ons, contact, bedankt, 404, sitemap, juridisch
  lib/              afbeeldingslader, euro-opmaak + JSON-LD schema-helpers
  styles/global.css design tokens + zelf-gehoste Inter
public/             favicon, robots.txt, fonts, og-afbeeldingen
```

## Formulieren

Zowel het reserveringsformulier als het contactformulier versturen via **Web3Forms**.
De access key staat in `src/data/site.json` (`web3forms_key`) en kan tijdens de build
worden overschreven met de omgevingsvariabele `PUBLIC_WEB3FORMS_KEY`. Inzendingen komen
binnen op het e-mailadres dat aan die key is gekoppeld in het Web3Forms-dashboard.

## Juridische pagina's

`privacybeleid`, `cookiebeleid` en `algemene-voorwaarden` bevatten een eerste opzet
in het Nederlands. Controleer de tekst en pas waar nodig aan op je eigen situatie.

## Deployen

Gehost op **Cloudflare Pages**, gekoppeld aan deze GitHub-repo. Elke push naar de
standaardbranch start automatisch een build:

- Build command: `npm run build`
- Output directory: `dist`
- Node-versie: vastgezet via `.nvmrc` (22)

Caching- en beveiligingsheaders staan in `public/_headers`.

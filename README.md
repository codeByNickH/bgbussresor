# BG Bussresor

Webbplats för BG Bussresor – skräddarsydda bussresor för skolor, idrottslag,
föreningar och företag.

Byggd med [Astro](https://astro.build) 7, React 19 (endast bokningsformuläret)
och Tailwind CSS 4. Alla sidor är statiskt HTML. Innehållssidorna laddar bara
några kilobyte JavaScript för snabba sidbyten och mobilmenyn; React laddas
enbart på `/kontakt`, och först när formuläret syns i vyn.

## Kom igång

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # bygger till dist/
npm run preview  # förhandsgranska bygget
```

## Var du ändrar saker

| Vad | Fil |
| --- | --- |
| Företagsuppgifter (namn, telefon, e-post, adress, statistik) | `src/data/site.ts` |
| Resetyper och deras texter | `src/data/trips.ts` |
| Kundcitat | `src/data/testimonials.ts` |
| Sidinnehåll | `src/pages/*.astro` |
| Färger och typsnitt | `src/styles/global.css` (`@theme`) |
| Logotyp och ikon | `src/assets/logo.svg`, `src/assets/logo-light.svg`, `public/favicon.svg`, `src/components/Icon.astro` |

Alla värden i `src/data/site.ts` som är markerade med `PLACEHOLDER` ska bytas
mot riktiga uppgifter innan publicering.

## Bilder

Hero-bilden på startsidan ligger i `src/assets/hero-bussar.webp` och används via
Astrons bildkomponent, som sköter optimering, storlekar och moderna format
automatiskt. Byt ut filen mot en ny bild i samma mapp för att uppdatera hero,
eller ändra storlekarna i `src/components/Hero.astro`:

```astro
<Image
  src={heroImage}
  alt=""
  widths={[640, 960, 1280, 1536]}
  sizes="100vw"
  format="avif"
  loading="eager"
  fetchpriority="high"
/>
```

`public/og-image.png` används för delning i sociala medier och kan ersättas med
en riktig bild i samma storlek (1200 × 630 px). Källfilen ligger i
`src/assets/og-image.svg`.

Bilden `src/assets/hero-resor.webp` finns kvar för framtida bruk.

Logotypen i sidhuvudet och sidfoten är vektorgrafik i `src/assets/logo.svg`
(mörk) och `src/assets/logo-light.svg` (ljus, för den mörka sidfoten). Byt ut
båda filerna när logotypen uppdateras – de har samma proportioner (cirka 2,6:1).

## Bokningsformuläret

Formuläret (`src/components/react/BookingForm.tsx`) skickar ingenting självt.
Det validerar uppgifterna och öppnar ett färdigt mejl i användarens
e-postprogram (`mailto:`). Det finns också en knapp för att kopiera texten, för
besökare som bara har webbmejl.

Vill ni i stället ta emot förfrågningar via en tjänst (Formspree, Web3Forms,
Netlify Forms eller egen backend) byter ni ut anropet i `handleSubmit` mot en
`fetch` – resten av formuläret kan vara kvar som det är.

## Publicering

Sajten är helt statisk. Kör `npm run build` och publicera `dist/` på valfri
statisk host, till exempel Netlify, Cloudflare Pages eller Vercel.

Kom ihåg att uppdatera `site` i `astro.config.mjs` och `site.url` i
`src/data/site.ts` när den riktiga domänen är klar – det styr canonical-länkar,
sitemap och delningsbilder.

## Tillgänglighet och prestanda

- Semantisk HTML, skip-länk och synliga fokusmarkeringar
- Formulärfält med etiketter, `aria-invalid` och felmeddelanden kopplade via
  `aria-describedby`
- Herotexten är skarp direkt och tonas ut när den når skärmens överkant (CSS
  scroll-driven animation utan JavaScript). Med `prefers-reduced-motion` stängs
  effekten av helt
- Inget ramverk-JavaScript på innehållssidor; React laddas bara för formuläret
  på `/kontakt`

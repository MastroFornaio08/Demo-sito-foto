# Giuseppe Di Tommaso — Hub personale

Sito personale che raccoglie Giuseppe e le realtà che sta costruendo: **FØRGE**, **fotografia**, **viaggi ed esplorazione** e i progetti futuri.

L'obiettivo è semplice: un posto pulito, elegante e facile da aggiornare, che possa crescere nel tempo — guide, prodotti digitali, programmi, iniziative.

---

## Stack scelto (e perché)

| Esigenza | Scelta | Perché |
| --- | --- | --- |
| Struttura e SEO | **Next.js 16** (App Router, TypeScript) | Pagine statiche velocissime, metadata e sitemap automatici, pronto per crescere |
| Stile | **Tailwind CSS v4** | Design system coerente, zero CSS dispersivo |
| Animazioni | **Motion** (ex Framer Motion) | Reveal morbidi, parallax del collage, anteprima progetti che segue il cursore, transizioni tra pagine. Rispetta `prefers-reduced-motion` |
| Immagini fluide | **next/image** + **sharp** | Formati AVIF/WebP, dimensioni responsive, lazy loading, nessun salto di layout |
| Contenuti | **MDX + frontmatter** | Un progetto = un file. Per aggiungerne uno basta creare un `.mdx`: niente database, niente pannelli complicati |
| Font | **Instrument Serif** + **Inter** via `next/font` | Coppia editoriale, caricata e ottimizzata in automatico |

Nessun database per ora: non serve. I contenuti sono file versionati insieme al codice. Quando arriveranno prodotti, guide a pagamento o aree riservate, si collegherà un DB (vedi *Prossimi passi*).

---

## Avvio locale

```powershell
cd sito-personale
npm.cmd install
npm.cmd run dev
```

Apri [http://localhost:3000](http://localhost:3000).

> Su Windows, se PowerShell blocca `npm.ps1`, usa sempre `npm.cmd` (oppure `npm run dev` da Prompt dei comandi / Git Bash).

Altri comandi:

```powershell
npm.cmd run build   # build di produzione
npm.cmd run start   # avvia la build
npm.cmd run lint    # controllo codice
```

---

## Come aggiornare il sito

### Dati generali (nome, email, social, descrizione)

Modifica `src/content/site.ts`. Da qui cambiano header, footer, contatti e SEO.

> ⚠️ Al primo avvio sostituisci i segnaposto: **email**, **link social**, **dominio**.

### Aggiungere o modificare un progetto

I progetti sono i file dentro `src/content/progetti/`. Per aggiungerne uno:

1. Crea `src/content/progetti/nome-progetto.mdx` (lo slug dell'URL sarà `nome-progetto`).
2. Compila il frontmatter:

```yaml
---
title: "Nome del progetto"
tagline: "Una frase che lo racconta."
category: "Categoria"
year: "2026"
role: "Ruolo"
status: "In corso"
order: 4            # ordine di comparsa nell'elenco
cover: "/images/progetti/nome-cover.jpg"
coverAlt: "Descrizione dell'immagine di copertina"
gallery:
  - src: "/images/progetti/nome-01.jpg"
    alt: "Descrizione immagine"
  - src: "/images/progetti/nome-02.jpg"
    alt: "Descrizione immagine"
    caption: "Didascalia opzionale"
links:
  - label: "Visita il sito"
    href: "https://esempio.it"
---
```

3. Scrivi il corpo in Markdown/MDX: `## titoli`, paragrafi, elenchi, citazioni (`>`), link, e il componente `<Figure src="..." alt="..." caption="..." />`.
4. Salva. Pagina, elenco progetti, footer e sitemap si aggiornano da soli.

Per **rimuovere** un progetto: cancella il file. Per **riordinarlo**: cambia `order`.

### Collage della homepage

Modifica `src/content/collage.ts`: tre colonne, ognuna con le sue immagini (`src`, `alt`, `ratio`). La disposizione è pensata per funzionare su desktop e mobile.

### Foto

Tutte le immagini stanno in `public/images/`:

- `collage/01.jpg … 07.jpg` — collage in home
- `ritratto.jpg` — ritratto nella pagina "Chi sono"
- `progetti/…-cover.jpg` e `…-01.jpg …` — copertine e gallerie dei progetti

Le immagini attuali sono **segnaposto** (foto generiche in bianco e nero). Per sostituirle puoi:

- sovrascrivere gli stessi file mantenendo i nomi, **oppure**
- caricare nuovi file e aggiornare i percorsi in `collage.ts` / nei frontmatter dei progetti.

Consigli: foto in orizzontale/verticale già ritagliate bene, lato più lungo ~2000 px, formato JPG o WebP.

### Testi delle pagine

- Home: `src/app/page.tsx`
- Chi sono (bio, principi, "Ora"): `src/app/chi-sono/page.tsx`
- Progetti (intro e "In arrivo"): `src/app/progetti/page.tsx`
- Contatti: `src/app/contatti/page.tsx`

---

## Pubblicazione e dominio

### Hosting consigliato: Vercel (piano Hobby, gratuito)

1. Carica il progetto su un repository GitHub.
2. Su [vercel.com](https://vercel.com) → *Add New → Project* → importa il repository.
3. Framework rilevato: Next.js. Nessuna configurazione particolare.
4. In *Settings → Environment Variables* aggiungi:
   `NEXT_PUBLIC_SITE_URL = https://iltuodominio.it`
5. Deploy. Ogni `git push` aggiornerà il sito.

### Dominio personalizzato

- Registra il dominio (es. `giuseppeditommaso.it`) su **Cloudflare Registrar** (prezzo di costo, rinnovo trasparente) oppure Namecheap/Porkbun.
- In Vercel → *Settings → Domains* → aggiungi il dominio e segui i record DNS indicati (di solito `A` verso Vercel e `CNAME www`).
- Aggiorna `NEXT_PUBLIC_SITE_URL` e il fallback in `src/content/site.ts` con il dominio definitivo.

### Costi indicativi

| Voce | Costo |
| --- | --- |
| Vercel Hobby | 0 € |
| Dominio `.it` | ~10–15 € / anno |
| Database | 0 € fino a quando non serve (piano free Supabase/Neon) |
| Email transazionali | 0 € fino a 3.000/mese (Resend free) |

In sintesi: si parte con **il solo costo del dominio**.

---

## Prossimi passi (quando serviranno)

- **Modulo di contatto**: Server Action + [Resend](https://resend.com) (piano free) con protezione antispam. Oggi c'è `mailto:` + copia email.
- **Database**: [Supabase](https://supabase.com) (Postgres + Auth + Storage, free tier) oppure Neon + Drizzle ORM. Utile per prodotti digitali, guide, download protetti, newsletter.
- **CMS**: se preferisci modificare i contenuti da un'interfaccia grafica, si può collegare Sanity (free) mantenendo le stesse pagine.
- **Guide e prodotti digitali**: contenuti in MDX + checkout Stripe / Lemon Squeezy e download tramite link firmati.
- **Analytics**: Vercel Analytics (leggero, senza cookie) o Umami.
- **Storico/Note**: una sezione journal per pubblicare aggiornamenti e articoli.

---

## Struttura del progetto

```
src/
  app/
    layout.tsx              # font, header, footer, SEO, JSON-LD
    template.tsx            # transizione tra pagine
    page.tsx                # homepage
    chi-sono/page.tsx
    progetti/page.tsx
    progetti/[slug]/page.tsx
    contatti/page.tsx
    not-found.tsx
    sitemap.ts / robots.ts
    icon.svg
    globals.css             # palette, font, utility
  components/               # header, footer, hero, collage, project-list, reveal, ...
  content/
    site.ts                 # dati generali
    collage.ts              # collage home
    progetti/*.mdx          # un file per progetto
  lib/
    projects.ts             # lettura progetti
public/images/              # foto (segnaposto da sostituire)
```

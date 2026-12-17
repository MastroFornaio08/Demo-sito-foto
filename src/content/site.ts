/**
 * Dati generali del sito.
 * Modifica qui nome, email, social e descrizione: sono usati in tutto il sito.
 */
export const site = {
  name: "Giuseppe Di Tommaso",
  firstName: "Giuseppe",
  lastName: "Di Tommaso",
  location: "Italia",
  // Dominio di produzione: aggiorna anche NEXT_PUBLIC_SITE_URL su Vercel.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://giuseppeditommaso.it",
  // ⚠️ Segnaposto: sostituisci con la tua email reale.
  email: "ciao@giuseppeditommaso.it",
  description:
    "Il punto di raccolta dei progetti di Giuseppe Di Tommaso: FØRGE, fotografia, viaggi ed esplorazione, e tutto quello che verrà.",
  // ⚠️ Segnaposto: sostituisci con i tuoi profili reali.
  socials: [
    {
      label: "Instagram",
      handle: "@giuseppeditommaso",
      href: "https://www.instagram.com/",
    },
    {
      label: "LinkedIn",
      handle: "Giuseppe Di Tommaso",
      href: "https://www.linkedin.com/",
    },
  ],
  nav: [
    { label: "Chi sono", href: "/chi-sono" },
    { label: "Progetti", href: "/progetti" },
    { label: "Contatti", href: "/contatti" },
  ],
} as const;

export const year = new Date().getFullYear();

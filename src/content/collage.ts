/**
 * Collage fotografico della homepage.
 *
 * Tre colonne, ognuna con le sue immagini.
 * - "src": file dentro /public/images/collage (oppure un URL completo)
 * - "alt": descrizione per accessibilità e SEO
 * - "ratio": proporzioni del riquadro, es. "3 / 4", "4 / 5", "1 / 1", "4 / 3"
 *
 * Per cambiare il collage: sostituisci i file in /public/images/collage
 * mantenendo gli stessi nomi, oppure aggiorna i percorsi qui sotto.
 */
export type CollageItem = {
  src: string;
  alt: string;
  ratio: string;
};

export const collage: CollageItem[][] = [
  [
    {
      src: "/images/collage/01.jpg",
      alt: "Fotografia segnaposto — sostituisci con un tuo scatto",
      ratio: "3 / 4",
    },
    {
      src: "/images/collage/04.jpg",
      alt: "Fotografia segnaposto — sostituisci con un tuo scatto",
      ratio: "1 / 1",
    },
  ],
  [
    {
      src: "/images/collage/02.jpg",
      alt: "Fotografia segnaposto — sostituisci con un tuo scatto",
      ratio: "4 / 5",
    },
    {
      src: "/images/collage/05.jpg",
      alt: "Fotografia segnaposto — sostituisci con un tuo scatto",
      ratio: "3 / 4",
    },
    {
      src: "/images/collage/07.jpg",
      alt: "Fotografia segnaposto — sostituisci con un tuo scatto",
      ratio: "1 / 1",
    },
  ],
  [
    {
      src: "/images/collage/03.jpg",
      alt: "Fotografia segnaposto — sostituisci con un tuo scatto",
      ratio: "4 / 3",
    },
    {
      src: "/images/collage/06.jpg",
      alt: "Fotografia segnaposto — sostituisci con un tuo scatto",
      ratio: "3 / 4",
    },
  ],
];

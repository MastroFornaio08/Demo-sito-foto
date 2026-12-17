import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ContactBand } from "@/components/contact-band";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";

export const metadata: Metadata = {
  title: "Chi sono",
  description:
    "Giuseppe Di Tommaso: chi sono, come lavoro e i principi che guidano i miei progetti.",
  alternates: { canonical: "/chi-sono" },
};

const principles = [
  {
    index: "01",
    title: "Chiarezza",
    text: "Dico le cose come stanno: tempi, costi, aspettative. Senza giri di parole.",
  },
  {
    index: "02",
    title: "Ordine",
    text: "Poche cose, ben fatte e al posto giusto. Anche quando il progetto è piccolo.",
  },
  {
    index: "03",
    title: "Trasparenza",
    text: "Mostro il percorso, non solo il risultato. Compresi i dubbi e i cambi di rotta.",
  },
  {
    index: "04",
    title: "Umanità",
    text: "Dietro ogni progetto ci sono persone. Prima di tutto quelle.",
  },
];

const nowList = [
  "Sto dando forma a FØRGE e ai suoi primi progetti pubblici.",
  "Fotografo quando posso, viaggio appena riesco.",
  "Sto preparando le prime guide e i prodotti digitali per questo hub.",
];

export default function ChiSonoPage() {
  return (
    <>
      <PageHeader
        label="Chi sono"
        title={
          <>
            Costruisco con calma, racconto con{" "}
            <em className="text-accent">attenzione.</em>
          </>
        }
        intro="Mi chiamo Giuseppe Di Tommaso. Faccio cose diverse tra loro, ma tutte con lo stesso approccio: capire prima di fare, semplificare dove serve, raccontare bene quello che resta."
      />

      {/* Ritratto + biografia */}
      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <figure>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-deep">
                <Image
                  src="/images/ritratto.jpg"
                  alt="Ritratto di Giuseppe Di Tommaso (foto segnaposto)"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-muted">
                <span>Giuseppe Di Tommaso</span>
                <span>Foto segnaposto — da sostituire</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink-soft">
                <p>
                  Non ho iniziato con un piano preciso. Ho iniziato facendo: un
                  progetto, poi un altro, una foto, un viaggio, una pagina di
                  appunti. Col tempo ho capito che il filo che unisce tutto è la
                  curiosità — la voglia di guardare le cose da vicino e di
                  capire come funzionano.
                </p>
                <p>
                  Oggi porto avanti più realtà.{" "}
                  <strong className="font-semibold text-ink">FØRGE</strong> è il
                  contenitore dove le idee creative prendono forma. La{" "}
                  <strong className="font-semibold text-ink">fotografia</strong>{" "}
                  è il modo in cui fermo quello che vedo. I{" "}
                  <strong className="font-semibold text-ink">viaggi</strong> sono
                  la palestra dove imparo a muovermi nell&apos;incerto. E non è
                  finita: questo spazio è pensato per accogliere quello che
                  verrà.
                </p>
                <p>
                  Questo sito è il mio punto di raccolta. Un posto ordinato dove
                  trovare i progetti, le storie e i contatti. Se qualcosa ti
                  incuriosisce, scrivimi.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <blockquote className="mt-10 border-l-2 border-accent pl-6 font-display text-2xl leading-snug tracking-tight sm:text-3xl">
                Preferisco poche cose fatte bene a molte cose fatte in fretta.
              </blockquote>
            </Reveal>

            <Reveal delay={0.16}>
              <Link
                href="/progetti"
                className="link-line mt-10 inline-flex items-center gap-2 text-sm font-medium"
              >
                Scopri i progetti
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principi */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="container-x py-24 sm:py-32">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Reveal>
                <SectionLabel index="01" label="Come lavoro" />
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-6 max-w-sm font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">
                  Quattro principi, <em className="text-accent">sempre gli stessi.</em>
                </h2>
              </Reveal>
            </div>

            <div className="md:col-span-8">
              <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
                {principles.map((principle, index) => (
                  <Reveal key={principle.index} delay={0.06 * index}>
                    <article className="border-t border-ink/20 pt-5">
                      <p className="label text-accent">{principle.index}</p>
                      <h3 className="mt-4 font-display text-3xl leading-none tracking-tight">
                        {principle.title}
                      </h3>
                      <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-ink-soft">
                        {principle.text}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ora */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <SectionLabel index="02" label="Ora" />
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">
                A cosa sto lavorando <em className="text-accent">adesso.</em>
              </h2>
            </Reveal>
            <ul className="mt-10 border-t border-line">
              {nowList.map((item, index) => (
                <Reveal key={item} delay={0.05 * index}>
                  <li className="flex items-start gap-5 border-b border-line py-5 text-base leading-relaxed text-ink-soft sm:text-lg">
                    <span
                      className="mt-2.5 size-2 shrink-0 rounded-full bg-accent motion-safe:animate-pulse"
                      aria-hidden
                    />
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}

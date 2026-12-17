import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { Collage } from "@/components/collage";
import { ContactBand } from "@/components/contact-band";
import { ProjectList } from "@/components/project-list";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const projects = getAllProjects().map(
    ({ slug, title, tagline, category, year, cover, coverAlt }) => ({
      slug,
      title,
      tagline,
      category,
      year,
      cover,
      coverAlt,
    }),
  );

  return (
    <>
      <Hero />

      <Collage />

      {/* 01 — Chi sono */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <SectionLabel index="01" label="Chi sono" />
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <Reveal>
              <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.02em]">
                Chiarezza, ordine e un po&apos; di{" "}
                <em className="text-accent">curiosità.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <p className="text-base leading-relaxed text-ink-soft">
                  Non mi piace complicare le cose. Mi piace farle funzionare,
                  spiegarle bene e lasciarle respirare. Lavoro su progetti
                  diversi tra loro — alcuni creativi, altri tecnici, altri
                  ancora solo un modo per guardare il mondo con attenzione — ma
                  il filo che li unisce è sempre lo stesso: capire come stanno
                  le cose e raccontarlo con onestà.
                </p>
                <p className="text-base leading-relaxed text-muted">
                  Questo sito è il punto di raccolta di tutto questo. Non un
                  curriculum, non un catalogo: un posto ordinato dove trovare i
                  progetti, le storie e i contatti. Crescerà insieme a loro,
                  una pagina alla volta.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <Link
                href="/chi-sono"
                className="link-line mt-10 inline-flex items-center gap-2 text-sm font-medium"
              >
                Conoscimi meglio
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Progetti */}
      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-4">
            <Reveal>
              <SectionLabel index="02" label="Progetti" />
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.02em]">
                Le realtà che sto <em className="text-accent">costruendo.</em>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <ProjectList projects={projects} />
        </div>

        <Reveal>
          <p className="mt-6 text-sm text-muted">
            Nuovi progetti in arrivo: guide, prodotti digitali e altre idee in
            lavorazione.
          </p>
        </Reveal>
      </section>

      <ContactBand />
    </>
  );
}

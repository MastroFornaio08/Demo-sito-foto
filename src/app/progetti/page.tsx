import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ProjectList } from "@/components/project-list";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Progetti",
  description:
    "Tutti i progetti di Giuseppe Di Tommaso: FØRGE, fotografia, viaggi ed esplorazione, e le prossime iniziative.",
  alternates: { canonical: "/progetti" },
};

export default function ProgettiPage() {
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
      <PageHeader
        label="Progetti"
        title={
          <>
            Cose che faccio, <em className="text-accent">realtà che crescono.</em>
          </>
        }
        intro="Ogni progetto ha la sua pagina, con il racconto di cosa è, a che punto è e dove sta andando. Alcuni sono già avviati, altri sono appena partiti, altri ancora in arrivo."
      />

      <section className="container-x pb-20 sm:pb-28">
        <Reveal>
          <ProjectList projects={projects} />
        </Reveal>
      </section>

      {/* In arrivo */}
      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <SectionLabel index="+" label="In arrivo" />
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="max-w-2xl font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.05] tracking-[-0.02em]">
                Guide di nicchia, prodotti digitali, programmi e nuove{" "}
                <em className="text-accent">iniziative.</em>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
                Questo spazio crescerà insieme ai progetti. Se hai un&apos;idea
                da proporre o una collaborazione in mente, è il momento giusto
                per parlarne.
              </p>
              <Link
                href="/contatti"
                className="link-line mt-8 inline-flex items-center gap-2 text-sm font-medium"
              >
                Proponi una collaborazione
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

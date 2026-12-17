import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/reveal";

/**
 * Fascia scura di chiusura pagina: invito al contatto.
 */
export function ContactBand() {
  return (
    <section className="relative overflow-hidden bg-night text-cream">
      <div className="container-x grid gap-10 py-20 sm:py-28 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="label text-cream/50">Contatti</p>
          <Reveal>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.98] tracking-[-0.02em]">
              Hai un&apos;idea, una domanda o solo voglia di{" "}
              <em className="text-sand">due chiacchiere?</em>
            </h2>
          </Reveal>
        </div>

        <div className="md:col-span-4 md:justify-self-end">
          <Reveal delay={0.1}>
            <a
              href={`mailto:${site.email}`}
              className="link-line break-all text-sm font-medium text-cream"
            >
              {site.email}
            </a>
            <div className="mt-6">
              <Link
                href="/contatti"
                className="group inline-flex items-center gap-3 rounded-full bg-cream py-2.5 pl-6 pr-2.5 text-sm font-medium text-ink transition-colors duration-500 hover:bg-sand"
              >
                Scrivimi
                <span className="grid size-8 place-items-center rounded-full bg-ink/10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

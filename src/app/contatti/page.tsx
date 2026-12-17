import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Scrivi a Giuseppe Di Tommaso per collaborazioni, domande o due chiacchiere.",
  alternates: { canonical: "/contatti" },
};

export default function ContattiPage() {
  return (
    <>
      <PageHeader
        label="Contatti"
        title={
          <>
            Scrivimi, <em className="text-accent">senza formalità.</em>
          </>
        }
        intro="Che sia per una collaborazione, una domanda, un progetto o semplicemente per fare due chiacchiere: la casella di posta è aperta. Di solito rispondo entro qualche giorno."
      />

      <section className="container-x pb-24 sm:pb-32">
        {/* Email in evidenza */}
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${site.email}`}
              className="link-line break-all font-display text-[clamp(1.9rem,5vw,4rem)] leading-[1.05] tracking-tight"
            >
              {site.email}
            </a>
            <CopyEmail email={site.email} />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 sm:mt-20 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="label text-muted">Altrove</p>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <ul className="border-t border-line">
              {site.socials.map((social, index) => (
                <Reveal key={social.label} delay={0.05 * index}>
                  <li className="border-b border-line">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-6"
                    >
                      <span className="font-display text-2xl leading-none tracking-tight sm:text-3xl">
                        {social.label}
                      </span>
                      <span className="flex items-center gap-4 text-sm text-muted">
                        {social.handle}
                        <ArrowUpRight
                          className="size-4 text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
                          aria-hidden
                        />
                      </span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.1}>
              <p className="mt-10 max-w-lg text-sm leading-relaxed text-muted">
                Per proposte di collaborazione, progetti su misura o semplicemente
                un saluto, l&apos;email è il canale più diretto. Rispondo a
                tutti, prima o poi.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

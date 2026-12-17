import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site, year } from "@/content/site";
import { getAllProjects } from "@/lib/projects";

export function SiteFooter() {
  const projects = getAllProjects();

  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-3xl leading-[1.05] tracking-tight sm:text-4xl">
            Giuseppe
            <br />
            <em className="text-muted">Di Tommaso</em>
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Il punto di raccolta di quello che costruisco, fotografo ed esploro.
          </p>
        </div>

        <nav aria-label="Navigazione del sito" className="md:col-span-3">
          <p className="label text-muted">Naviga</p>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            <li>
              <Link href="/" className="link-line text-ink-soft hover:text-ink">
                Home
              </Link>
            </li>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-line text-ink-soft hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Progetti" className="md:col-span-4">
          <p className="label text-muted">Progetti</p>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/progetti/${project.slug}`}
                  className="link-line text-ink-soft hover:text-ink"
                >
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="label text-muted transition-colors hover:text-ink"
              >
                {social.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Tutti i diritti riservati.
          </p>
          <p>Fatto con calma, aggiornato spesso.</p>
          <a
            href="#top"
            className="label inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
          >
            Torna su
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

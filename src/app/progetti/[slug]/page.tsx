import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ContactBand } from "@/components/contact-band";
import { mdxComponents } from "@/components/mdx-components";
import { Reveal } from "@/components/reveal";
import { getAllProjects, getProject } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/progetti/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.tagline,
      images: [{ url: project.cover, alt: project.coverAlt }],
    },
  };
}

// Disposizione della galleria: righe che riempiono sempre 12 colonne.
const GALLERY_SPANS = [
  { span: "sm:col-span-7", aspect: "aspect-[4/3]" },
  { span: "sm:col-span-5", aspect: "aspect-[4/5]" },
  { span: "sm:col-span-12", aspect: "aspect-[16/9]" },
  { span: "sm:col-span-5", aspect: "aspect-[4/5]" },
  { span: "sm:col-span-7", aspect: "aspect-[4/3]" },
  { span: "sm:col-span-12", aspect: "aspect-[16/9]" },
];

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const all = getAllProjects();
  const currentIndex = all.findIndex((item) => item.slug === project.slug);
  const next = all.length > 1 ? all[(currentIndex + 1) % all.length] : null;

  const metaEntries: Array<[string, string]> = [
    ["Anno", project.year],
    ["Ruolo", project.role],
    ["Stato", project.status],
  ];
  const meta = metaEntries.filter(([, value]) => value.length > 0);

  return (
    <article>
      <header className="container-x pt-28 sm:pt-36">
        <Reveal>
          <Link
            href="/progetti"
            className="label inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Tutti i progetti
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal>
              <p className="label text-accent">{project.category}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-4 font-display text-[clamp(3.2rem,9.5vw,8.5rem)] leading-[0.9] tracking-[-0.03em]">
                {project.title}
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-4">
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-ink-soft sm:text-xl">
                {project.tagline}
              </p>
            </Reveal>
          </div>
        </div>

        {meta.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
              {meta.map(([key, value]) => (
                <div key={key}>
                  <dt className="label text-muted">{key}</dt>
                  <dd className="mt-2 text-sm font-medium text-ink">{value}</dd>
                </div>
              ))}
              <div>
                <dt className="label text-muted">Categoria</dt>
                <dd className="mt-2 text-sm font-medium text-ink">
                  {project.category}
                </dd>
              </div>
            </dl>
          </Reveal>
        )}
      </header>

      {/* Copertina */}
      <div className="container-x mt-10 sm:mt-14">
        <Reveal>
          <figure className="relative aspect-[16/10] w-full overflow-hidden bg-paper-deep sm:aspect-[16/8]">
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </figure>
        </Reveal>
      </div>

      {/* Racconto */}
      <div className="container-x py-20 sm:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-4">
            <MDXRemote
              source={project.content}
              components={mdxComponents}
              options={{
                mdxOptions: { remarkPlugins: [remarkGfm] },
              }}
            />

            {project.links.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
                {project.links.map((link) => (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="size-4 transition-transform duration-500 group-hover:rotate-45"
                      aria-hidden
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Galleria */}
      {project.gallery.length > 0 && (
        <section
          aria-label={`Galleria di ${project.title}`}
          className="container-x pb-20 sm:pb-28"
        >
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12 sm:gap-6">
            {project.gallery.map((item, index) => {
              const layout = GALLERY_SPANS[index % GALLERY_SPANS.length];
              return (
                <Reveal
                  key={item.src}
                  className={layout.span}
                  delay={0.05 * (index % 3)}
                >
                  <figure className="group">
                    <div
                      className={`relative w-full overflow-hidden bg-paper-deep ${layout.aspect}`}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 60vw"
                        className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    {item.caption && (
                      <figcaption className="mt-2 text-xs text-muted">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Prossimo progetto */}
      {next && (
        <section className="border-t border-line">
          <Link href={`/progetti/${next.slug}`} className="group block">
            <div className="container-x flex flex-col gap-6 py-14 sm:flex-row sm:items-end sm:justify-between sm:py-20">
              <div>
                <p className="label text-muted">Prossimo progetto</p>
                <p className="mt-3 font-display text-4xl leading-none tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 sm:text-6xl">
                  {next.title}
                </p>
              </div>
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <ArrowUpRight className="size-5" aria-hidden />
              </span>
            </div>
          </Link>
        </section>
      )}

      <ContactBand />
    </article>
  );
}

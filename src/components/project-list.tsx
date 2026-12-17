"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

export type ProjectListItem = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  cover: string;
  coverAlt: string;
};

/**
 * Elenco progetti in stile editoriale: righe ordinate e, su desktop,
 * l'anteprima fotografica che segue il cursore.
 */
export function ProjectList({ projects }: { projects: ProjectListItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 28, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 200, damping: 28, mass: 0.5 });

  const handleMove = (event: MouseEvent<HTMLUListElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    x.set(event.clientX - 125);
    y.set(event.clientY - 190);
  };

  return (
    <>
      <ul
        className="border-t border-line"
        onMouseMove={handleMove}
        onMouseLeave={() => setActive(null)}
      >
        {projects.map((project, index) => (
          <li key={project.slug} className="border-b border-line">
            <Link
              href={`/progetti/${project.slug}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className="group grid grid-cols-12 items-center gap-x-4 gap-y-2 py-6 sm:py-8 lg:py-10"
            >
              <span className="label col-span-2 text-muted sm:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="col-span-10 sm:col-span-5">
                <h3 className="font-display text-[2rem] leading-[1.02] tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 sm:text-4xl lg:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:hidden">
                  {project.tagline}
                </p>
              </div>

              <p className="col-span-4 hidden text-sm leading-relaxed text-muted sm:block lg:col-span-3">
                {project.tagline}
              </p>

              <div className="col-span-2 hidden text-right sm:block">
                <p className="label text-ink-soft">{project.category}</p>
                <p className="mt-1 text-xs text-muted">{project.year}</p>
              </div>

              <span className="col-span-1 hidden justify-end lg:flex">
                <span className="grid size-10 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Anteprima che segue il cursore (solo desktop con mouse) */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
      >
        <motion.div
          style={
            reduce ? undefined : { x: springX, y: springY }
          }
          animate={{
            opacity: active !== null ? 1 : 0,
            scale: active !== null ? 1 : 0.86,
            rotate: active !== null ? (active % 2 === 0 ? -2 : 2) : 0,
          }}
          transition={{ duration: 0.4, ease: EASE }}
          className="relative h-[340px] w-[250px] overflow-hidden bg-paper-deep shadow-[0_35px_70px_-25px_rgba(21,20,15,0.45)]"
        >
          {active !== null && projects[active] && (
            <Image
              key={projects[active].slug}
              src={projects[active].cover}
              alt=""
              fill
              sizes="250px"
              className="object-cover"
            />
          )}
        </motion.div>
      </div>
    </>
  );
}

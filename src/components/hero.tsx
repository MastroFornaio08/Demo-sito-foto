"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const lineAnim = (delay: number) => ({
    initial: reduce ? false : { y: "115%" },
    animate: { y: "0%" },
    transition: { duration: 1.15, delay, ease: EASE },
  });

  const fadeAnim = (delay: number, y = 16) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section className="relative flex min-h-svh flex-col pt-24 sm:pt-28">
      <div className="container-x flex flex-1 flex-col">
        {/* Riga di testa */}
        <motion.div
          {...fadeAnim(0.05, 8)}
          className="flex items-center justify-between border-b border-line pb-4"
        >
          <span className="label text-muted">Hub personale</span>
          <span className="label text-muted">Italia</span>
        </motion.div>

        {/* Titolo */}
        <div className="flex flex-1 flex-col justify-center py-10 sm:py-14">
          <h1 className="font-display text-[clamp(3.3rem,12.5vw,11.5rem)] leading-[0.88] tracking-[-0.03em]">
            <span className="block overflow-hidden pb-[0.09em]">
              <motion.span className="block" {...lineAnim(0.15)}>
                Giuseppe
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.09em]">
              <motion.span
                className="block italic text-accent sm:pl-[14vw]"
                {...lineAnim(0.28)}
              >
                Di Tommaso
              </motion.span>
            </span>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-12 md:grid-cols-12 md:items-end">
            <motion.p
              {...fadeAnim(0.55)}
              className="max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg md:col-span-7"
            >
              Progetto, fotografo, esploro. Questo è il punto di raccolta delle
              cose che faccio e delle realtà che sto costruendo:{" "}
              <strong className="font-semibold text-ink">FØRGE</strong>, la
              fotografia, i viaggi e tutto quello che verrà dopo.
            </motion.p>

            <motion.div
              {...fadeAnim(0.68)}
              className="flex flex-wrap items-center gap-x-7 gap-y-4 md:col-span-5 md:justify-end"
            >
              <Link
                href="/progetti"
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-2.5 pl-6 pr-2.5 text-sm font-medium text-paper transition-colors duration-500 hover:bg-accent"
              >
                Guarda i progetti
                <span className="grid size-8 place-items-center rounded-full bg-paper/15 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
              <Link href="/chi-sono" className="link-line text-sm font-medium">
                Chi sono
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Riga di chiusura */}
        <motion.div
          {...fadeAnim(0.85, 8)}
          className="flex items-center justify-between gap-4 border-t border-line py-5"
        >
          <span className="label text-muted">
            FØRGE · Fotografia · Viaggi &amp; esplorazione
          </span>
          <span className="label hidden items-center gap-2 text-muted sm:inline-flex">
            Scorri
            <ArrowDown className="size-3.5 motion-safe:animate-bounce" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}

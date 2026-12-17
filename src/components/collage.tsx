"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { collage, type CollageItem } from "@/content/collage";

const EASE = [0.16, 1, 0.3, 1] as const;

// Ogni colonna scorre a una velocità diversa: nasce l'effetto profondità.
const PARALLAX_RANGE = [-70, 55, -30];
const COLUMN_OFFSET = ["pt-10 sm:pt-16", "pt-0", "pt-16 sm:pt-28"];

export function Collage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={ref}
      aria-label="Collage fotografico"
      className="relative overflow-hidden py-16 sm:py-20"
    >
      <div className="container-x">
        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {collage.map((column, columnIndex) => (
            <CollageColumn
              key={columnIndex}
              column={column}
              index={columnIndex}
              progress={scrollYProgress}
              reduce={!!reduce}
            />
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-5 sm:mt-14"
        >
          <span className="label text-muted">
            Selezione sparsa — fotografia, viaggi, progetti
          </span>
          <Link href="/progetti" className="link-line label shrink-0 text-ink">
            Tutti i progetti
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CollageColumn({
  column,
  index,
  progress,
  reduce,
}: {
  column: CollageItem[];
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const range: [number, number] = reduce
    ? [0, 0]
    : [0, PARALLAX_RANGE[index % PARALLAX_RANGE.length]];
  const y = useTransform(progress, [0, 1], range);

  return (
    <motion.div
      style={{ y }}
      className={`flex flex-col gap-2 sm:gap-4 lg:gap-6 ${
        COLUMN_OFFSET[index % COLUMN_OFFSET.length]
      }`}
    >
      {column.map((item, itemIndex) => (
        <motion.figure
          key={item.src}
          initial={reduce ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{
            duration: 1.1,
            delay: 0.08 * (itemIndex + index),
            ease: EASE,
          }}
          className="group relative overflow-hidden bg-paper-deep"
        >
          <div
            className="relative w-full"
            style={{ aspectRatio: item.ratio }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 33vw, 30vw"
              className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            />
          </div>
        </motion.figure>
      ))}
    </motion.div>
  );
}

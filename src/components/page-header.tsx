import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type PageHeaderProps = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
};

export function PageHeader({ label, title, intro }: PageHeaderProps) {
  return (
    <header className="container-x pb-14 pt-32 sm:pb-20 sm:pt-40">
      <Reveal>
        <p className="label flex items-center gap-3 text-muted">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          {label}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">
          {title}
        </h1>
      </Reveal>

      {intro && (
        <Reveal delay={0.16}>
          <div className="mt-8 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {intro}
          </div>
        </Reveal>
      )}
    </header>
  );
}

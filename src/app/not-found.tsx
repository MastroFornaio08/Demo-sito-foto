import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70svh] flex-col justify-center py-32">
      <p className="label text-muted">Errore 404</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-[-0.02em]">
        Pagina non <em className="text-accent">trovata.</em>
      </h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
        Forse il link è cambiato, o forse questa pagina deve ancora nascere. Nel
        dubbio, si torna da qui.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Torna alla home
      </Link>
    </section>
  );
}

import type { ComponentPropsWithoutRef } from "react";
import Image from "next/image";
import type { MDXComponents } from "mdx/types";

function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-10">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-deep">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 720px"
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * Stili dei contenuti MDX (corpo dei progetti).
 */
export const mdxComponents: MDXComponents = {
  h2: ({ className, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className={`mt-12 font-display text-3xl leading-[1.08] tracking-tight first:mt-0 sm:text-4xl ${className ?? ""}`}
      {...props}
    />
  ),
  h3: ({ className, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className={`mt-8 text-lg font-semibold tracking-tight first:mt-0 ${className ?? ""}`}
      {...props}
    />
  ),
  p: ({ className, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className={`mt-5 text-[1.05rem] leading-[1.8] text-ink-soft first:mt-0 ${className ?? ""}`}
      {...props}
    />
  ),
  a: ({ href, className, ...props }: ComponentPropsWithoutRef<"a">) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        className={`link-line font-medium text-ink ${className ?? ""}`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  },
  ul: ({ className, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul className={`mt-6 space-y-3 ${className ?? ""}`} {...props} />
  ),
  ol: ({ className, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className={`mt-6 list-decimal space-y-2 pl-5 text-[1.05rem] leading-[1.8] text-ink-soft marker:text-accent ${className ?? ""}`}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li
      className={`relative pl-5 text-[1.05rem] leading-[1.75] text-ink-soft before:absolute before:left-0 before:top-[0.72em] before:size-1.5 before:rounded-full before:bg-accent ${className ?? ""}`}
      {...props}
    />
  ),
  blockquote: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className={`my-10 border-l-2 border-accent pl-6 font-display text-2xl leading-snug text-ink sm:text-[1.75rem] ${className ?? ""}`}
      {...props}
    />
  ),
  strong: ({ className, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong className={`font-semibold text-ink ${className ?? ""}`} {...props} />
  ),
  hr: ({ className, ...props }: ComponentPropsWithoutRef<"hr">) => (
    <hr className={`my-12 border-line ${className ?? ""}`} {...props} />
  ),
  code: ({ className, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className={`rounded bg-paper-deep px-1.5 py-0.5 text-[0.9em] ${className ?? ""}`}
      {...props}
    />
  ),
  Figure,
};

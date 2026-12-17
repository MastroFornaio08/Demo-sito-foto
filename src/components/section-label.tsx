type SectionLabelProps = {
  index: string;
  label: string;
  className?: string;
  tone?: "light" | "dark";
};

/**
 * Etichetta di sezione in stile editoriale: "01 — Chi sono".
 */
export function SectionLabel({
  index,
  label,
  className = "",
  tone = "light",
}: SectionLabelProps) {
  return (
    <p
      className={`label flex items-center gap-3 ${
        tone === "dark" ? "text-cream/50" : "text-muted"
      } ${className}`}
    >
      <span className={tone === "dark" ? "text-sand" : "text-accent"}>
        {index}
      </span>
      <span
        className={`h-px w-8 ${tone === "dark" ? "bg-cream/20" : "bg-line"}`}
        aria-hidden
      />
      <span>{label}</span>
    </p>
  );
}

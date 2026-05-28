import type { ReactNode } from "react";

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-amber font-medium">
      <span className="h-px w-8 bg-amber/60" />
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
      <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl text-forest text-balance leading-[1.05]">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 text-base md:text-lg text-charcoal/70 leading-relaxed text-pretty">{intro}</p>
      )}
    </div>
  );
}
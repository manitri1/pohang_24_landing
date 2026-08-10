import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

export default function Section({
  id,
  eyebrow,
  title,
  description,
  className,
  children,
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 ${className ?? ""}`}>
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          {eyebrow ? (
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          {description ? (
            <p className="mt-3 text-base text-brand-navy/70">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

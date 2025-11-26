// components/Section.tsx
import type { ReactNode } from "react";
import clsx from "clsx";

/**
 * Komponen wrapper section dengan spacing dan heading konsisten.
 */
type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "py-16 md:py-24 scroll-mt-24 border-t border-brand-cream/60",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
              {eyebrow}
            </p>
          )}
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-brand-dark">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-sm sm:text-base text-brand-dark/70 leading-relaxed">
              {description}
            </p>
          )}
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

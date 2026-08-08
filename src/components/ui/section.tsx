import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /**
   * Background treatment. The page alternates cream and sand; the "-fade"
   * variants blend into the next section so seams stay invisible.
   */
  tone?: "cream" | "sand" | "cream-to-sand" | "sand-to-cream";
};

const tones: Record<NonNullable<SectionProps["tone"]>, string> = {
  cream: "bg-cream",
  sand: "bg-sand",
  "cream-to-sand":
    "bg-[linear-gradient(180deg,var(--color-cream)_0%,var(--color-cream)_calc(100%-180px),var(--color-sand)_100%)]",
  "sand-to-cream":
    "bg-[linear-gradient(180deg,var(--color-sand)_0%,var(--color-sand)_calc(100%-180px),var(--color-cream)_100%)]",
};

export function Section({
  id,
  children,
  className,
  tone = "cream",
}: SectionProps) {
  return (
    <section id={id} className={cn(tones[tone], className)}>
      <Container className="py-16 sm:py-20 lg:py-26">{children}</Container>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-14",
        align === "center"
          ? "mx-auto max-w-[640px] text-center"
          : "max-w-[620px]",
      )}
    >
      <p className="text-faint mb-4 text-xs tracking-[0.22em] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-serif text-[clamp(1.75rem,4.6vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.2px] text-balance">
        {title}
      </h2>
      {description ? (
        <p className="text-muted mt-4 text-[17px] leading-[1.65] text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  );
}

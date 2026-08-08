import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-[0_2px_8px_rgba(74,127,165,0.28)] hover:bg-accent-hover",
  secondary:
    "bg-white text-ink border border-line-soft hover:border-accent hover:text-accent",
  ghost: "text-link hover:text-link-hover",
};

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

/**
 * Pill-shaped link styled as a button. Uses next/link so in-page anchors and
 * future routes behave consistently.
 */
export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-medium transition-colors duration-200",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

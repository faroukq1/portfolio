import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

/** Small uppercase label that introduces a section. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-faint mb-5 text-xs tracking-[0.22em] uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}

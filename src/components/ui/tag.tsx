import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TagProps = {
  children: ReactNode;
  className?: string;
};

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "bg-chip border-line-strong text-muted rounded-full border px-3.5 py-1.5 text-[13px]",
        className,
      )}
    >
      {children}
    </span>
  );
}

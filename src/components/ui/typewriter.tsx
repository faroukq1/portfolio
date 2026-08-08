"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type TypewriterProps = {
  text: string;
  /** Milliseconds between characters. */
  speed?: number;
};

/**
 * Types `text` out one character at a time.
 *
 * The full string is always in the DOM for crawlers and screen readers; only
 * the visual layer animates. Users who prefer reduced motion see the finished
 * string immediately.
 */
export function Typewriter({ text, speed = 38 }: TypewriterProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (prefersReducedMotion) return;

    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTyped(text.slice(0, index));
      if (index >= text.length) clearInterval(timer);
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, prefersReducedMotion]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{prefersReducedMotion ? text : typed}</span>
      <span
        aria-hidden="true"
        className="bg-accent animate-caret ml-1.5 inline-block h-[0.82em] w-[3px] align-[-2px]"
      />
    </>
  );
}

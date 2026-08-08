import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="bg-sand flex min-h-dvh items-center">
      <Container className="max-w-[560px] py-24 text-center">
        <p className="text-faint mb-5 text-xs tracking-[0.22em] uppercase">
          404
        </p>
        <h1 className="mb-5 font-serif text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.18] font-medium text-pretty">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-muted mb-9 text-[17px] leading-[1.65]">
          The link may be out of date. Head back to the homepage and start from
          there.
        </p>
        <ButtonLink href="/">Back to homepage</ButtonLink>
      </Container>
    </main>
  );
}

import Image from "next/image";
import portrait from "@/../public/images/farouk-portrait.png";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Typewriter } from "@/components/ui/typewriter";
import { site, stats } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="bg-[linear-gradient(180deg,var(--color-sand)_0%,var(--color-sand)_calc(100%-180px),var(--color-cream)_100%)]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <p className="text-faint mb-5 text-xs tracking-[0.22em] uppercase">
              {site.role} · {site.location}
            </p>

            <h1 className="mb-6 min-h-[3.42em] max-w-[620px] font-serif text-[clamp(2rem,5.4vw,3.5rem)] leading-[1.14] font-medium tracking-[-0.4px] text-pretty">
              <Typewriter text={site.headline} />
            </h1>

            <p className="text-muted mb-9 max-w-[520px] text-lg leading-[1.65] text-pretty">
              {site.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <ButtonLink href="#contact">Start a project</ButtonLink>
              <ButtonLink href="#work" variant="secondary">
                See my work
              </ButtonLink>
              <ButtonLink
                href={site.cvPath}
                variant="ghost"
                download={site.cvFileName}
              >
                <span
                  aria-hidden="true"
                  className="-mt-1 block size-2.5 rotate-45 border-r-2 border-b-2 border-current"
                />
                Download my CV
              </ButtonLink>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6 lg:mt-13">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="text-accent block font-serif text-3xl">
                      {stat.value}
                    </span>
                    <span className="text-subtle mt-1 block text-sm">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="animate-bob w-full max-w-[400px]">
              <div className="animate-blob bg-cream relative aspect-square w-full overflow-hidden border-[10px] border-[var(--color-cream)] shadow-[0_22px_50px_rgba(47,58,66,0.18)]">
                <Image
                  src={portrait}
                  alt={`${site.name}, ${site.role.toLowerCase()}`}
                  fill
                  priority
                  sizes="400px"
                  className="object-cover object-[50%_22%]"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

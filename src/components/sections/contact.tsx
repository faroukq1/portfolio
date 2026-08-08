import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site, socialLinks } from "@/data/site";

const mostaql = socialLinks.find((link) => link.label === "Mostaql");
const github = socialLinks.find((link) => link.label === "GitHub");

export function Contact() {
  return (
    <section id="contact" className="bg-sand">
      <Container className="max-w-[760px] py-18 text-center sm:py-24 lg:py-28">
        <p className="text-faint mb-5 text-xs tracking-[0.22em] uppercase">
          Let&apos;s start
        </p>

        <h2 className="mb-5 font-serif text-[clamp(1.875rem,5vw,2.625rem)] leading-[1.18] font-medium tracking-[-0.2px] text-pretty">
          Have an idea? Tell me about it.
        </h2>

        <p className="text-muted mb-9 text-[17.5px] leading-[1.68]">
          Send me a few lines about your business and what you want to build. I
          usually reply within a couple of hours, and the first conversation
          costs nothing.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5">
          {mostaql ? (
            <ButtonLink
              href={mostaql.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message me on Mostaql
            </ButtonLink>
          ) : null}

          {github ? (
            <ButtonLink
              href={github.href}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View my GitHub
            </ButtonLink>
          ) : null}

          <ButtonLink
            href={site.cvPath}
            variant="secondary"
            download={site.cvFileName}
          >
            Download CV
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

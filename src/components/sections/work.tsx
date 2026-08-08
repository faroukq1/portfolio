import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { projects } from "@/data/projects";

export function Work() {
  return (
    <Section id="work" tone="sand-to-cream">
      <SectionHeader
        eyebrow="Selected work"
        title="Projects I've delivered"
        description="Two platforms you can open and try right now."
      />

      <ul className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-line-strong text-ink group block h-full overflow-hidden rounded-[18px] border bg-white shadow-[0_1px_3px_rgba(47,58,66,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(47,58,66,0.10)]"
            >
              <div className="relative aspect-16/10 border-b border-[#e9e2d7] bg-[#0e1116]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="p-7 pb-8">
                <p className="text-whisper mb-2.5 text-xs tracking-[0.16em] uppercase">
                  {project.kind}
                </p>
                <h3 className="group-hover:text-accent mb-2.5 font-serif text-[23px] font-medium transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-muted mb-4.5 text-[15.5px] leading-[1.65]">
                  {project.blurb}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

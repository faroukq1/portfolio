import { Section, SectionHeader } from "@/components/ui/section";
import { services } from "@/data/services";
import type { ServiceIcon } from "@/types";

const iconShapes: Record<ServiceIcon, string> = {
  square: "size-4 rounded-[4px]",
  circle: "size-4 rounded-full",
  rectangle: "h-[18px] w-3.5 rounded-[3px]",
};

export function Services() {
  return (
    <Section id="services" tone="cream-to-sand">
      <SectionHeader
        align="center"
        eyebrow="What I build"
        title="Three ways I can help your business"
        description="No jargon, no surprises. Pick the one closest to what you have in mind and we can talk it through."
      />

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li
            key={service.slug}
            className="border-line rounded-2xl border bg-white p-8 shadow-[0_1px_3px_rgba(47,58,66,0.05)]"
          >
            <div className="bg-accent-soft mb-5.5 flex size-11 items-center justify-center rounded-xl">
              <span
                aria-hidden="true"
                className={`border-accent block border-2 ${iconShapes[service.icon]}`}
              />
            </div>
            <h3 className="mb-3 font-serif text-[22px] font-medium">
              {service.title}
            </h3>
            <p className="text-muted text-[15.5px] leading-[1.68]">
              {service.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

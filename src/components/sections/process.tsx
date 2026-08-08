import { Section, SectionHeader } from "@/components/ui/section";
import { processSteps } from "@/data/process";
import { stack } from "@/data/stack";

export function Process() {
  return (
    <Section id="process" tone="cream-to-sand">
      <SectionHeader
        align="center"
        eyebrow="How it works"
        title="Simple from first message to launch"
      />

      <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step) => (
          <li
            key={step.step}
            className="border-line relative overflow-hidden rounded-2xl border bg-white p-8 pb-9"
          >
            <span
              aria-hidden="true"
              className="text-numeral absolute right-4.5 -bottom-3.5 font-serif text-[44px] leading-none"
            >
              {step.step}
            </span>
            <h3 className="relative mb-3 font-serif text-[21px] font-medium">
              {step.title}
            </h3>
            <p className="text-muted relative text-[15.5px] leading-[1.68]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="border-line bg-panel mt-12 rounded-[18px] border p-7 sm:p-10 lg:mt-16">
        <div className="mb-5.5 flex flex-wrap items-baseline justify-between gap-6">
          <h3 className="font-serif text-[22px] font-medium">
            Tools I work with
          </h3>
          <span className="text-faint text-sm">For the technical readers</span>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {stack.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-[#e4dcd1] bg-white px-4 py-1.5 text-sm text-[#4c5a65]"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

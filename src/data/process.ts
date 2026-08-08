import type { ProcessStep } from "@/types";

export const processSteps: readonly ProcessStep[] = [
  {
    step: "01",
    title: "We talk about your idea",
    description:
      "You explain your business in your own words. I ask questions, then send back a clear plan, a price and a delivery date.",
  },
  {
    step: "02",
    title: "I build it, you follow along",
    description:
      "You get a link to see the progress as it happens and tell me what to change. Nothing is a surprise at the end.",
  },
  {
    step: "03",
    title: "It goes live — and stays live",
    description:
      "I put it online, show you how to use it, and stay available afterwards if something needs fixing or adding.",
  },
] as const;

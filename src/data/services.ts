import type { Service } from "@/types";

export const services: readonly Service[] = [
  {
    slug: "website",
    title: "A website for your business",
    description:
      "A clear, fast site that explains what you do and brings you enquiries — company page, services site, blog or booking page.",
    icon: "square",
  },
  {
    slug: "online-store",
    title: "An online store",
    description:
      "Ready to take orders and payments online, with a simple back office where you add products and follow your sales yourself.",
    icon: "circle",
  },
  {
    slug: "mobile-app",
    title: "A mobile app",
    description:
      "One app that works on both iPhone and Android, connected to the website or system you already use.",
    icon: "rectangle",
  },
] as const;

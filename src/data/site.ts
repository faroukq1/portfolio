import type { NavLink, SiteStat, SocialLink } from "@/types";

/**
 * Public base URL. Vercel injects VERCEL_PROJECT_PRODUCTION_URL at build time,
 * so previews and production both resolve correctly without manual config.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const site = {
  name: "Farouk Ouledmeriem",
  role: "Web & Mobile Developer",
  location: "Algeria",
  url: siteUrl,
  title: "Farouk Ouledmeriem — Web & Mobile Developer",
  description:
    "Four years building websites, online stores, dashboards and mobile apps for real businesses. You tell me what your business needs — I handle everything technical.",
  /** Headline typed out on load in the hero. */
  headline:
    "I turn your idea into a website your customers actually enjoy using.",
  intro:
    "Four years building websites, online stores, dashboards and mobile apps for real businesses. You tell me what your business needs — I handle everything technical and hand you something that works.",
  cvPath: "/farouk-ouledmeriem-cv.pdf",
  cvFileName: "Farouk-Ouledmeriem-CV.pdf",
} as const;

export const navLinks: readonly NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "What I build", href: "#services" },
  { label: "How it works", href: "#process" },
] as const;

export const socialLinks: readonly SocialLink[] = [
  { label: "GitHub", href: "https://github.com/faroukq1", external: true },
  { label: "Mostaql", href: "https://mostaql.com/u/FAROML", external: true },
  {
    label: "Facebook",
    href: "https://www.facebook.com/FaroukOuledmeriem/",
    external: true,
  },
] as const;

export const stats: readonly SiteStat[] = [
  { value: "4+", label: "years building" },
  { value: "38", label: "projects on GitHub" },
  { value: "5.0", label: "client rating" },
] as const;

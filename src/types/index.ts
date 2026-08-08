import type { StaticImageData } from "next/image";

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = NavLink & {
  external: true;
};

export type Project = {
  /** Stable key, also used as the React list key. */
  slug: string;
  title: string;
  /** Short category label shown above the title. */
  kind: string;
  blurb: string;
  href: string;
  image: StaticImageData;
  /** Alt text for the preview image. */
  imageAlt: string;
  tags: readonly string[];
};

export type Service = {
  slug: string;
  title: string;
  description: string;
  /** Which decorative glyph the card renders. */
  icon: ServiceIcon;
};

export type ServiceIcon = "square" | "circle" | "rectangle";

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type SiteStat = {
  value: string;
  label: string;
};

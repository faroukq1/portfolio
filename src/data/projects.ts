import patrimoImage from "@/../public/images/project-patrimo.png";
import lmsImage from "@/../public/images/project-lms.png";
import type { Project } from "@/types";

export const projects: readonly Project[] = [
  {
    slug: "patrimo",
    title: "Patrimo",
    kind: "University platform",
    href: "https://patrimo-bit-hack.vercel.app/dashboard/",
    blurb:
      "A smart platform that helps a university keep track of its buildings, equipment and maintenance requests in one place.",
    image: patrimoImage,
    imageAlt: "Patrimo dashboard showing university asset tracking",
    tags: ["Next.js", "PostgreSQL", "Dashboard"],
  },
  {
    slug: "learning-management-system",
    title: "Learning management system",
    kind: "Education",
    href: "https://learning-management-system-opal-two.vercel.app/",
    blurb:
      "A complete platform for running courses online: lessons, students, progress and payments, for teachers and schools.",
    image: lmsImage,
    imageAlt: "Learning management system course overview screen",
    tags: ["TypeScript", "React", "Payments"],
  },
] as const;

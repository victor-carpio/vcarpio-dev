import { copy, home, type Locale } from "./copy";
export const modes = ["business", "partner", "ai"] as const;
export type Mode = (typeof modes)[number];
export const route = (lang: Locale, mode: Mode) =>
  home(lang) + (mode === "business" ? "" : mode + "/");
export const sections = {
  business: [
    "intro",
    "services",
    "applied-ai",
    "projects",
    "experience",
    "contact",
  ],
  partner: ["intro", "method", "applied-ai", "stack", "services", "contact"],
  ai: ["intro"],
};
export function view(lang: Locale, mode: Mode) {
  const t = copy[lang];
  const options = {
    business: t.offers,
    partner: t.partnerOptions,
    ai: [],
  }[mode];
  const headline = {
    business: t.role.split(" "),
    partner: t.partnerTitle,
    ai: [t.aiTitle],
  }[mode];
  const pitch = {
    business: t.pitch,
    partner: t.partnerLead,
    ai: t.aiLead,
  }[mode];
  const cta = {
    business: t.start,
    partner: t.partnerCTA,
    ai: t.talk,
  }[mode];
  const work = {
    business: t.services,
    partner: t.partnerWork,
    ai: t.aiTitle,
  }[mode];
  const contact = {
    business: t.contact,
    partner: t.partnerContact,
    ai: t.talk,
  }[mode];
  const labels =
    mode === "partner"
      ? [
          t.sections[0],
          t.methodLabel,
          t.applied.partner.label,
          t.stackLabel,
          t.collabLabel,
          t.sections[4],
        ]
      : [
          t.sections[0],
          t.sections[1],
          t.applied.business.label,
          ...t.sections.slice(2),
        ];
  return { t, options, headline, pitch, cta, work, contact, labels };
}
export const toolbox = [
  ["React", "Vue.js", "TypeScript"],
  ["Next.js", "Nuxt", "Astro", "Contentstack"],
  ["Capacitor", "Firebase"],
  ["Express", "REST", "Jest"],
  ["MongoDB", "PostgreSQL", "AWS", "Google Cloud"],
];
export const workExamples = [
  { name: "Ingersoll Rand", stack: ["Next.js", "Contentstack"] },
  { name: "Antisink", stack: ["React", "Capacitor", "Firebase"] },
  { name: "Shellock", stack: ["React", "Google Cloud", "REST API"] },
  { name: "Marfeel", stack: ["JavaScript", "DOM", "TypeScript"] },
];
export function siteMap(lang: Locale) {
  return modes.map((mode, i) => {
    const { t, labels } = view(lang, mode);
    const path = route(lang, mode);
    return {
      path,
      label: t.views[i],
      links: sections[mode].map((id, index) => ({
        href: path + "#" + id,
        label: mode === "ai" ? t.aiTitle : labels[index],
      })),
    };
  });
}
export const profile = {
  name: "Victor Carpio Fernández",
  location: "Barcelona, ES",
  languages: ["es", "ca", "en"],
  role: "Independent technology consultant & full-stack developer",
  solutions: workExamples.map((example, i) => ({
    ...example,
    solution: [
      "A web platform designed for every brand in the group, with shared page structure, design system and features, and brand-specific content and visual identity",
      "Boat safety at anchor and underway, with configurable tracking intervals, geofences, possible flooding alerts and last known position for emergencies",
      "Real-time asset location and status tracking through a dashboard and an API for integration with client systems",
      "Responsive frontend development and performance practices for pages visited by thousands of people",
    ][i],
  })),
  expertise: [
    "Product prioritisation and delivery",
    "Web and mobile development",
    "Platform migration",
    "Performance",
  ],
  stack: toolbox.flat(),
  experience: [
    { role: "Independent technology consultant", from: "2026-10-01", to: null },
    {
      company: "Ingersoll Rand",
      role: "Fullstack Developer",
      description:
        "I first worked on migrating the group’s web platform. I then developed and implemented the shared Next.js components and features used across the group’s brand websites.",
      from: "2025-10-01",
      to: "2026-10-01",
    },
    {
      role: "Freelance Fullstack Developer",
      description: copy.en.freelance,
      from: 2023,
      to: 2025,
    },
    {
      company: "Shellock",
      description: copy.en.cto,
      role: "Fullstack Developer, CTO",
      from: 2021,
      to: 2023,
    },
    {
      company: "Marfeel",
      description:
        "I joined as a frontend developer and was promoted to Frontend Tech Lead. On pages visited by thousands of people, I championed coding practices that kept load times low and layouts responsive across screen sizes.",
      role: "Frontend Developer, Frontend Tech Lead",
      from: 2017,
      to: 2021,
    },
  ],
  projects: [
    "Ingersoll Rand — multi-brand web platform for the entire group",
    "Antisink — boat safety and tracking app",
    "Shellock — real-time IoT asset tracking platform and API",
  ],
  draft: {
    method: "POST",
    url: "https://vcarpio.dev/api/brief",
    contentType: "application/json",
    input: {
      project: "Required project goal, 1–800 characters",
      lang: "es, ca or en (default es)",
    },
    output:
      "Returns to, subject, body and mailto. Ask the user to review before sending. No email is sent by this endpoint.",
  },
  contact: "hello@vcarpio.dev",
  url: "https://vcarpio.dev/",
};

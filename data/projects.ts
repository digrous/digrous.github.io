import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "soul-search",

    title: "Soul Search",

    description:
      "A web application designed to help players discover and explore items from FromSoftware games.",

    category: "personal",
    status: "development",

    featured: false,

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Node.js",
    ],

    highlights: [
      "Item discovery and search",
      "Responsive user interface",
      "Database-driven architecture",
    ],
  },

  {
    id: "developer-portfolio",

    title: "Developer Portfolio",

    description:
      "A modern, terminal-inspired developer portfolio built with a modular architecture, reusable components and automated static deployment.",

    category: "personal",
    status: "production",

    featured: true,

    repositoryUrl:
      "https://github.com/digrous/digrous.github.io",

    liveUrl:
      "https://digrous.github.io",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GitHub Actions",
      "GitHub Pages",
    ],

    highlights: [
      "Reusable component architecture",
      "Type-safe data structures",
      "Data-driven content",
      "Responsive design",
      "Automated CI/CD pipeline",
      "Static site generation",
      "Open Graph and social media integration",
    ],
  },
]; 
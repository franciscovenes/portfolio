import { nanoid } from "nanoid";
import type { Skill } from "./constants";

export type ProjectData = {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  skills: Skill[];
  gitHubUrl: string | null;
  url: string | null;
};

export const projectsData: ProjectData[] = [
  {
    id: nanoid(),
    title: "Crafts-inventory",
    imageUrl: "./assets/crafts-inventory.svg",
    description:
      "Web application designed to simplify the management of inventory by a group of artisans",
    skills: ["html", "css", "typescript", "react", "supabase", "postgresql"],
    gitHubUrl: "https://github.com/franciscovenes/crafts-inventory",
    url: "https://crafts-inventory.franciscovenes.com/",
  },
  {
    id: nanoid(),
    title: "UDCB Website",
    imageUrl: "./assets/udcb.png",
    description:
      "Website for local non-profit association Unidos em Defesa de Covas do Barroso. Includes Strapi CMS backend",
    skills: [
      "html",
      "css",
      "typescript",
      "nextjs",
      "postgresql",
      "strapi",
      "nginx",
      "nodejs",
    ],
    gitHubUrl: null,
    url: "https://udcb.pt",
  },
  {
    id: nanoid(),
    title: "Work it out!",
    imageUrl: "./assets/work-it-out.png",
    description:
      "A simple workout application for managing and following exercise routines.",
    skills: ["html", "css", "javascript", "nodejs", "nginx"],
    gitHubUrl: "https://github.com/franciscovenes/work-it-out",
    url: "https://work-it-out.franciscovenes.com",
  },
  {
    id: nanoid(),
    title: "Rincón del Pancho",
    imageUrl: "./assets/rincon-del-pancho.jpg",
    description:
      "Simulation of a restaurant ordering app (Solo Project from Scrimba's Frontend Developer career path)",
    skills: ["html", "css", "javascript", "react"],
    gitHubUrl: "https://github.com/franciscovenes/restaurant-order-app",
    url: "https://rincon-del-pancho.netlify.app/",
  },
];

import type { IconType } from "react-icons";
import { FaHtml5, FaCss3, FaJs, FaReact, FaSass } from "react-icons/fa";

import {
  SiStrapi,
  SiNextdotjs,
  SiPostgresql,
  SiTypescript,
  SiNginx,
  SiNodedotjs,
  SiSupabase,
} from "react-icons/si";

export const SKILLS_TO_TITLES = {
  html: { title: "HTML", icon: FaHtml5 },
  css: { title: "CSS", icon: FaCss3 },
  sass: { title: "Sass", icon: FaSass },
  javascript: { title: "JavaScript", icon: FaJs },
  typescript: { title: "TypeScript", icon: SiTypescript },
  react: { title: "React", icon: FaReact },
  nextjs: { title: "Next.js", icon: SiNextdotjs },
  nodejs: { title: "Node.js", icon: SiNodedotjs },
  postgresql: { title: "PostgreSQL", icon: SiPostgresql },
  supabase: { title: "Supabase", icon: SiSupabase },
  strapi: { title: "Strapi", icon: SiStrapi },
  nginx: { title: "nginx", icon: SiNginx },
} as const satisfies Record<
  string,
  {
    title: string;
    icon: IconType;
  }
>;

type SkillsToTitles = typeof SKILLS_TO_TITLES;
export type Skill = keyof SkillsToTitles;

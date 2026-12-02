export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end",
    items: ["React · Next.js · Redux", "TypeScript · JavaScript", "Angular", "Tailwind · HTML · CSS"],
  },
  {
    title: "Back-end",
    items: ["NestJS · Node.js · Express", "Python · FastAPI", "Django · Flask", "REST APIs · WebSockets"],
  },
  {
    title: "Bases de datos",
    items: ["PostgreSQL · MySQL", "MongoDB", "Prisma · TypeORM", "Mongoose · SQLAlchemy"],
  },
  {
    title: "Herramientas y trabajo en equipo",
    items: [
      "AWS EC2 · Cron Jobs · Webhooks",
      "Git · GitHub · Pull Requests",
      "Scrum · Code review",
      "Jira · Trello · Figma",
    ],
  },
];

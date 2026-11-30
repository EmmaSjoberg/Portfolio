export type Project = {
  id: string;
  title: string;
  tags: string[];
  art: string;
};

export const projectData: Project[] = [
  {
    id: "vehicle",
    title: "Vehicle Monitoring",
    tags: [
      "ASP.NET Core",
      "MongoDB",
      "Dashboards",
      "Requirements Analysis",
      "Data Visualization",
      "Testing",
    ],
    art: "art-vehicle",
  },
  {
    id: "stillia",
    title: "Stillia",
    tags: [
      "Android",
      "Kotlin",
      "UX/UI",
      "User Research",
      "Product Development",
      "Prototyping",
    ],
    art: "art-stillia",
  },
  {
    id: "sentinel",
    title: "Sentinel",
    tags: ["Python", "SQLite", "Cybersecurity", "Testing", "Docker", "CI"],
    art: "art-sentinel",
  },
];

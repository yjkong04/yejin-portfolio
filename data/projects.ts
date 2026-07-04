export type ProjectTag = "ML" | "Biomedical" | "Data" | "Social" | "Tools";

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  description: string;
  tags: ProjectTag[];
  year: number;
  githubUrl?: string;
  liveUrl?: string;
  writeupUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "gbrain",
    title: "gbrain",
    blurb: "A personal knowledge brain CLI backed by Postgres-native RAG.",
    description:
      "Bun + TypeScript CLI I use daily. Ingests notes, papers, and conversations into Postgres with pgvector, then answers questions across them. Built because Notion+ChatGPT wasn't enough.",
    tags: ["Tools", "ML"],
    year: 2026,
    githubUrl: "https://github.com/yjkong04/gbrain",
  },
  {
    slug: "placeholder-biomedical-ml",
    title: "Biomedical ML project (placeholder)",
    blurb: "Replace with your first real biomedical ML project.",
    description:
      "Short paragraph describing the problem, the dataset, the model choice, and one result recruiters would find interesting. Keep it under 3 sentences.",
    tags: ["ML", "Biomedical"],
    year: 2026,
  },
  {
    slug: "placeholder-data-viz",
    title: "Data project (placeholder)",
    blurb: "Replace with a data / analysis project.",
    description:
      "Something quantitative — an EDA, a dashboard, a statistical study. Say what the question was and what the answer looked like.",
    tags: ["Data"],
    year: 2026,
  },
  {
    slug: "placeholder-sociology",
    title: "Sociology project (placeholder)",
    blurb: "Replace with a sociology / social-science piece.",
    description:
      "A paper, essay, or applied project from the sociology side. Signals the dual-discipline story to recruiters who value it.",
    tags: ["Social"],
    year: 2026,
  },
];

export const allTags: ProjectTag[] = ["ML", "Biomedical", "Data", "Social", "Tools"];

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

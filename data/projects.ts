export type ProjectTag = "ML" | "Biomedical" | "Data";

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  description: string;
  tags: ProjectTag[];
  year: number;
  status?: "in progress";
  githubUrl?: string;
  liveUrl?: string;
  writeupUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "kramer-classifier",
    title: "Neonatal Jaundice Severity Classifier",
    blurb:
      "Transfer learning for clinical Kramer-zone staging, with a fairness audit baked in.",
    description:
      "ResNet50 trained on HAM10000 for 7-class neonatal jaundice staging. The accuracy number (72.4%) isn't what I'm proud of. What surrounds it is: leakage-safe evaluation via lesion-level deduplication, a brightness-binned fairness audit, calibration analysis (ECE 0.083, reliability diagrams), and temperature scaling to make the accuracy-vs-recall tradeoff legible. Minority-class recall improved 2-9x over the unweighted baseline.",
    tags: ["ML", "Biomedical"],
    year: 2026,
    githubUrl:
      "https://github.com/yjkong04/neonatal-ml-learning/tree/main/projects/kramer-classifier",
  },
  {
    slug: "ophthalmic-pipeline",
    title: "Ophthalmic Imaging Data Pipeline",
    blurb: "IEC 62304-aligned data infrastructure for reproducible ML in ophthalmic imaging.",
    description:
      "A Dagster-orchestrated pipeline to ingest, validate, and version ophthalmic imaging datasets. IEC 62304-aligned lineage tracking, automated quality checks, and data drift detection for reproducible ML training. My grandparents are both ophthalmologists. I'm building this in their domain, which makes the correctness constraints feel personal.",
    tags: ["Data", "Biomedical"],
    year: 2026,
    status: "in progress",
  },
  {
    slug: "neovault-database",
    title: "NeoVault",
    blurb: "A public, reusable data layer for neonatal ML research.",
    description:
      "Python-based dataset assembly for neonatal research. The goal is a clean, well-documented open-access dataset that other researchers and ML engineers can build on without redoing the data engineering from scratch.",
    tags: ["Data", "Biomedical"],
    year: 2026,
    githubUrl: "https://github.com/yjkong04/neovault-database",
  },
];

export const allTags: ProjectTag[] = ["ML", "Biomedical", "Data"];

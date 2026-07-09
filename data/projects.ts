export type ProjectTag = "ML" | "Biomedical" | "Data";

export type CaseStudySection = {
  heading: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  description: string;
  tags: ProjectTag[];
  year: number;
  status?: "in progress";
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  writeupUrl?: string;
  caseStudy?: {
    problem: string;
    sections: CaseStudySection[];
    reflection?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "kramer-classifier",
    title: "Neonatal Jaundice Severity Classifier",
    blurb: "Transfer learning for Kramer-zone staging, with a fairness audit baked in.",
    description:
      "ResNet50 on HAM10000 for 7-class neonatal jaundice staging. The accuracy number (72.4%) isn't what I'm proud of. What surrounds it is: leakage-safe evaluation, a brightness-binned fairness audit, calibration analysis, and temperature scaling to make the tradeoff legible.",
    tags: ["ML", "Biomedical"],
    year: 2026,
    githubUrl:
      "https://github.com/yjkong04/neonatal-ml-learning/tree/main/projects/kramer-classifier",
    caseStudy: {
      problem:
        "Neonatal jaundice is diagnosed visually using the Kramer method, which zones yellowing of the skin from head to feet to estimate bilirubin levels. In under-resourced settings this is done by eye, which is inconsistent and slow. I wanted to build a model that could automate the staging from a photo. The clinical stakes are real: untreated jaundice causes permanent brain damage.",
      sections: [
        {
          heading: "Why HAM10000, and what that choice costs you",
          body:
            "HAM10000 is a dermoscopy dataset for skin lesion classification — it's not a neonatal jaundice dataset. I used it as a proxy because it's the best publicly available dataset with diverse skin tones and controlled imaging conditions. That's an important limitation to name clearly: a model trained on adult skin lesion photos, applied to neonatal jaundice staging, is doing real domain transfer. The evaluation numbers have to be understood in that context.",
        },
        {
          heading: "The decision that mattered most: leakage-safe evaluation",
          body:
            "HAM10000 has multiple images of the same lesion taken at different angles. If you do a naive train/test split by image, the same patient's lesion ends up in both sets — the model memorizes patients, not patterns. I did lesion-level deduplication so that no patient appears in both train and test. This is boring to implement and easy to skip, but it's the difference between a useful evaluation and a misleading one.",
        },
        {
          heading: "The fairness audit: brightness as a proxy for who gets left behind",
          body:
            "I didn't have demographic labels in the dataset, so I used image brightness as a proxy for skin tone variation. The audit found that model performance was significantly correlated with brightness — which means the model would be less reliable in images taken in low-light or under-resourced clinical environments. That's not a random failure mode. It's the exact population that would benefit most from an automated tool. I documented this explicitly rather than treating it as a footnote.",
        },
        {
          heading: "Calibration: making the accuracy-recall tradeoff legible",
          body:
            "A classification model in a clinical context shouldn't just be evaluated on accuracy. I ran calibration analysis (ECE 0.083, reliability diagrams) and temperature scaling so that the model's confidence scores could be taken seriously — a probability output of 0.7 should mean 70% of predictions at that confidence level are correct. Minority-class recall improved 2-9x over the unweighted baseline with class-weighted training.",
        },
      ],
      reflection:
        "The thing I'd do differently: I'd start with the fairness audit framing before touching the model architecture. I designed the eval pipeline first and added the fairness analysis later. The right order is the reverse: decide what failure modes matter, then design the eval to surface them.",
    },
  },
  {
    slug: "ophthalmic-pipeline",
    title: "Ophthalmic Imaging Data Pipeline",
    blurb: "IEC 62304-aligned data infrastructure for reproducible ML in ophthalmic imaging.",
    description:
      "A Dagster-orchestrated pipeline to ingest, validate, and version ophthalmic imaging datasets. IEC 62304-aligned lineage tracking, automated quality checks, and data drift detection for reproducible ML training. My grandparents are both ophthalmologists. I'm building this in their domain.",
    tags: ["Data", "Biomedical"],
    year: 2026,
    status: "in progress",
    caseStudy: {
      problem:
        "ML training reproducibility in medical imaging is broken at the data layer. Most pipelines treat datasets as static files you download once. They don't version the data, don't track preprocessing decisions, and don't detect when the data distribution shifts between training runs. For a medical device, that's not a technical debt problem — it's a regulatory one. IEC 62304 requires documented change management for software in medical devices, and unversioned training data is a gap auditors will find.",
      sections: [
        {
          heading: "Why Dagster",
          body:
            "Dagster has native asset tracking — each step of a pipeline produces a named, versioned asset with a documented lineage. That maps cleanly onto what IEC 62304 expects from software change management: you can show an auditor exactly what data went into a training run, what preprocessing was applied, and what changed between versions. Airflow has more adoption in the industry, but it treats pipelines as workflows, not as data asset graphs. That distinction matters when you're trying to satisfy a regulatory requirement.",
        },
        {
          heading: "Quality checks that aren't just schema validation",
          body:
            "Most data pipelines validate that columns exist and types are correct. That's necessary but not sufficient for medical imaging. I'm building checks for image-level quality: blur detection, underexposure, artifact detection, and distribution shift between training and inference sets. The goal is to catch data quality problems before they become model performance problems, not after.",
        },
        {
          heading: "The personal dimension",
          body:
            "My grandparents are both ophthalmologists. I grew up watching them work through diagnostic decisions with limited imaging infrastructure. Building data infrastructure that could support better ophthalmic ML — including tools they might eventually use — makes the correctness requirements feel personal in a way that keeps me honest about what I'm cutting corners on.",
        },
      ],
      reflection:
        "This is in progress. The hardest part so far has been writing quality checks that are specific enough to catch real problems but not so specific that they flag everything. Threshold-setting for image quality metrics turns out to be a judgment call that deserves more attention than I initially gave it.",
    },
  },
];

export const allTags: ProjectTag[] = ["ML", "Biomedical", "Data"];

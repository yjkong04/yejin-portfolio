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
    slug: "central-dogma",
    title: "Central Dogma",
    blurb:
      "Multimodal RAG over scientific papers. Every claim points at a passage or a figure.",
    description:
      "Answers questions over life-sciences papers by retrieving text and figures together, then cites the passage or figure behind each claim. A viewer highlights that evidence in the paper. The live demo runs on a PubMed Central set.",
    tags: ["ML", "Biomedical"],
    year: 2026,
    githubUrl: "https://github.com/yjkong04/central-dogma",
    liveUrl: "https://d3kt4p4m7xhc46.cloudfront.net",
    caseStudy: {
      problem:
        "Text-only RAG drops the figures. In a paper, a result often lives in a figure, and the method that explains it lives somewhere else. If the model never sees the figure, it skips the question or invents an answer. I wanted retrieval across both, and an answer that refuses when the corpus does not support the claim.",
      sections: [
        {
          heading: "Hybrid retrieval instead of a bigger prompt",
          body:
            "Stuffing a whole paper into the context window does not scale, and it still treats figures as optional. Text chunks and figure records are embedded separately, top-k comes back from each, and those hits are assembled into one window. Adding a paper is an ingest problem, not a retraining problem.",
        },
        {
          heading: "The citation is the point",
          body:
            "The generator has to cite a specific passage or figure, and the viewer highlights that source when you select the claim. I score citation precision and recall, groundedness, and refusal on questions the corpus cannot answer. A fluent paragraph with no citation counts as a miss.",
        },
        {
          heading: "What is still unfinished",
          body:
            "Scanned PDFs and figures with weak captions are the hard cases. The path that ingests an arbitrary PDF (layout, OCR, async upload) is still in progress. The live demo stays on a curated PubMed Central set, where the figures and captions are clean enough to test the idea honestly.",
        },
      ],
      reflection:
        "I would have built the refusal set before tuning retrieval. It is easy to make answers look better by letting the model guess. The eval only stays honest if declining to answer is a scored outcome.",
    },
  },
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
    slug: "document-intelligence",
    title: "Document Intelligence Pipeline",
    blurb: "End-to-end structured data extraction from mortgage PDFs: OCR, NLP, RAG, and a CV-based classifier.",
    description:
      "Built at Outamation during a document intelligence externship. An end-to-end pipeline to extract structured fields from heterogeneous mortgage PDFs using OCR, NLP, and a RAG pipeline with LlamaIndex and open-source LLMs. Separately, a document classification interface using PyMuPDF and regex for cases where structure is consistent enough to not need a language model.",
    tags: ["ML", "Data"],
    year: 2025,
    caseStudy: {
      problem:
        "Mortgage processing involves hundreds of document types — applications, disclosures, appraisals, title reports — each with different layouts and field naming conventions. Manual data entry is slow and error-prone. The goal was a pipeline that could ingest an arbitrary mortgage PDF and return structured JSON fields that downstream systems could consume. The hard part isn't extraction, it's that the documents have no consistent structure.",
      sections: [
        {
          heading: "Why RAG, not fine-tuning",
          body:
            "The first design question was whether to fine-tune a small LLM to extract fields or to use a RAG pipeline that retrieves relevant chunks before prompting. Fine-tuning would have required labeled training data we didn't have and would have produced a model coupled to the document formats we'd seen. RAG with LlamaIndex gave us a schema-flexible pipeline: we define the fields we want to extract in the prompt, and the retriever finds the relevant passages. New document types don't require retraining — they require adding examples to the index.",
        },
        {
          heading: "The classification problem is different from the extraction problem",
          body:
            "Before you can extract fields, you need to know what type of document you're looking at — a 1003 loan application has different fields than a title commitment. I built a separate classification interface using PyMuPDF with a CV and regex approach rather than running every document through the LLM. Many mortgage documents have consistent visual structure (headers, form fields at known positions) that pattern matching handles faster and more reliably than a language model. The LLM path is the fallback for documents that don't match known templates.",
        },
        {
          heading: "Where the pipeline actually breaks",
          body:
            "The failure modes that mattered weren't the ones I expected. Scanned PDFs with poor OCR quality degraded extraction significantly — the LLM was getting garbage tokens as context. Handwritten annotations on printed forms were the worst case. I added a pre-processing step to flag low-confidence OCR pages for human review rather than silently passing bad text to the extraction layer. Silent failures in a document intelligence pipeline are worse than explicit failures because they produce plausible-looking wrong output.",
        },
      ],
      reflection:
        "The right mental model for this type of pipeline is not 'what can the LLM extract' but 'where should the LLM not be involved at all.' The classification layer being regex-based isn't a compromise — it's a better design for the problem. I'd apply that framing earlier next time.",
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

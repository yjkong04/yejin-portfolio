export const profile = {
  name: "Yejin Kong",
  tagline: "Working at the intersection of biological data and social systems.",
  bio: [
    "I study Genome Biology and Sociology at UofT (class of '27). The combination is on purpose: genome bio taught me to build the models, sociology taught me to ask who those models leave out.",
    "Right now I do applied ML at a medical device startup, where fairness audits and 510(k) rigor aren't separate concerns from the modeling — they are the modeling. I'd like to keep working at that intersection after I graduate.",
  ],
  location: "Toronto, ON",
  email: "yejin.kong@mail.utoronto.ca",
  githubUrl: "https://github.com/yjkong04",
  linkedinUrl: "https://www.linkedin.com/in/yejin-kong",
  resumeUrl: "/resume.pdf",
} as const;

export type Profile = typeof profile;

export const profile = {
  name: "Yejin Kong",
  tagline: "Working at the intersection of biological data and social systems.",
  bio: [
    "I study Genome Biology and Sociology at UofT (class of '27). The combination is on purpose: genome bio taught me to build the models, sociology taught me to ask who those models leave out.",
    "Right now I do applied ML and operations at a healthtech company. I would like to keep working at that intersection after I graduate.",
  ],
  location: "Toronto, ON",
  email: "yejin.kong@mail.utoronto.ca",
  githubUrl: "https://github.com/yjkong04",
  linkedinUrl: "https://www.linkedin.com/in/yejin-kong",
  // resumeUrl will be re-added when an updated PDF is ready.
} as const;

export type Profile = typeof profile;

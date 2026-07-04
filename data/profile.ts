export const profile = {
  name: "Yejin Kong",
  tagline: "Working at the intersection of biological data and social systems.",
  bio: [
    "I'm an undergrad at the University of Toronto studying Genome Biology and Sociology (Class of 2027). I care about how biological data gets used — and by whom.",
    "My work lives in two places: machine learning on biomedical datasets, and thinking sociologically about who those models serve. I'm building things I'd want to actually use, and looking for roles where those two threads meet.",
  ],
  location: "Toronto, ON",
  email: "yejin.kong.1118@gmail.com",
  githubUrl: "https://github.com/yjkong04",
  linkedinUrl: "https://www.linkedin.com/in/yejinkong/",
  resumeUrl: "/resume.pdf",
} as const;

export type Profile = typeof profile;

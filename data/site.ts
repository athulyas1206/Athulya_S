export const site = {
  name: "Athulya",
  title: "AI & Data Science graduate",
  focus: ["Generative AI", "AI engineering", "Backend development"],

  // Put your photo in public/images/me/ and change src to
  // "/images/me/your-file-name.jpg". Leave it as null to show a placeholder.
  photo: {
    src: null as string | null,
    alt: "TODO: describe your photo in a few words",
    caption: "Somewhere between curiosity and code. ✨",
  },

  hero: {
    greeting: "Hey, I'm Athulya!",
    intro:
      "I'm an AI & Data Science graduate who enjoys figuring out how things work, building things, and exploring where AI can take me.",
  },

  footer: {
    closing: "TODO: a small personal closing line",
  },

  about: {
  heading: "A little about me",
  note: "the short version",
  blocks: [
    {
      label: "How it started",
      text: "Coming from a biology background, I started my journey in AI & Data Science with little knowledge of what computer science had to offer. I was nervous at first, but my love for puzzles and problem-solving gradually turned into a passion for coding.",
    },
    {
      label: "What I enjoy",
      text: "I enjoy coding, building things, experimenting with new technologies, and exploring how AI can turn ideas into something useful.",
    },
    {
      label: "Lately",
      text: "Currently exploring Generative AI, building projects, and learning how to create practical AI-powered applications.",
    },
  ],
  details: [
    "Biology background, tech journey",
    "Puzzle & problem-solving enthusiast",
    "Always experimenting and building",
  ],
},

  contact: {
    email: "athulyas1206@gmail.com",
    phone: "8848248435",
    linkedin: "https://www.linkedin.com/in/athulyasofficial/",
    github: "https://github.com/athulyas1206",
  },

  nav: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Education", href: "/#education" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Research", href: "/#research" },
    { label: "Journal", href: "/#journal" },
    { label: "Contact", href: "/#contact" },
  ],
};
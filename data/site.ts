export const site = {
  name: "Athulya",
  title: "AI & Data Science graduate",
  focus: ["Generative AI", "AI engineering", "Backend development"],

  // Put your photo in public/images/me/ and change src to
  // "/images/me/your-file-name.jpg". Leave it as null to show a placeholder.
  photo: {
    src: null as string | null,
    alt: "TODO: describe your photo in a few words",
    caption: "TODO: a short caption, like a note you'd write under a print",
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
        text: "TODO: what pulled you towards AI and data science? Rough and messy is fine.",
      },
      {
        label: "What I enjoy",
        text: "TODO: what do you enjoy learning or building? (generative AI, backend, ML, practical projects?)",
      },
      {
        label: "Lately",
        text: "TODO: what are you exploring right now?",
      },
    ],
    // Small personal details. Only add real ones.
    details: ["TODO: a small real detail about you"],
  },

  contact: {
    email: "TODO: your email",
    phone: "TODO: your phone",
    linkedin: "TODO: your LinkedIn URL",
    github: "TODO: your GitHub URL",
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
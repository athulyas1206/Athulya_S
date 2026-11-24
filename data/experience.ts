export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  overview: string;
  responsibilities: string[];
  tech: string[];
  learned: string;
};

// Newest first. Only write what is true.
export const experience: ExperienceItem[] = [
  {
    company: "TODO: Company name",
    role: "TODO: your role",
    duration: "TODO: dates",
    overview: "TODO: two sentences on what this was about.",
    responsibilities: ["TODO: something you actually did", "TODO: another one"],
    tech: ["TODO: tool"],
    learned: "TODO: what this experience taught you, in your own words.",
  },
];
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
    company: "EY GDS",
    role: "Associate Consultant",
    duration: "Aug 10th 2026 - Present",
    overview: "Working in the Oracle and data ecosystem, gaining exposure to enterprise applications, reporting, analytics, and data-related workflows. Exploring how enterprise data and emerging AI technologies can be used to solve real-world business problems.",
  responsibilities: [
    "Exploring Oracle Fusion Data Intelligence (FDI) and enterprise analytics",
    "Learning enterprise data workflows, reporting, and data integration concepts",
    "Working with Oracle ecosystem technologies and understanding business requirements"
  ],
  tech: [
    "Oracle Fusion",
    "Oracle FDI",
    "SQL",
    "Data Analytics"
  ],
  learned: "This experience is helping me understand how technology works in enterprise environments, how business data flows across systems, and how data and AI can be applied to solve practical problems."
},
];
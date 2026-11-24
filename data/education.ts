export type EducationItem = {
  institution: string;
  qualification: string;
  years: string;
  description: string;
  achievements?: string[];
  photo?: { src: string; alt: string };
};

// Oldest first. Delete or add entries as needed.
export const education: EducationItem[] = [
  {
    institution: "TODO: School name",
    qualification: "TODO: what you studied / level",
    years: "TODO: years",
    description: "TODO: one or two lines about this time.",
    achievements: [],
    // photo: { src: "/images/education/school.jpg", alt: "TODO: describe the photo" },
  },
  {
    institution: "TODO: Next institution (delete this block if not needed)",
    qualification: "TODO: qualification",
    years: "TODO: years",
    description: "TODO: one or two lines.",
    achievements: [],
  },
  {
    institution: "TODO: College / University name",
    qualification: "TODO: your degree (AI & Data Science)",
    years: "TODO: years",
    description: "TODO: one or two lines.",
    achievements: ["TODO: only add real achievements, or delete this line"],
  },
];
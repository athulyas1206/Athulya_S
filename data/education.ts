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
    institution: "Kendriya Vidyalya Port Trust Cochin",
    qualification: "10th Standard",
    years: "2020",
    description: "TODO: one or two lines about this time.",
    achievements: [],
    // photo: { src: "/images/education/school.jpg", alt: "TODO: describe the photo" },
  },
  {
    institution: "Kendriya Vidyalya Port Trust Cochin",
    qualification: "12th Standard",
    years: "2022",
    description: "TODO: one or two lines.",
    achievements: [],
  },
  {
    institution: "Muthoot Institute of Technology & Science",
    qualification: "B.Tech in AI & Data Science",
    years: "2022-2026",
    description: "TODO: one or two lines.",
    achievements: ["TODO: only add real achievements, or delete this line"],
  },
];
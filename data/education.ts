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
    description: "92.6%",
    achievements: [],
    // photo: { src: "/images/education/school.jpg", alt: "TODO: describe the photo" },
  },
  {
    institution: "Kendriya Vidyalya Port Trust Cochin",
    qualification: "12th Standard",
    years: "2022",
    description: "92%",
    achievements: [],
  },
  {
    institution: "Muthoot Institute of Technology & Science",
    qualification: "B.Tech in AI & Data Science",
    years: "2022-2026",
    description: "CGPA: 8.93",
    achievements: [
    "1st Prize at PRAKALP for COGNI-DECODE",
    "Research Paper Accepted at an International Conference",
    "Technical Community: IEEE involvement",
    "Community Service: NSS volunteering"
  ],
  },
];
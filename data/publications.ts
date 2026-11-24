export type Publication = {
  title: string;
  authors: string;
  venue: string;
  date: string;
  area?: string;
  summary?: string;
  link?: string; // DOI or paper URL
  relatedProject?: string; // a project slug, e.g. "project-one"
  award?: string;
};

// Leave the list empty ([]) if you have nothing to show yet.
export const publications: Publication[] = [
  {
    title: "TODO: Paper title",
    authors: "TODO: Author names",
    venue: "TODO: Journal or conference",
    date: "TODO: date",
    area: "TODO: research area",
    summary: "TODO: a short summary of the paper.",
    link: "",
    relatedProject: "",
    award: "",
  },
];
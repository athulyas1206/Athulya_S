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
    title: "Mudragyaan: Real-Time Bharatanatyam Mudra Recognition System",
    authors: "Alisha Mary Shibu, Aarya M S, Athulya S, Nandana R, Anoopa S",
    venue: "2026 3rd International Conference on Trends in Engineering Systems and Technologies (ICTEST)",
    date: "16th July 2026",
    area: "Bharatanatyam, Artificial Intelligence, Mudra Recognition, Deep Learning,Convolutional Neural Network (CNN), Computer Vision",
    summary: "MudraGyan recognizes various Bharatanatyam hand getsures and display on the screen in real-time.",
    link: "https://ieeexplore.ieee.org/document/11722664",
    relatedProject: "",
    award: "",
  },
  {
    title: "A Comparative Review of EEG, fMRI, and fNIRS for Image Reconstructione",
    authors: "Alisha Mary Shibu, Aarya M S, Athulya S, Nandana R, Rija Jose",
    venue: "2026 3rd International Conference on Trends in Engineering Systems and Technologies (ICTEST)",
    date: "16th July 2026",
    area: "EEG, fMRI, fNIRS, Neural Image Reconstruction, Neuroimaging",
    summary: "This comparative review analyzes three widely used non-invasive neuroimaging techniques, namely Electroencephalography (EEG), Functional Magnetic Resonance Imaging (fMRI), and Functional Near-Infrared Spectroscopy (fNIRS), with respect to their suitability for image reconstruction tasks. ",
    link: "https://ieeexplore.ieee.org/document/11722601",
    relatedProject: "",
    award: "",
  },
];
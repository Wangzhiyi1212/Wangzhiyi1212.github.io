/*
  EDIT THIS FILE to update the website.
  Before deployment, replace every value containing "YOUR" or "your.".
*/

const profileData = {
  name: "Zhiyi Wang",
  chineseName: "王之义",
  affiliation: "HUST",
  department: "Mc-Lab",
  email: "zhiyiwang@hust.edu.cn",
  photo: "assets/profile-placeholder.svg",

  bio: [
    "My research interests lie in computer vision, 3D perception, and multimodal sensing for intelligent systems.",
  ],

  links: [
    { label: "GitHub", url: "https://github.com/Wangzhiyi1212" },
    { label: "Google Scholar", url: "" },
    { label: "ORCID", url: "" },
    { label: "Semantic Scholar", url: "" },
    { label: "CV", url: "" },
  ],

  researchInterests: [
    "Computer Vision",
    "Depth & 3D Perception",
    "Multimodal Sensing",
    "Visual–Inertial Systems",
  ],

  news: [
    {
      date: "[2026-07]",
      text: "Academic homepage launched. Publications and research updates will be added here.",
    },
    {
      date: "[Ongoing]",
      text: "Exploring learning-based depth perception and multimodal visual sensing.",
    },
  ],

  publications: [
    /*
      Add a publication using this format:
      {
        title: "Paper title",
        authors: "Zhiyi Wang, Coauthor Name",
        venue: "Conference or Journal, 2027",
        description: "One concise sentence describing the contribution.",
        image: "assets/publications/paper-name.jpg",
        links: [
          { label: "Paper", url: "https://..." },
          { label: "Code", url: "https://..." },
          { label: "Project", url: "https://..." }
        ]
      }
    */
  ],

  projects: [
    {
      title: "Depth Completion Research Code",
      description:
        "Experimental training and evaluation code for learning-based depth completion.",
      meta: "Computer Vision · Depth Perception",
      image: "",
      links: [
        { label: "Code", url: "https://github.com/Wangzhiyi1212/dev1DC" },
      ],
    },
    {
      title: "Wikidata Film KGQA",
      description:
        "A film-domain knowledge-graph question answering project based on Wikidata entities and relations.",
      meta: "Knowledge Graph · Natural Language Processing",
      image: "",
      links: [
        {
          label: "Code",
          url: "https://github.com/Wangzhiyi1212/Wikidata-kgqa-film",
        },
      ],
    },
    {
      title: "Research Code and Technical Exploration",
      description:
        "Open-source experiments and implementations related to event-based vision, visual–inertial odometry, and multimodal perception.",
      meta: "Research Repository Collection",
      image: "",
      links: [
        {
          label: "Repositories",
          url: "https://github.com/Wangzhiyi1212?tab=repositories",
        },
      ],
    },
  ],

  education: [
    {
      date: "[2025 – Present]",
      text: "Ph.D. Student, Huazhong University of Science and Technology (HUST).",
    },
  ],

  experience: [],

  awards: [],
};

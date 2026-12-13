// All of the content for Martina Di Paola's portfolio, in one place.
// Edit the values here and the site updates; nothing else needs to change.

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type PublicationStatus = "published" | "in press" | "in submission" | "preprint";

export interface Publication {
  slug: string;
  title: string;
  /** Author names as they appear in the paper. A trailing * marks equal contribution. */
  authors: string[];
  venue: string;
  year?: number;
  status: PublicationStatus;
  url?: string;
}

export interface Highlight {
  text: string;
  /** Optional sub-period, for roles that changed focus over time. */
  period?: string;
}

export interface ExperienceItem {
  slug: string;
  role: string;
  organization: string;
  /** Lab or department inside the organization. */
  unit?: string;
  location?: string;
  period: string;
  highlights: Highlight[];
}

export interface EducationItem {
  slug: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string[];
}

export interface TeachingItem {
  slug: string;
  course: string;
  institution: string;
  term: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string[];
  tech: string[];
  links: { label: string; url: string }[];
}

export interface Involvement {
  slug: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  description: string;
}

export interface CurrentWork {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  /** Shown as a small status label on the card, e.g. "In progress". */
  status: string;
  link?: string;
}

export interface Award {
  title: string;
  detail: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  credentialId?: string;
  url?: string;
}

export interface NewsItem {
  date: string; // YYYY-MM-DD
  title: string;
  description: string;
  type: "publication" | "talk" | "award" | "press" | "update";
  link?: string;
}

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export const siteConfig = {
  name: "Martina",
  fullName: "Martina Di Paola",
  title: "HCI Researcher",
  tagline: "Research on online moderation, social platforms and AI agents",
  email: "martinadipaola@kaist.ac.kr",
  affiliation: "Master's Student · Human-Computer Interaction",
  institution: "KAIST · Collaborative Social Technologies Lab",
  location: "Daejeon, South Korea",
  social: {
    github: "https://github.com/marticodes",
    linkedin: "https://www.linkedin.com/in/martina-di-paola-45b3b920b/",
  },
  bio: `I'm a Master's student in Computer Science at KAIST in Daejeon, South Korea, specializing in Human-Computer Interaction. I'm a graduate researcher in the Collaborative Social Technologies Lab. I completed my Bachelor's in Computer Science, with a double major in Business, Technology and Management, at KAIST in February 2026.

My research looks at how we build better online social spaces, including how communities moderate themselves, how platforms are designed, and how AI agents can simulate social behavior. I've studied trust and safety tooling, built social media simulations with AI agents, and worked on a system that helps moderators create and refine rules against hate speech. Right now I'm developing a simulation that improves feed algorithms through user personalization.

Outside research, I'm an Italian student in Korea who makes lifestyle videos on TikTok, mentors first-year students, and volunteers at conferences like CHI.`,
  researchAreas: [
    "Human-Computer Interaction",
    "Social Computing",
    "Online Moderation",
    "Multi-Agent Simulation",
    "AI Agents",
  ],
};

/* ------------------------------------------------------------------ */
/* Publications                                                        */
/* ------------------------------------------------------------------ */

export const publications: Publication[] = [
  {
    slug: "trust-and-safety-tooling",
    title: "Trust and Safety Tooling as a User Experience Challenge",
    authors: ["Seering, J.", "Padmakumar, B.", "Di Paola, M."],
    venue:
      "Trust, Safety, and the Internet We Share: Multistakeholder Insights. Taylor and Francis",
    year: 2025,
    status: "in press",
    url: "https://joseph.seering.org/papers/Seering_etal_TS_tooling_TSF%20Chapter_Rev2.pdf",
  },
  {
    slug: "back-to-basics",
    title:
      "Back to BaSICS: A Framework for Mapping the Design Space of User-Facing Social Media Moderation Tools",
    // * marks equal contribution
    authors: ["Padmakumar, B.*", "Di Paola, M.*", "Seering, J."],
    venue: "In submission",
    status: "in submission",
  },
  {
    slug: "metaphor-driven-design",
    title:
      "Prototyping Digital Social Spaces through Metaphor-Driven Design: Translating Spatial Concepts into an Interactive Social Simulation",
    authors: [
      "Hong, Y.",
      "Di Paola, M.",
      "Padmakumar, B.",
      "Lee, H. J.",
      "Shafiq, M.",
      "Seering, J.",
    ],
    venue: "arXiv preprint",
    year: 2025,
    status: "preprint",
    url: "https://arxiv.org/abs/2510.02759",
  },
  {
    slug: "inject-fork-compare",
    title:
      "Inject, Fork, Compare: Defining an Interaction Vocabulary for Multi-Agent Simulation Platforms",
    authors: ["Lee, H. J.", "Di Paola, M.", "Hong, Y. J.", "Nguyen, Q.-H.", "Seering, J."],
    venue: "arXiv preprint",
    year: 2025,
    status: "preprint",
    url: "https://arxiv.org/abs/2509.13712",
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experience: ExperienceItem[] = [
  {
    slug: "graduate-researcher-cstl",
    role: "Graduate Researcher",
    organization: "KAIST",
    unit: "Collaborative Social Technologies Lab",
    location: "Daejeon, South Korea",
    period: "Aug 2026 – Present",
    highlights: [
      {
        text: "Developing a social media simulation to improve feed algorithms through user personalization.",
      },
    ],
  },
  {
    slug: "research-intern-cstl",
    role: "Research Intern",
    organization: "KAIST",
    unit: "Collaborative Social Technologies Lab",
    location: "Daejeon, South Korea",
    period: "Sep 2023 – Dec 2025",
    highlights: [
      {
        period: "Sep 2023 – Sep 2024",
        text: "Researched online social platforms and moderation tools, identifying gaps in moderation practices and giving platforms insights to strengthen community management and support moderators. This led to a book chapter and a co-authored framework paper.",
      },
      {
        period: "Oct 2024 – Aug 2025",
        text: "Developed a social media simulation with AI agents, responsible for the user interface and the LLM pipeline that models user interactions.",
      },
      {
        period: "Sep 2025 – Dec 2025",
        text: "Built a hate speech database generation system to help moderators create and refine rule-based moderation approaches.",
      },
    ],
  },
  {
    slug: "research-intern-social-computing",
    role: "Research Intern",
    organization: "KAIST",
    unit: "Social Computing Lab",
    location: "Daejeon, South Korea",
    period: "Jul 2025 – Sep 2025",
    highlights: [
      {
        text: "Researched how AI can fit into workers' daily tasks, and how digital agents can raise productivity and reduce routine workload. Contributed to the design of an AI agent concept for task management, decision-making and workplace efficiency.",
      },
    ],
  },
  {
    slug: "nus-young-fellowship",
    role: "NUS Young Fellowship Program",
    organization: "National University of Singapore",
    location: "Singapore (hybrid)",
    period: "Jun 2024 – Jul 2024",
    highlights: [
      {
        text: "Analyzed the use of AI in HCI user testing and precision medicine, and improved the use of AI in PhD research.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export const education: EducationItem[] = [
  {
    slug: "kaist-masters",
    degree: "Master in Computer Science (track: Human-Computer Interaction)",
    institution: "KAIST, Korea Advanced Institute of Science and Technology",
    location: "Daejeon, South Korea",
    period: "Aug 2026 – Present",
    details: [
      "Member of the Graduate Student Council and of the Volunteering Club.",
      "Participant and organizer of the 1st KAI-MUN.",
    ],
  },
  {
    slug: "kaist-bachelors",
    degree: "Bachelor in Computer Science, double major in Business, Technology and Management",
    institution: "KAIST, Korea Advanced Institute of Science and Technology",
    location: "Daejeon, South Korea",
    period: "Aug 2021 – Feb 2026",
    details: [
      "President of Freshmen class 27.",
      "Member of KAIST International House.",
      "Student assistant in the International Office and the Facilities Management Office.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Teaching                                                            */
/* ------------------------------------------------------------------ */

export const teaching: TeachingItem[] = [
  {
    slug: "hss062-drive-to-survive",
    course: "HSS062 Humanity & Leadership III: Drive to Survive (Formula for Life)",
    institution: "KAIST",
    term: "Fall 2024",
    description:
      "Co-taught a freshman humanities course on leadership that uses Formula 1 and motorsport strategy to study decision-making, teamwork and real-life problem solving.",
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    slug: "dropapp",
    title: "DropApp",
    subtitle: "A student marketplace",
    description: [
      "Built a mobile app where students share, rent and exchange items using a coin-based system.",
      "Implemented the SQL backend with Google Cloud integration for secure, real-time transactions, and led the UI design.",
    ],
    tech: ["Flutter", "SQL", "Google Cloud"],
    links: [{ label: "GitHub", url: "https://github.com/marticodes/DropApp" }],
  },
  {
    slug: "interactiveai",
    title: "InteractiveAI",
    subtitle: "A startup concept for active learning",
    description: [
      "Designed a startup concept that turns research papers into interactive video learning experiences.",
      "Ran surveys and market research to validate user needs, and wrote a business report with market analysis, competition review and a go-to-market strategy.",
    ],
    tech: ["Market research", "Business strategy"],
    links: [
      {
        label: "Report",
        url: "https://drive.google.com/file/d/1NHRN3hU8iKPqXx8DOImZOCYTH7jEXm3E/view?usp=sharing",
      },
    ],
  },
  {
    slug: "optimizing-dialogue-systems",
    title: "Optimizing Dialogue Systems",
    subtitle: "Clustering and quality-aware training",
    description: [
      "Improved answer quality by analyzing dialogue patterns and evaluating clustering methods.",
    ],
    tech: ["Python", "HuggingFace", "Transformers"],
    links: [
      {
        label: "Report",
        url: "https://drive.google.com/file/d/1wNn86ZiVzhseic2eUTPm3TkkARgGBgXT/view?usp=sharing",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Currently working on (placeholders: edit freely)                    */
/* ------------------------------------------------------------------ */

export const currentWork: CurrentWork[] = [
  {
    slug: "current-1",
    title: "Feed algorithm simulation",
    subtitle: "Placeholder title",
    description:
      "Replace this with one or two sentences about what you are building and why it matters.",
    tags: ["AI agents", "Simulation"],
    status: "In progress",
  },
  {
    slug: "current-2",
    title: "Moderation tooling",
    subtitle: "Placeholder title",
    description:
      "Replace this with one or two sentences about the question you are exploring right now.",
    tags: ["Moderation", "HCI"],
    status: "In progress",
  },
  {
    slug: "current-3",
    title: "Another project",
    subtitle: "Placeholder title",
    description:
      "Replace this with a short description of something else on your desk.",
    tags: ["Research"],
    status: "Starting soon",
  },
];

/* ------------------------------------------------------------------ */
/* Extra-curricular and volunteering                                   */
/* ------------------------------------------------------------------ */

export const involvement: Involvement[] = [
  {
    slug: "igsc",
    role: "Member of IGSC (International Graduate Student Council)",
    organization: "KAIST Graduate Student Council",
    location: "Daejeon, South Korea",
    period: "Sep 2026 – Present",
    description: "Member of the International branch of the Graduate Student Council, working on Event and PR.",
  },
  {
    slug: "tiktok",
    role: "Social Media Content Creator",
    organization: "TikTok",
    location: "Online",
    period: "May 2016 – Present",
    description:
      "Create lifestyle videos as an Italian student in Korea, with an audience of 50k followers and 2.4M likes.",
  },
  {
    slug: "freshman-mentor",
    role: "Freshman Student Mentor",
    organization: "KAIST",
    location: "Daejeon, South Korea",
    period: "Fall 2024, Fall 2025",
    description:
      "Mentored first-year students to support their academic transition and adaptation to life in Korea.",
  },
  {
    slug: "chi-volunteer",
    role: "CHI Student Volunteer",
    organization: "ACM CHI",
    location: "Yokohama, Japan",
    period: "Apr 2025 – May 2025",
    description: "Assisted with workshop coordination, paper sessions and attendee support.",
  },
  {
    slug: "uclg-ambassador",
    role: "Ambassador",
    organization: "United Cities and Local Governments (UCLG)",
    location: "Daejeon Convention Center, Daejeon, South Korea",
    period: "Jun 2022 – Oct 2022",
    description:
      "Managed the team during convention activities, promoting the event via social networks and offline.",
  },
];

/* ------------------------------------------------------------------ */
/* Awards and certificates                                             */
/* ------------------------------------------------------------------ */

export const awards: Award[] = [
  {
    title: "KAIST Undergraduate Scholarship",
    detail: "Full tuition fee and a 16,800,000 KRW stipend (11,430 USD).",
  },
  {
    title: "KAIST Color Your Year Project Award",
    detail: "Second Prize (Question Track) for a first-year self-directed research project.",
  },
];

export const certificates: Certificate[] = [
  {
    title: "SBR - Investigator/Researcher Credential",
    issuer: "CITI Program",
    credentialId: "60344472",
    url: "https://www.citiprogram.org/verify/?w6250484e-e51a-44cd-b621-ca1683f2e6ab-60344472",
  },
  {
    title: "Introduction to Front-End Development Credential",
    issuer: "Meta",
    url: "https://coursera.org/verify/FFVKU4P2CYF3",
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skills = {
  programming: ["Python", "JavaScript", "Flutter", "SQL", "HTML/CSS"],
  techStack: ["Firebase/Firestore", "Postman", "Git", "GCS", "Docker"],
  designAndTools: ["Figma", "Illustrator", "Photoshop", "After Effects"],
  languages: [
    { name: "Italian", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Korean", level: "Intermediate" },
    { name: "Dutch" },
    { name: "French" },
  ],
};

/* ------------------------------------------------------------------ */
/* News (empty for now; add items here and they show up newest first)  */
/* ------------------------------------------------------------------ */

export const newsItems: NewsItem[] = [
  // PLACEHOLDERS: replace with your real upcoming events.
  {
    date: "2026-12-10",
    title: "Upcoming talk: replace me",
    description:
      "A short line about what you will present, where, and who it is for.",
    type: "talk",
  },
  {
    date: "2026-11-30",
    title: "Paper submission: replace me",
    description:
      "Something you are submitting or finishing soon. Add a link if there is one.",
    type: "publication",
  },
  {
    date: "2026-11-15",
    title: "News item: replace me",
    description: "Awards, press, new roles, anything worth announcing.",
    type: "update",
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getPublication(slug: string): Publication | undefined {
  return publications.find((p) => p.slug === slug);
}

export function getSortedNews(): NewsItem[] {
  return [...newsItems].sort((a, b) => b.date.localeCompare(a.date));
}
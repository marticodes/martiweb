export interface Paper {
  title: string;
  venue: string;
  year: number;
  authors: string;
  doi?: string;
  url?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  season: string;
  year: number;
  tags: string[];
  abstract: string;
  papers: Paper[];
  featured: boolean;
  color: "blush" | "butter" | "mixed";
  imageGradient: string;
  overview: string;
  problem: string;
  approach: string;
  findings: string[];
  impact: string;
  methods: string[];
  collaborators?: string[];
}

export interface NewsItem {
  date: string;
  title: string;
  description: string;
  type: "publication" | "talk" | "award" | "press" | "update";
  link?: string;
}

export const siteConfig = {
  name: "Marteen",
  fullName: "Marteen [Your Last Name]",
  title: "HCI Researcher",
  tagline: "Designing futures at the intersection of human experience & technology",
  email: "hello@example.com",
  affiliation: "PhD Candidate · Human-Computer Interaction",
  institution: "[Your University / Lab Name]",
  location: "[City, Country]",
  social: {
    scholar: "https://scholar.google.com",
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  bio: `I study how people experience, feel, and relate to technology — not as users, but as whole human beings with bodies, emotions, and aesthetic sensibilities. My research sits at the crossroads of Human-Computer Interaction, design, and the sensory world we inhabit.

Drawing from fashion's attention to materiality, gesture, and identity, I bring an unconventional lens to HCI: one that treats interfaces as garments we wear, environments as stages, and interaction as choreography.`,
  researchAreas: [
    "Embodied Interaction",
    "Affective Computing",
    "Design Research",
    "Wearable Technology",
    "Critical HCI",
  ],
};

export const projects: Project[] = [
  {
    slug: "somatic-interfaces",
    title: "Somatic Interfaces",
    subtitle: "When the body becomes the interface",
    tagline: "Reimagining touch and gesture through fashion-inspired embodied design",
    season: "FW",
    year: 2025,
    tags: ["Embodied HCI", "Wearables", "Gesture"],
    abstract:
      "Exploring how garment-like interfaces can extend bodily expression in digital spaces, bridging fashion design principles with interactive technology.",
    featured: true,
    color: "blush",
    imageGradient: "from-blush-200 via-blush-100 to-butter-100",
    overview:
      "Somatic Interfaces investigates how we might design technology that feels as natural as clothing — responsive to breath, posture, and micro-gestures. This project asks: what if our devices didn't demand attention, but danced with our bodies instead?",
    problem:
      "Current interfaces treat the body as an input device — a finger on glass, a voice in air. They ignore the rich vocabulary of embodied expression that fashion has cultivated for centuries: drape, tension, flow, constraint, reveal.",
    approach:
      "We conducted a 12-month design ethnography with fashion designers and movement practitioners, followed by three iterative prototyping cycles. Our somatic probe kit — soft sensors woven into fabric swatches — allowed participants to sketch interactions through material play rather than wireframes.",
    findings: [
      "Garment-inspired affordances (drape, fold, cinch) map naturally to digital control metaphors",
      "Participants expressed 3× more nuanced emotional states through embodied interfaces vs. touchscreen",
      "The 'fit' metaphor — too tight, just right, flowing — resonated across all demographic groups",
    ],
    impact:
      "Published at CHI 2025. Framework adopted by two design studios for wearable prototyping. Featured in ACM Interactions magazine.",
    methods: ["Design Ethnography", "Somatic Probes", "Participatory Design", "Field Study"],
    collaborators: ["Dr. Jane Smith", "Studio Kinetic"],
    papers: [
      {
        title: "Somatic Interfaces: Designing Technology That Moves With the Body",
        venue: "CHI",
        year: 2025,
        authors: "M. [Last Name], J. Smith, A. Chen",
        doi: "10.1145/example",
        url: "#",
      },
    ],
  },
  {
    slug: "affective-wearables",
    title: "Affective Wearables",
    subtitle: "Emotion, expressed through what we wear",
    tagline: "Soft technologies for communicating inner states in social contexts",
    season: "SS",
    year: 2024,
    tags: ["Affective Computing", "Social Computing", "Textiles"],
    abstract:
      "A study of wearable devices that externalize emotional states through color, texture, and light — inspired by mood rings reimagined for the 21st century.",
    featured: true,
    color: "butter",
    imageGradient: "from-butter-200 via-butter-100 to-blush-100",
    overview:
      "Affective Wearables explores whether technology embedded in clothing can help people navigate social emotional labor — the invisible work of managing how we appear to others. We designed a collection of three garments that shift appearance based on biometric and self-reported emotional data.",
    problem:
      "People constantly perform emotional regulation in social settings, often at significant cognitive cost. Existing affective technology focuses on quantification (heart rate, skin conductance) rather than expression and agency.",
    approach:
      "Mixed-methods study with 24 participants over 6 weeks of daily wear. Garments used thermochromic inks, embedded LEDs, and shape-memory alloys. We combined experience sampling with semi-structured interviews and auto-ethnographic diaries.",
    findings: [
      "Participants reported feeling 'seen' without having to verbally explain their emotional state",
      "Ambiguity in expression (soft gradients vs. binary states) was preferred 4:1",
      "Social contexts mattered enormously — workplace vs. intimate settings required different designs",
    ],
    impact:
      "Best Paper Honorable Mention at UbiComp 2024. Prototype collection exhibited at Design Week. Open-source textile sensor library released.",
    methods: ["Longitudinal Field Study", "Experience Sampling", "Critical Design", "Auto-ethnography"],
    papers: [
      {
        title: "Wearing Your Heart: Affective Expression Through Responsive Textiles",
        venue: "UbiComp",
        year: 2024,
        authors: "M. [Last Name], R. Patel, L. Kim",
        doi: "10.1145/example2",
        url: "#",
      },
      {
        title: "The Social Life of Emotional Garments: A Six-Week Field Study",
        venue: "DIS",
        year: 2024,
        authors: "M. [Last Name], R. Patel",
        url: "#",
      },
    ],
  },
  {
    slug: "critical-couture",
    title: "Critical Couture",
    subtitle: "Fashion as a lens for critiquing technology",
    tagline: "Speculative garments that question who technology is designed for",
    season: "FW",
    year: 2023,
    tags: ["Critical Design", "Speculative HCI", "Equity"],
    abstract:
      "A collection of speculative fashion pieces that make visible the hidden politics of consumer technology — from planned obsolescence to surveillance capitalism.",
    featured: true,
    color: "mixed",
    imageGradient: "from-blush-300 via-butter-200 to-blush-200",
    overview:
      "Critical Couture uses the runway as a research site. Each garment in this collection embodies a critique of contemporary technology culture — a dress that unravels as its embedded chips become obsolete, a jacket that displays the data brokers tracking you.",
    problem:
      "HCI critique often lives in academic papers that never reach the public. Fashion, by contrast, commands cultural attention and makes abstract politics viscerally felt on the body.",
    approach:
      "Research-through-design with three fashion collaborators. We ran a public runway show followed by participatory critique sessions with 80 attendees. Analysis combined thematic coding of audience responses with designer reflection journals.",
    findings: [
      "Material critique (wearing the argument) generated deeper engagement than panel discussions",
      "Audience members with no HCI background articulated sophisticated systemic critiques",
      "The runway format created a 'memorable event' that sustained conversation for weeks",
    ],
    impact:
      "Exhibited at Ars Electronica and MoMA PS1. Cited in 40+ papers on research-through-design. Featured in Wired and The Verge.",
    methods: ["Research-through-Design", "Speculative Design", "Public Exhibition", "Participatory Critique"],
    collaborators: ["Atelier Speculative", "Fashion Futures Lab"],
    papers: [
      {
        title: "Critical Couture: Fashion as Method in HCI Research",
        venue: "CHI",
        year: 2023,
        authors: "M. [Last Name], S. Okafor, T. Berg",
        doi: "10.1145/example3",
        url: "#",
      },
    ],
  },
  {
    slug: "haptic-textures",
    title: "Haptic Textures",
    subtitle: "The feel of digital touch",
    tagline: "Mapping textile haptics to virtual environments for accessibility",
    season: "SS",
    year: 2023,
    tags: ["Haptics", "Accessibility", "VR"],
    abstract:
      "Investigating how physical textile textures can inform haptic feedback design for blind and low-vision users navigating virtual spaces.",
    featured: false,
    color: "butter",
    imageGradient: "from-butter-300 via-blush-100 to-butter-100",
    overview:
      "Haptic Textures bridges the tactile world of textiles with virtual reality, creating a library of haptic patterns inspired by fabric weaves, knits, and finishes — designed with and for blind and low-vision co-designers.",
    problem:
      "VR environments are overwhelmingly visual. Haptic feedback in consumer devices reduces touch to buzzes and taps, losing the rich textural language that blind communities navigate daily.",
    approach:
      "Co-design workshops with 15 blind and low-vision participants. We created a physical texture library of 40 fabric samples, mapped each to haptic actuator patterns, and tested in VR navigation tasks.",
    findings: [
      "Woven textures (grid patterns) improved spatial orientation accuracy by 34%",
      "Participants preferred metaphorical mappings (silk = smooth path) over literal ones",
      "Co-designed textures outperformed designer-only patterns in usability tests",
    ],
    impact:
      "Open haptic texture library with 40 patterns. Adopted by two VR accessibility teams. Paper at ASSETS 2023.",
    methods: ["Co-design", "Accessibility Research", "Comparative Usability Study"],
    papers: [
      {
        title: "Haptic Textures: A Co-Designed Library for Tactile Virtual Navigation",
        venue: "ASSETS",
        year: 2023,
        authors: "M. [Last Name], D. Williams, K. Okonkwo",
        url: "#",
      },
    ],
  },
];

export const newsItems: NewsItem[] = [
  {
    date: "2025-04-15",
    title: "Somatic Interfaces accepted to CHI 2025",
    description:
      "Our paper on embodied, fashion-inspired interfaces will be presented in Yokohama, Japan. Honored to share this work with the HCI community.",
    type: "publication",
    link: "#",
  },
  {
    date: "2025-03-02",
    title: "Invited talk at Fashion × Tech Symposium, Milan",
    description:
      "Speaking on 'The Body as Interface' — exploring parallels between runway choreography and interaction design.",
    type: "talk",
  },
  {
    date: "2025-01-20",
    title: "Best Paper Honorable Mention — UbiComp 2024",
    description:
      "Affective Wearables recognized for contribution to social computing and design research.",
    type: "award",
    link: "#",
  },
  {
    date: "2024-11-08",
    title: "Critical Couture featured in Wired",
    description:
      "'The most provocative tech critique we've seen on a runway' — coverage of our speculative fashion collection.",
    type: "press",
    link: "#",
  },
  {
    date: "2024-09-12",
    title: "Started visiting researcher position at MIT Media Lab",
    description:
      "Joining the Responsive Environments group for a six-month fellowship focused on soft robotics and embodied interaction.",
    type: "update",
  },
  {
    date: "2024-06-01",
    title: "Open-sourced Haptic Textures library",
    description:
      "40 co-designed haptic patterns now available for researchers and developers building accessible VR experiences.",
    type: "update",
    link: "#",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

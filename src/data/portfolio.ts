export const profile = {
  "fullName": "Jagadeesh Kakarla",
  "name": "Jay Kakarla",
  "first": "Jay",
  "email": "info@falconova.com",
  "location": "Tirupati, India",
  "timezone": "Asia/Kolkata",
  "links": {
    "linkedin": "https://www.linkedin.com/in/jagadeesh-kakarla/",
    "github": "https://github.com/jaykakarla-dev"
  },
  "resume": "/assets/Jay_Kakarla_Profile.pdf",
  "portrait": {
    "src": "/assets/jay-studio-800.webp",
    "srcSet": "/assets/jay-studio-800.webp 800w",
    "width": 800,
    "height": 800,
    "alt": "Jay Kakarla"
  },
  "roles": [
    "AI developer",
    "Business software developer",
    "Founder of Falconova"
  ],
  "availability": "Available for project enquiries",
  "interests": [
    "AI workflows",
    "ERP software",
    "Digital marketing"
  ]
};

export const stats = [
  {
    "value": 4,
    "decimals": 0,
    "suffix": "",
    "label": "Spoken languages"
  },
  {
    "value": 2022,
    "decimals": 0,
    "suffix": "",
    "label": "Year Falconova was founded"
  }
];

export const education = [
  {
    "school": "Gayathri Degree College",
    "place": "India",
    "degree": "Bachelor of Commerce",
    "period": "2014–2017",
    "score": ""
  }
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };
export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  motif: 'scan' | 'flow' | 'tenants';
};
export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: string; points: string[] };
export type Recognition = { title: string; org: string; detail: string; kind: string; link?: string };
export type Certification = { issuer: string; name: string; link: string };
export const skillCategories: SkillCategory[] = [
  {
    "id": "frontend",
    "index": "01",
    "title": "Web development",
    "blurb": "Client-facing websites and catalogues.",
    "skills": [
      "React",
      "WordPress",
      "Business websites"
    ]
  },
  {
    "id": "ai",
    "index": "02",
    "title": "Software and automation",
    "blurb": "Tools to simplify everyday work.",
    "skills": [
      "AI workflows",
      "ERP systems",
      "Billing applications"
    ]
  },
  {
    "id": "tools",
    "index": "03",
    "title": "Digital marketing",
    "blurb": "Paid campaigns and performance reporting.",
    "skills": [
      "Google Ads",
      "Meta Ads",
      "Campaign reporting"
    ]
  },
  {
    "id": "backend",
    "index": "04",
    "title": "Sales operations",
    "blurb": "Workflows for a sales team.",
    "skills": [
      "CRM",
      "Inventory",
      "POS"
    ]
  }
];

export const fundamentals = [
  "Workflow design",
  "Reporting",
  "Team training"
];

export const projects: Project[] = [
  {
    "id": "project-1",
    "index": "01",
    "title": "Furniture Hardware",
    "year": "",
    "kind": "Web application",
    "summary": "A product website for Jubilant International, with furniture hardware collections and a customer enquiry path.",
    "stack": [
      "Product catalogue",
      "Web development"
    ],
    "contribution": [
      "A product website for Jubilant International, with furniture hardware collections and a customer enquiry path."
    ],
    "features": [
      "Product catalogue",
      "Web development"
    ],
    "metrics": [],
    "motif": "scan",
    "live": "https://jubilantinternational.com"
  },
  {
    "id": "project-2",
    "index": "02",
    "title": "KINETA Storefront",
    "year": "",
    "kind": "Web application",
    "summary": "A storefront with a searchable catalogue, shopping cart, checkout and order history.",
    "stack": [
      "React",
      "TypeScript",
      "Express",
      "SQLite"
    ],
    "contribution": [
      "A storefront with a searchable catalogue, shopping cart, checkout and order history."
    ],
    "features": [
      "React",
      "TypeScript",
      "Express",
      "SQLite"
    ],
    "metrics": [],
    "motif": "flow",
    "github": "https://github.com/jaykakarla-dev/kineta-storefront"
  }
];

export const timeline: TimelineItem[] = [
  {
    "period": "Jan 2024 – present",
    "title": "IT Support Specialist",
    "org": "Jubilant International",
    "kind": "Work",
    "points": [
      "Website and ERP support."
    ]
  },
  {
    "period": "Oct 2022 – present",
    "title": "Founder",
    "org": "Falconova Marketing Solutions",
    "kind": "Work",
    "points": [
      "Client delivery for software, automation and marketing."
    ]
  },
  {
    "period": "May – Sep 2022",
    "title": "Business Development Team Lead",
    "org": "Thyrocare Technologies",
    "kind": "Work",
    "points": [
      "Franchise development and onboarding."
    ]
  },
  {
    "period": "2016 – 2022",
    "title": "Sales Associate to Store Manager",
    "org": "Lenskart",
    "kind": "Work",
    "points": [
      "Store operations, team training and POS billing."
    ]
  }
];

export const recognitions: Recognition[] = [];

export const certifications: Certification[] = [];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** Which projects use a given skill — used by the Expertise section. */
export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase().replace(/\.js$/, '');
  return projects
    .filter((p) => p.stack.some((t) => t.toLowerCase().replace(/\.js$/, '') === s || (s === 'llms' && t === 'LLM') || (s === 'rest apis' && t === 'REST API') || (s === 'docker' && t.startsWith('Docker'))))
    .map((p) => p.title);
}

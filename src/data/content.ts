// Single source of truth for all portfolio content.
// Edit this file to update copy across the site (including the generated resume PDF).

export const siteUrl = "https://portfolio-victor-mwendas-projects.vercel.app";

export const personal = {
  name: "Victor Mwenda",
  title: "Full-Stack Software Developer & Lead Engineer",
  tagline: "I build fast, reliable web products end to end — from pixel to database.",
  summary:
    "Results-driven Full-Stack Software Developer with over 3 years of experience building scalable web applications, leading engineering teams, and delivering data-driven, AI-powered solutions. Proficient across the stack — from React/Next.js frontends to Node.js/Python backends and cloud deployments — with additional expertise in graphic design and visual branding. Passionate about shipping impactful, production-ready products and growing high-performing teams.",
  location: "179-60602 Kianjai, Kenya",
  email: "mwendavictor505@gmail.com",
  phone: "+254790543655",
  whatsapp: "254790543655",
  avatar: "/images/profile.jpg",
  // Encoded into the QR section below — update once the site is deployed to a real domain.
  qrValue: "https://github.com/MwendaVictor",
  // Static "scan to support my work" payment QR shown in the Contact section.
  supportQr: "/images/support-qr.png",
  resumeUrl: "/resume.pdf",
  degree: "BSc Computer Science, Karatina University",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/MwendaVictor", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/victor-mwenda-mururu/", icon: "linkedin" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61557971725010", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/favio_dimba/", icon: "instagram" },
  { label: "WhatsApp", href: "https://wa.me/254790543655", icon: "whatsapp" },
  { label: "Email", href: "mailto:mwendavictor505@gmail.com", icon: "mail" },
];

export type SkillCategory = "languages" | "frameworks" | "databases" | "tools" | "design";

export interface Skill {
  name: string;
  percentage: number;
}

export const skills: Record<SkillCategory, Skill[]> = {
  languages: [
    { name: "JavaScript / TypeScript", percentage: 92 },
    { name: "Python", percentage: 88 },
    { name: "Java", percentage: 72 },
    { name: "C / C++", percentage: 72 },
    { name: "R", percentage: 62 },
  ],
  frameworks: [
    { name: "React.js", percentage: 92 },
    { name: "Next.js", percentage: 90 },
    { name: "Node.js / Express.js", percentage: 85 },
    { name: "Flask", percentage: 80 },
    { name: "Tailwind CSS", percentage: 88 },
    { name: ".NET Framework", percentage: 75 },
  ],
  databases: [
    { name: "PostgreSQL", percentage: 85 },
    { name: "SQL", percentage: 88 },
    { name: "MongoDB", percentage: 78 },
  ],
  tools: [
    { name: "Git", percentage: 92 },
    { name: "REST APIs", percentage: 90 },
    { name: "Data Structures & Algorithms", percentage: 85 },
    { name: "Prisma", percentage: 80 },
    { name: "Docker", percentage: 76 },
    { name: "Redis", percentage: 76 },
    { name: "Power BI", percentage: 72 },
    { name: "Networking", percentage: 68 },
  ],
  design: [
    { name: "Graphic Design", percentage: 88 },
    { name: "Branding & Visual Identity", percentage: 85 },
    { name: "UI/UX Design", percentage: 80 },
  ],
};

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export const experience: Experience[] = [
  {
    role: "Lead Software Engineer",
    company: "Somo Serve Management Company Limited · Nairobi, Kenya",
    period: "May 2026 — Present",
    points: [
      "Leading end-to-end development of the Somo Serve Recruitment Portal (SSRP), a full-stack recruitment and labour deployment platform",
      "Architecting backend systems using Node.js, Prisma, PostgreSQL, and Redis; overseeing front-end development in React",
      "Directing deployment pipelines targeting Railway (backend) and Vercel (frontend) for production delivery",
      "Built the internal control panel used by staff to manage applications and the other internal systems onboarded to the platform",
      "Designing and producing marketing materials, brand assets, and visual communications to support the company's outreach",
      "Collaborating with management to align technical solutions with business and client requirements",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Craft Silicon · Nairobi, Kenya",
    period: "May 2025 — May 2026",
    points: [
      "Supported development and maintenance of enterprise-grade applications built on the .NET framework",
      "Delivered debugging, testing, and deployment of software solutions across the release cycle",
      "Collaborated cross-functionally to improve system performance and reliability",
    ],
  },
  {
    role: "Freelance Software Developer",
    company: "Favio Sorts · Self-Employed",
    period: "Dec 2025 — Present",
    points: [
      "Delivering on-demand full-stack web and software solutions for clients across various industries",
      "Building and maintaining responsive, scalable applications aligned to client specifications",
      "Helping client companies scale up by offering timely IT technical advice and guidance on their systems",
    ],
  },
  {
    role: "Data Entry Clerk — KNEC Examination Results Project",
    company: "Datum Analytics Ltd",
    period: "Dec 2025",
    points: [
      "Accurately entered KCSE candidates' scores from official KNEC mark sheets into the digital results system",
      "Maintained high typing speed and data accuracy while working under strict project deadlines",
      "Upheld strict confidentiality and consistency when handling sensitive examination data",
    ],
  },
  {
    role: "ICT Attaché",
    company: "Meru County Government",
    period: "May 2024 — Aug 2024",
    points: [
      "Provided technical support and troubleshooting for hardware, software, and network infrastructure",
      "Administered Active Directory — user accounts, access control, and permissions management",
    ],
  },
];

export const education = [
  {
    degree: "BSc Computer Science",
    school: "Karatina University",
    period: "Sept 2021 — May 2025",
    detail: "Second Class Honours (Upper Division)",
  },
];

export const certifications = [
  { name: "Gen AI for Software Developers", issuer: "Moringa School" },
  { name: "AI for Software Developers", issuer: "Power Learn Project (PLP)" },
  { name: "Data Analytics", issuer: "ICT Authority Kenya" },
];

export interface Project {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  sourceUrl?: string;
  highlight?: string;
}

export const projects: Project[] = [
  {
    slug: "somo-serve-recruitment-portal",
    title: "Somo Serve Recruitment Portal (SSRP)",
    description:
      "A full-stack recruitment and labour deployment platform built for Somo Serve — architected the backend (Node.js, Prisma, PostgreSQL, Redis) and directed the React frontend, with production pipelines deployed to Railway and Vercel. Also built the internal control panel used by staff to manage applications and the other internal systems onboarded to the platform.",
    tech: ["Node.js", "Prisma", "PostgreSQL", "Redis", "React"],
    liveUrl: "https://apply.somoserve.com",
    highlight: "Leading as Lead Software Engineer",
  },
  {
    slug: "ai-mpox-prediction",
    title: "AI-Powered Mpox Prediction System",
    description:
      "A machine learning system trained to predict Mpox infection likelihood from patient data, achieving 98% prediction accuracy.",
    tech: ["Python", "Machine Learning", "Flask"],
    sourceUrl: "https://github.com/MwendaVictor",
    highlight: "98% prediction accuracy",
  },
  {
    slug: "loan-approval-automation",
    title: "Loan Approval Automation System",
    description:
      "An automation pipeline that evaluates loan applications against business rules and risk criteria, processing 800+ loan decisions and removing manual review bottlenecks.",
    tech: ["Python", ".NET", "SQL"],
    sourceUrl: "https://github.com/MwendaVictor",
    highlight: "800+ loan decisions automated",
  },
  {
    slug: "portfolio-web-application",
    title: "Portfolio Web Application",
    description:
      "A full-stack portfolio/web application with a REST API backend and persistent data storage.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://nicotech-adventures-rxmp.vercel.app/",
    sourceUrl: "https://github.com/MwendaVictor",
  },
  {
    slug: "personal-portfolio-v1",
    title: "Personal Portfolio (v1)",
    description:
      "An earlier personal portfolio site showcasing skills, projects, and experience as an interactive single-page application.",
    tech: ["React"],
    liveUrl: "https://mwendavictor.github.io/",
    sourceUrl: "https://github.com/MwendaVictor",
  },
];

export interface Achievement {
  title: string;
  description: string;
  year: string;
}

export const achievements: Achievement[] = [
  {
    title: "Lead Software Engineer — Somo Serve",
    description:
      "Promoted to lead the end-to-end build of the Somo Serve Recruitment Portal, directing both backend architecture and frontend delivery.",
    year: "2026",
  },
  {
    title: "Founder — Favio Sorts",
    description:
      "Founded Favio Sorts, a software development venture delivering custom digital products and freelance engineering solutions to clients.",
    year: "2026",
  },
  {
    title: "98% Prediction Accuracy",
    description: "Built an AI-powered Mpox prediction system reaching 98% accuracy on evaluation data.",
    year: "2025",
  },
  {
    title: "800+ Automated Decisions",
    description: "Shipped a loan approval automation system that processed 800+ loan decisions.",
    year: "2025",
  },
  {
    title: "BSc Computer Science — Upper Second Class Honours",
    description: "Graduated from Karatina University with Second Class Honours (Upper Division).",
    year: "2025",
  },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  isPlaceholder?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    name: "Irene Mwaniki",
    role: "Operations Manager, Somo Serve Management Company Limited",
    quote:
      "Victor took our recruitment portal from a rough idea to a production system our team relies on daily. He's meticulous about the details and always thinking about the business impact, not just the code.",
  },
  {
    name: "Nicodemus Malombe",
    role: "Client — Personal Portfolio Design",
    quote:
      "Victor designed and built my personal portfolio exactly how I pictured it — clean, professional, and delivered ahead of schedule. He explained his design choices clearly and turned around changes fast whenever I asked.",
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string;
  isPlaceholder?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-prediction-pipeline-from-scratch",
    title: "Building an AI prediction pipeline from scratch",
    excerpt:
      "How I took the Mpox infection-likelihood model from raw patient data to a 98%-accurate Flask API — data prep, model choice, and what I'd do differently.",
    date: "2026-02-10",
    readTime: "5 min read",
    content:
      "When I set out to build the Mpox prediction system, the hardest part wasn't the model — it was the data. Patient records came in inconsistent formats, with missing fields and encoding quirks that would have quietly wrecked any model I trained on top of them. Most of the early time on this project went into cleaning: standardizing categorical fields, handling missing values sensibly instead of just dropping rows, and building a repeatable preprocessing pipeline so training and inference always saw data the same way.\n\nFor the model itself, I started simple — logistic regression as a baseline — before moving to ensemble methods once I understood which features actually carried signal. Feature importance analysis mattered more than trying exotic architectures; a few well-engineered features from symptom and exposure data did more for accuracy than switching model families ever did. The final pipeline reached 98% accuracy on held-out evaluation data.\n\nShipping it as a Flask API taught me a separate set of lessons: versioning the model artifact alongside the API, validating incoming payloads before they ever reach the model, and logging predictions so I could sanity-check drift over time. If I rebuilt this today, I'd invest earlier in a proper train/validation/test split discipline and automated retraining checks rather than treating deployment as an afterthought once the notebook results looked good.",
  },
  {
    slug: "year-on-a-net-enterprise-codebase",
    title: "What a year on a .NET enterprise codebase taught me",
    excerpt:
      "Reflections from my Craft Silicon internship on debugging legacy systems, disciplined testing, and what enterprise deployment cycles actually look like.",
    date: "2026-04-18",
    readTime: "4 min read",
    content:
      "Coming from React and Next.js side projects, a year supporting enterprise applications on the .NET framework at Craft Silicon was a different kind of engineering discipline. The codebases were large, long-lived, and used by real financial institutions — which meant every change had to be justified, tested, and traceable, not just \"working on my machine.\"\n\nDebugging in this environment meant reading a lot of code before writing any. Issues rarely announced themselves cleanly; tracing a bug often meant following a request across several layers of the system before finding where behavior diverged from expectation. I got much more comfortable with structured logging, reproducing issues in staging before touching production, and writing tests that captured the actual bug rather than just the symptom.\n\nThe release cycle itself was the biggest adjustment. Enterprise deployment isn't a single `git push` — it's coordinated testing windows, rollback plans, and cross-functional sign-off. That discipline felt slow at first, but it's exactly what you want when the software in question is processing real transactions for real institutions. It's a habit I've carried into my own projects since: even on a fast-moving startup timeline, a five-minute rollback plan is worth having before you ship.",
  },
  {
    slug: "leading-the-build-of-a-recruitment-platform",
    title: "Leading the build of a recruitment platform from zero",
    excerpt:
      "Notes from architecting and leading the Somo Serve Recruitment Portal (SSRP) — stack decisions, team direction, and shipping to production.",
    date: "2026-07-02",
    readTime: "5 min read",
    content:
      "Stepping into the Lead Software Engineer role at Somo Serve meant owning a decision I hadn't had to make solo before: the actual architecture of a platform, not just a feature inside one. The Somo Serve Recruitment Portal (SSRP) needed to handle applicant intake, candidate data, and labour deployment workflows reliably from day one, so I leaned on a stack I trusted under load — Node.js and Prisma over PostgreSQL for the data layer, with Redis for the things that shouldn't hit the database on every request.\n\nOn the frontend side, directing React development meant setting conventions early: how forms validate, how errors surface to applicants, how state moves between screens — decisions that are cheap to make upfront and expensive to unwind later. Getting those right early saved a lot of rework as the team grew.\n\nDeployment was split deliberately — Railway for the backend, Vercel for the frontend — which kept each half of the system scaling and deploying independently. The part I underestimated going in was how much of \"leading engineering\" is translation: turning what management and clients actually need into a technical plan the team can execute against, and back again. That's the muscle I've built the most this year, alongside the code itself.",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What services do you offer?",
    answer:
      "Full-stack web development (React/Next.js frontends, Python and Node/Prisma backends), API design, automation scripts, data-driven applications, and graphic design/branding work — from a single feature to a full product build.",
  },
  {
    question: "Are you available for freelance or contract work?",
    answer:
      "Yes. I take on freelance projects through Favio Sorts alongside my full-time work as Lead Software Engineer at Somo Serve — use the project request form below and I'll get back to you.",
  },
  {
    question: "How fast do you respond to project requests?",
    answer:
      "You'll get an automated confirmation email immediately, and a personal reply from me within 1-2 business days.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "React and Next.js on the frontend, Python (Flask) and Node.js/Express/Prisma on the backend, plus PostgreSQL, SQL, MongoDB, and Redis for data.",
  },
  {
    question: "Do you also take on graphic design or branding work?",
    answer:
      "Yes — alongside development, I design marketing materials, brand assets, and visual identity work. See the Graphic Design section above for recent examples.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Yes — I founded Favio Sorts, so I understand startup constraints and can move quickly on scoped, well-defined builds.",
  },
];

export const footer = {
  text: "Powered by Favio Sorts",
  year: 2026,
};

// Options shown in the "Project type" dropdown on the project request form.
export const projectTypeOptions = [
  "Web application",
  "Mobile app",
  "API / backend system",
  "Full-stack product build",
  "Automation script / tool",
  "Data analytics / machine learning",
  "UI/UX design",
  "Graphic design / branding",
  "Other",
];

export interface GraphicDesignWork {
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export const graphicDesignCategories = [
  "Recruitment Campaigns",
  "Maritime & Offshore",
  "Healthcare Recruitment",
  "Corporate Brand Collateral",
  "Festive Greetings",
] as const;

export const graphicDesignWork: GraphicDesignWork[] = [
  {
    slug: "somoserve-services-brochure",
    title: "Somo Serve — Brand & Services Overview",
    category: "Corporate Brand Collateral",
    image: "/images/graphics/somoserve-brand-services-brochure.jpeg",
    description:
      "A services brochure introducing Somo Serve's recruitment, training, and manpower solutions, built around the company's purple-and-green brand identity.",
  },
  {
    slug: "somoserve-hiring-uae-carpenters-masons",
    title: "Urgent Hiring — Carpenters, Masons & Spray Painters (UAE)",
    category: "Recruitment Campaigns",
    image: "/images/graphics/somoserve-hiring-uae-carpenters-masons.jpeg",
    description: "A recruitment poster for skilled construction trades deploying to the UAE.",
  },
  {
    slug: "somoserve-hiring-pest-control-uae",
    title: "We Are Hiring — Pest Control Technicians (UAE)",
    category: "Recruitment Campaigns",
    image: "/images/graphics/somoserve-hiring-pest-control-uae.jpeg",
    description: "A recruitment ad for pest control technicians, with salary and application details laid out for quick scanning.",
  },
  {
    slug: "somoserve-hiring-civil-foreman-masons",
    title: "Urgent Hiring — Civil Foreman & Masons (UAE)",
    category: "Recruitment Campaigns",
    image: "/images/graphics/somoserve-hiring-civil-foreman-masons.jpeg",
    description: "A construction-sector hiring poster highlighting salary tiers and work requirements.",
  },
  {
    slug: "somoserve-hiring-construction-helpers",
    title: "Urgent Hiring — Construction Helpers (UAE)",
    category: "Recruitment Campaigns",
    image: "/images/graphics/somoserve-hiring-construction-helpers.jpeg",
    description: "A compact recruitment poster for construction helper roles with clear salary and benefits breakdown.",
  },
  {
    slug: "somoserve-hiring-dp2-offshore-vessels",
    title: "Urgent Hiring — DP2 Offshore Vessels",
    category: "Maritime & Offshore",
    image: "/images/graphics/somoserve-hiring-dp2-offshore-vessels.jpeg",
    description: "A two-column recruitment poster for DP2 supply and diving project crew roles, covering officer, engineer, and ETO positions.",
  },
  {
    slug: "somoserve-pssr-certificate-notice",
    title: "Attention All Seafarers — Upgraded PSSR Certificate",
    category: "Maritime & Offshore",
    image: "/images/graphics/somoserve-pssr-certificate-notice.jpeg",
    description: "A compliance notice design informing seafarers of upgraded PSSR certification requirements.",
  },
  {
    slug: "somoserve-hiring-nursing-qatar",
    title: "We Are Hiring — Nursing Jobs in Qatar",
    category: "Healthcare Recruitment",
    image: "/images/graphics/somoserve-hiring-nursing-qatar.jpeg",
    description: "A healthcare recruitment campaign for nursing roles in Qatar, with credential requirements and approving bodies featured.",
  },
  {
    slug: "somoserve-madaraka-day-greeting",
    title: "Happy Madaraka Day",
    category: "Festive Greetings",
    image: "/images/graphics/somoserve-madaraka-day-greeting.jpeg",
    description: "A Madaraka Day greeting graphic combining Kenyan national imagery with the company's brand identity.",
  },
  {
    slug: "somoserve-eid-al-adha-greeting",
    title: "Happy Eid Al-Adha Mubarak",
    category: "Festive Greetings",
    image: "/images/graphics/somoserve-eid-al-adha-greeting.jpeg",
    description: "An Eid Al-Adha greeting design for clients, partners, and staff, styled with lanterns and a warm holiday palette.",
  },
];

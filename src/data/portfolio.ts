export const profile = {
  name: "Chundru Sai Ram Krishna",
  shortName: "Sai Ram Krishna",
  role: "AI & Software Developer",
  tagline:
    "AI & Software Developer with hands-on experience in machine learning, predictive modeling, and building responsive web and mobile applications using JavaScript and React Native.",
  summary:
    "Skilled in API integration, data analytics, and structured AI workflows — leveraging LLM orchestration and automation to drive measurable efficiency gains.",
  location: "India",
  email: "chundruram41@gmail.com",
  phone: "+91 7842732355",
  github: "https://github.com/Sairam111222",
  linkedin: "https://www.linkedin.com/in/sai-ram-krishna-ch-a212b6326",
  resume: "/Sai_Ram_Krishna_Resume.pdf",
  resumeFileName: "Sai_Ram_Krishna_Resume.pdf",
  status: "Open to AI, Software Engineering, Web & Mobile Internships",
  education: {
    school: "Dr. M.G.R. Educational and Research Institute",
    degree: "B.Tech – CSE (Data Science & AI)",
    cgpa: "8.1",
    graduation: "Expected 2027",
    intermediate: {
      school: "Sri Chaitanya College",
      credential: "Intermediate",
      year: "2023",
      percentage: "86%",
    },
  },
};

export const roles = [
  "AI & Software Developer",
  "Machine Learning Engineer",
  "React & React Native Developer",
  "LLM Workflow Architect",
];

export type JourneyItem = {
  year: string;
  badge: string;
  title: string;
  description: string;
};

export const journey: JourneyItem[] = [
  {
    year: "2023",
    badge: "Education",
    title: "Intermediate — Sri Chaitanya College",
    description:
      "Completed Intermediate with 86%, building a strong analytical foundation in mathematics and computing.",
  },
  {
    year: "2023",
    badge: "Undergraduate",
    title: "B.Tech – CSE (Data Science & AI)",
    description:
      "Joined Dr. M.G.R. Educational and Research Institute (CGPA: 8.1, Expected Graduation: 2027) and earned IBM Python & Java certification.",
  },
  {
    year: "2025",
    badge: "Internship",
    title: "Web Development Intern — Elevate Lab",
    description:
      "Sep 2025 – Nov 2025 (Remote): Built responsive component-based web apps, integrated REST APIs, and orchestrated LLMs to prototype a user-testing chatbot.",
  },
  {
    year: "2025",
    badge: "Achievement",
    title: "Smart India Hackathon Finalist & Oracle GenAI",
    description:
      "Finalist at Smart India Hackathon 2025 with the AI-Driven Logistics Automation Platform and certified in Oracle Generative AI (Oracle University).",
  },
  {
    year: "2026",
    badge: "Internship",
    title: "Mobile Developer Intern — AllCloud Enterprise Solutions",
    description:
      "Mar 2026 – Apr 2026 (Hyderabad): Built cross-platform React Native apps, automated testing & deployment via structured AI workflows, and authored release SOPs.",
  },
  {
    year: "2026",
    badge: "Analytics & NQT",
    title: "BlueStock Fintech & TCS iON NQT – IT",
    description:
      "Completed Data Analytics Intern credential at BlueStock Fintech and scored 1822.94/3000 (60.76%) in TCS iON NQT – IT (July 2026).",
  },
  {
    year: "2027",
    badge: "Next Milestone",
    title: "B.Tech Graduation & Engineering Impact",
    description:
      "Graduating in 2027 and ready to ship scalable AI-driven software, web, and mobile products with ambitious engineering teams.",
  },
];

export type SkillCategory =
  "All" | "Engineering" | "AI & Data" | "Cloud & DB" | "Tools & Soft Skills";

export type SkillGroup = {
  title: string;
  category: Exclude<SkillCategory, "All">;
  icon: string;
  accent: "violet" | "cyan" | "emerald";
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  "All",
  "Engineering",
  "AI & Data",
  "Cloud & DB",
  "Tools & Soft Skills",
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    category: "Engineering",
    icon: "Code2",
    accent: "violet",
    items: ["Java", "Python", "JavaScript"],
  },
  {
    title: "Web & Mobile",
    category: "Engineering",
    icon: "Smartphone",
    accent: "cyan",
    items: ["HTML", "CSS", "React.js", "React Native"],
  },
  {
    title: "Core CS",
    category: "Engineering",
    icon: "Cpu",
    accent: "emerald",
    items: ["DSA", "OOPs", "API Development"],
  },
  {
    title: "AI & Data",
    category: "AI & Data",
    icon: "Brain",
    accent: "violet",
    items: [
      "Machine Learning",
      "Data Analytics",
      "Predictive Modeling",
      "LLM Orchestration",
      "AI Automation Systems",
      "Prompt System Design",
      "Structured AI Workflows",
      "SOP Documentation",
    ],
  },
  {
    title: "Database & BI",
    category: "Cloud & DB",
    icon: "Database",
    accent: "cyan",
    items: ["MySQL Workbench", "IBM Cognos", "Excel", "SAP"],
  },
  {
    title: "Cloud",
    category: "Cloud & DB",
    icon: "Cloud",
    accent: "emerald",
    items: ["AWS Basics", "Azure"],
  },
  {
    title: "Tools & AI IDEs",
    category: "Tools & Soft Skills",
    icon: "Wrench",
    accent: "violet",
    items: ["VS Code", "Antigravity", "Claude", "Code X", "Cursor", "IntelliJ IDEA"],
  },
  {
    title: "Leadership & Soft Skills",
    category: "Tools & Soft Skills",
    icon: "Users",
    accent: "cyan",
    items: ["Leadership", "Team Work", "Communication"],
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  mode: string;
  tags: string[];
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Mobile Developer Intern",
    company: "AllCloud Enterprise Solutions",
    location: "Hyderabad",
    period: "March 2026 – April 2026",
    mode: "On-site Internship",
    tags: [
      "React Native",
      "React Hooks",
      "REST APIs",
      "Navigation",
      "Git",
      "Structured AI Workflows",
      "SOP Documentation",
    ],
    bullets: [
      "Developed cross-platform mobile applications using React Native with reusable components, React Hooks, REST API integration, navigation, debugging, and Git-based collaboration.",
      "Implemented end-to-end structured AI workflows to automate mobile app testing and deployment processes.",
      "Created clear SOP documentation for mobile application release cycles and asynchronous developer onboarding.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Elevate Lab",
    location: "Remote",
    period: "September 2025 – November 2025",
    mode: "Remote Internship",
    tags: [
      "React.js",
      "Component Architecture",
      "REST APIs",
      "LLM Orchestration",
      "AI Automation",
      "Chatbot Prototyping",
    ],
    bullets: [
      "Developed responsive web applications and improved UI/UX by implementing component-based architecture and REST API integration.",
      "Orchestrated LLMs and AI automation systems to prototype an interactive chatbot interface for user testing.",
    ],
  },
];

export type Project = {
  title: string;
  badge: string;
  icon: "Route" | "Wallet" | "Landmark" | "HeartPulse";
  tagline: string;
  highlights: string[];
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  metrics?: { k: string; v: string }[];
  caseStudy?: {
    problem: string;
    solution: string;
    architecture: string;
    features: string[];
    ml?: string;
    dashboard?: string;
    optimization?: string;
    automation?: string;
  };
};

export const projects: Project[] = [
  {
    title: "AI-Driven Logistics Automation Platform (SIH)",
    badge: "SIH 2025 Finalist",
    icon: "Route",
    tagline:
      "ML-powered route optimization engine, LLM exception handling, and interactive React.js KPI dashboards automating end-to-end logistics workflows.",
    highlights: [
      "Reduced manual weekly reporting by 40% via interactive React.js KPI dashboards",
      "Cut delivery delays by 25% with LLM-driven exception handling and predictive analytics",
      "Saved 15 hours/week through documented end-to-end SOPs and Loom walkthroughs",
    ],
    tech: [
      "Python",
      "Machine Learning",
      "React.js",
      "AWS",
      "LLM Orchestration",
      "Predictive Analytics",
      "REST APIs",
    ],
    featured: true,
    metrics: [
      { k: "Manual reporting", v: "-40% / wk" },
      { k: "Delivery delays", v: "-25%" },
      { k: "Recurring savings", v: "15 hrs / wk" },
      { k: "Milestone", v: "SIH Finalist" },
    ],
    caseStudy: {
      problem:
        "Logistics operations rely on fragmented manual reporting and reactive exception handling, leading to avoidable delivery delays and high recurring operational overhead.",
      solution:
        "Built an end-to-end logistics automation platform pairing a Python ML route optimization engine with AWS services, internal APIs, LLM-driven exception handling, and a React.js KPI dashboard.",
      architecture:
        "A React.js dashboard layer connects via internal REST APIs to Python machine learning services, predictive analytics pipelines, and AWS-backed automation workflows, supported by structured SOP documentation.",
      features: [
        "ML-powered route optimization engine in Python",
        "AWS service & internal API workflow automation",
        "Interactive React.js KPI performance dashboards (-40% manual reporting)",
        "LLM-driven exception handling & predictive analytics (-25% delivery delays)",
        "End-to-end SOP documentation & Loom onboarding tutorials (15 hrs/wk saved)",
      ],
      ml: "Implemented predictive analytics pipelines and ML route optimization models in Python to streamline dispatch and reduce transit delays.",
      dashboard:
        "Developed interactive React.js visualizations for real-time operational KPIs, cutting weekly manual reporting effort by 40%.",
      optimization:
        "Automated logistics routing and internal API orchestration across AWS services to eliminate repetitive coordination bottlenecks.",
      automation:
        "Combined LLM-driven exception handling with standardized SOPs and Loom walkthroughs for 15 hours per week of recurring time savings.",
    },
  },
  {
    title: "Expense Tracker (React Native)",
    badge: "Mobile App",
    icon: "Wallet",
    tagline:
      "Real-time cross-platform mobile expense tracking app with reusable components, state management, navigation, and authenticated CRUD flows.",
    highlights: [
      "Full Add, View, Update, and Delete (CRUD) expense operations",
      "API integration with authentication and structured navigation flow",
      "Built with reusable React Native components and clean state management",
    ],
    tech: [
      "React Native",
      "React Hooks",
      "State Management",
      "Navigation",
      "REST APIs",
      "Authentication",
    ],
    caseStudy: {
      problem:
        "Tracking daily expenses on mobile requires fast data entry, reliable synchronization, and clear navigation without cluttered workflows.",
      solution:
        "Engineered a real-time mobile Expense Tracker in React Native with modular UI components, authenticated user flows, and complete CRUD operations backed by REST APIs.",
      architecture:
        "Component-based React Native architecture using React Hooks for state management, multi-screen stack navigation, and authenticated REST API integration for persistent expense records.",
      features: [
        "Real-time daily expense tracking interface",
        "Full CRUD operations: Add, View, Update & Delete records",
        "Authenticated user access and structured application flow",
        "Reusable UI components and responsive mobile navigation",
      ],
    },
  },
  {
    title: "Bank Management System (Java)",
    badge: "Backend & DB",
    icon: "Landmark",
    tagline:
      "Object-oriented Java backend system integrated with MySQL Workbench for structured account and banking data management.",
    highlights: [
      "Clean OOPs architecture implemented in Java",
      "Relational database integration and schema management in MySQL Workbench",
    ],
    tech: ["Java", "OOPs", "MySQL Workbench", "Database Integration"],
    caseStudy: {
      problem:
        "Core banking operations require consistent, structured persistence and modular business logic to prevent data discrepancies.",
      solution:
        "Developed a Java backend Bank Management System following object-oriented design principles and integrated directly with a MySQL Workbench database.",
      architecture:
        "Java application modules encapsulating banking entities and operations connected to a relational MySQL database managed in MySQL Workbench.",
      features: [
        "Object-oriented Java backend modules",
        "Persistent relational storage in MySQL Workbench",
        "Structured account and transaction data workflows",
      ],
    },
  },
  {
    title: "AI-Based Disease Risk Predictor (ML)",
    badge: "Machine Learning",
    icon: "HeartPulse",
    tagline:
      "Machine learning predictive modeling system designed to analyze health indicators and estimate disease risk.",
    highlights: [
      "Supervised ML predictive modeling workflow in Python",
      "Data preprocessing, feature evaluation, and risk classification",
    ],
    tech: ["Python", "Machine Learning", "Predictive Modeling", "Data Analytics"],
    caseStudy: {
      problem:
        "Early risk screening benefits from automated analysis of multi-factor patient indicators before manual clinical review.",
      solution:
        "Built a machine learning predictive model that processes structured health features to estimate disease risk reliably.",
      architecture:
        "Python data analytics and ML pipeline covering data preparation, feature engineering, model training, and predictive risk inference.",
      features: [
        "Predictive risk modeling using supervised machine learning",
        "Structured feature preprocessing and evaluation",
        "Actionable risk prediction output for screening support",
      ],
    },
  },
];

export type CertificationItem = {
  title: string;
  issuer: string;
  year: string;
  category: string;
  detail?: string;
  icon: "Sparkles" | "Trophy" | "Code2" | "Award" | "BarChart3" | "BadgeCheck";
};

export const certifications: CertificationItem[] = [
  {
    title: "Oracle Generative AI",
    issuer: "Oracle University",
    year: "2025",
    category: "Generative AI",
    icon: "Sparkles",
  },
  {
    title: "Smart India Hackathon Finalist",
    issuer: "Smart India Hackathon (SIH)",
    year: "2025",
    category: "National Hackathon",
    icon: "Trophy",
  },
  {
    title: "IBM Python & Java",
    issuer: "IBM",
    year: "2023",
    category: "Programming",
    icon: "Code2",
  },
  {
    title: "TCS iON Career Edge – Young Professional",
    issuer: "TCS iON",
    year: "2025",
    category: "Soft Skills & Career",
    icon: "Award",
  },
  {
    title: "Data Analytics Intern",
    issuer: "BlueStock Fintech",
    year: "2026",
    category: "Data Analytics",
    icon: "BarChart3",
  },
  {
    title: "TCS iON NQT – IT",
    issuer: "TCS iON",
    year: "July 2026",
    category: "National Qualifier Test",
    detail: "Total: 1822.94 / 3000 (60.76%)",
    icon: "BadgeCheck",
  },
];

export const stats = [
  { label: "Shipped Projects", value: 4, icon: "Layers" },
  { label: "Internships", value: 2, icon: "Briefcase" },
  { label: "Certifications", value: 6, icon: "Award" },
  { label: "B.Tech CGPA", value: 8.1, decimals: 1, icon: "GraduationCap" },
];

export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

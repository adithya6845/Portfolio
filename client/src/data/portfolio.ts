export const profile = {
  name: "Adithya Kumar",
  firstName: "Adithya",
  lastName: "Kumar",
  role: "AI & AR/VR Engineer",
  location: "Bengaluru, India",
  college: "AMC Engineering College",
  degree: "B.E. CSE (AI & ML)",
  year: "3rd year",
  github: "https://github.com/adithya6845",
  linkedin: "https://www.linkedin.com/in/adithya-kumar-616273346/",
  githubHandle: "adithya6845",
  headline: "AI, AR/VR and full-stack engineer",
};

export const navItems = [
  { id: "work", label: "Work", index: "01" },
  { id: "wins", label: "Wins", index: "02" },
  { id: "path", label: "Path", index: "03" },
  { id: "toolkit", label: "Toolkit", index: "04" },
  { id: "about", label: "About", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export const stats = [
  { value: 12, suffix: "", label: "Hackathon wins", note: "2026 season" },
  { value: 4, suffix: "", label: "First-place finishes", pad: true, note: "incl. two Grand Finals" },
  { value: 117500, prefix: "₹", label: "Prize money earned", format: "lakh" },
  { value: 6, suffix: "", label: "Projects shipped", pad: true, note: "public on GitHub" },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repo: string;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "arbites",
    index: "01",
    title: "AR Bites",
    kicker: "WebAR restaurant menu",
    year: "2026",
    summary:
      "A QR-first restaurant menu that lets diners place a life-size 3D dish on their table with the phone camera — no app install, and no more guessing about portion size.",
    highlights: [
      "QR → menu → AR in a single scan, running on ARCore and ARKit through Google's model-viewer",
      "Interactive GLB dishes with rotate, zoom and real-table placement",
      "Cart, ingredient customisation and live order summary inside a dark, motion-led interface",
    ],
    stack: ["React 19", "Vite", "Tailwind CSS", "Zustand", "model-viewer", "glTF"],
    repo: "https://github.com/adithya6845/AR_MENU",
    accent: "#E9B44C",
  },
  {
    id: "sentinel",
    index: "02",
    title: "Synthetic Sentinel",
    kicker: "AI surveillance mission control",
    year: "2026",
    summary:
      "An AI video-surveillance ecosystem with a real-time mission-control dashboard: YOLOv8 detection, browser-drawn security zones, loitering alerts and natural-language threat queries.",
    highlights: [
      "Live MJPEG feed with HUD overlays and one-click zone drawing directly on the video canvas",
      "Unified threat log for intrusions, suspicious stays and person detections, persisted in SQLite",
      "Llama 3.3 intent engine — say “monitor vehicles only” and the watch reconfigures itself",
    ],
    stack: ["Python", "YOLOv8", "OpenCV", "Flask", "SQLite", "Llama 3.3"],
    repo: "https://github.com/adithya6845/smart_cctv_camera",
    accent: "#6EE7D7",
  },
  {
    id: "meditwin",
    index: "03",
    title: "MediTwin",
    kicker: "Digital-twin healthcare dashboard",
    year: "2026",
    summary:
      "A patient digital twin that lets clinicians run “what if” lifestyle simulations and see predicted cardiovascular and diabetes risk long before it becomes a diagnosis.",
    highlights: [
      "What-if simulator over lifestyle factors, updating predicted risk in real time",
      "ML risk engine served by a FastAPI backend with documented REST endpoints",
      "Continuous-learning loop designed so models can be retrained on new patient data",
    ],
    stack: ["FastAPI", "Python", "ML risk models", "REST", "JavaScript"],
    repo: "https://github.com/adithya6845/Digital",
    accent: "#E9B44C",
  },
  {
    id: "phishing",
    index: "04",
    title: "Phishing Email Classifier",
    kicker: "NLP security filter",
    year: "2025",
    summary:
      "A machine-learning filter that reads an email's language and links, then flags it as phishing or legitimate — a second pair of eyes before anyone clicks.",
    highlights: [
      "Text and URL feature extraction that looks past obvious keywords",
      "Supervised classification pipeline trained and evaluated on labelled email data",
      "Built as a drop-in screening layer for mail gateways and security tooling",
    ],
    stack: ["Python", "scikit-learn", "NLP", "Feature engineering"],
    repo: "https://github.com/adithya6845/Phishing-Email-Classifier",
    accent: "#6EE7D7",
  },
  {
    id: "voice",
    index: "05",
    title: "Voice-based Secure Authentication",
    kicker: "Biometric identity",
    year: "2025",
    summary:
      "Authentication that asks who you are rather than what you remember — verifying identity from the sound of a speaker's voice instead of a password.",
    highlights: [
      "Voice features extracted and matched against an enrolled speaker profile",
      "Passwordless flow designed to resist replay-style impersonation attempts",
      "Foundation for voice-gated access in banking and enterprise applications",
    ],
    stack: ["Python", "Signal processing", "Speaker embeddings", "Biometrics"],
    repo: "https://github.com/adithya6845/Voice-based-Secure-Authentication",
    accent: "#E9B44C",
  },
  {
    id: "inventory",
    index: "06",
    title: "Employee Inventory",
    kicker: "Full-stack asset operations",
    year: "2026",
    summary:
      "An internal operations platform for tracking company assets end to end — assignments, returns and damage evidence with photos — so IT teams stop losing laptops.",
    highlights: [
      "Employee ↔ asset assignment with a complete lifecycle history",
      "Damage reporting backed by photographic evidence for real accountability",
      "MERN stack with a deploy-ready Vercel configuration",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Vercel"],
    repo: "https://github.com/adithya6845/Employee_Inventory_Mangement_System",
    accent: "#6EE7D7",
  },
];

export type Award = {
  place: 1 | 2 | 3;
  event: string;
  track?: string;
  host: string;
  prize: string;
  prizeNote?: string;
  cash?: number;
  highlight?: string;
};

export const awards: Award[] = [
  {
    place: 1,
    event: "Build Bengaluru 2.0",
    host: "Newton School of Technology",
    prize: "₹25,000",
    cash: 25000,
    highlight: "Top prize",
  },
  {
    place: 1,
    event: "Virtuovation 2.0",
    host: "BNM Institute of Technology, Bengaluru",
    prize: "₹20,000",
    cash: 20000,
  },
  {
    place: 1,
    event: "Best Use of Gemma 4",
    track: "Hacktoberfest Hack Day",
    host: "KrowdKraft, Bengaluru",
    prize: "₹10,000",
    prizeNote: "Arduino Uno Q",
    cash: 10000,
  },
  {
    place: 1,
    event: "GenBLAZE 2026",
    host: "AMC Engineering College",
    prize: "₹8,000",
    cash: 8000,
  },
  {
    place: 2,
    event: "Code Spark 2026",
    host: "AMC Engineering College",
    prize: "₹20,000",
    cash: 20000,
  },
  {
    place: 2,
    event: "ImpactX 2026",
    track: "Agentic AI Track",
    host: "RNSIT, Bengaluru",
    prize: "₹10,000",
    cash: 10000,
  },
  {
    place: 2,
    event: "HACK ATTACK 2026",
    host: "AMC Engineering College",
    prize: "₹5,000",
    cash: 5000,
  },
  {
    place: 2,
    event: "Nasiko Build-A-Thon 2026",
    host: "DronaHQ Recognition, Anakin Office, Bengaluru",
    prize: "₹10,000 credits",
    prizeNote: "DronaHQ + goodies",
  },
  {
    place: 2,
    event: "HACKVERSE Hackathon",
    host: "AMC Engineering College",
    prize: "₹2,000",
    cash: 2000,
  },
  {
    place: 2,
    event: "EUREKA Startup Pitching Ideathon 2026",
    host: "AMC Engineering College",
    prize: "Goodies",
  },
  {
    place: 3,
    event: "Build Bengaluru Hackathon 2026",
    host: "Microsoft Luxor Office, Bengaluru",
    prize: "₹5,500",
    prizeNote: "+ ₹10,000 credits",
    cash: 5500,
  },
  {
    place: 3,
    event: "Hacktoberfest Hack Day 2026",
    host: "RV University, Bengaluru",
    prize: "₹2,000",
    prizeNote: "+ ₹10,000 (Arduino Uno Q)",
    cash: 2000,
  },
];

export const awardTotals = {
  cash: 117500,
  credits: 20000,
  first: 4,
  second: 6,
  third: 2,
};

export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  detail: string;
  tags: string[];
  kind: "work" | "study" | "milestone";
};

export const timeline: TimelineEntry[] = [
  {
    period: "Jan — Jun 2026",
    title: "Engineer Intern",
    org: "Vayu Aarambh Innovations",
    detail:
      "Shipped production web features with a professional team: React front ends, Node.js APIs, database design and third-party integrations. Worked across the stack from UI to schema.",
    tags: ["React", "Node.js", "MongoDB", "REST APIs"],
    kind: "work",
  },
  {
    period: "2026",
    title: "Twelve podiums in one season",
    org: "National & campus hackathons",
    detail:
      "Won across agentic AI, healthcare, AR and security tracks — four first places, six second places and two third places, including a first-place finish at Build Bengaluru 2.0.",
    tags: ["Hackathons", "Product", "AI", "AR"],
    kind: "milestone",
  },
  {
    period: "2024 — 2028",
    title: "B.E. Computer Science (AI & ML)",
    org: "AMC Engineering College, Bengaluru",
    detail:
      "Third-year student specialising in artificial intelligence and machine learning, with a focus on computer vision, AR/VR and applied full-stack engineering.",
    tags: ["AI", "ML", "Computer vision"],
    kind: "study",
  },
  {
    period: "2022 — 2024",
    title: "Pre-university, Science",
    org: "Narayana Junior College",
    detail:
      "Science stream with active membership in the coding club and science club — the first place code stopped being homework.",
    tags: ["Coding club", "Science club"],
    kind: "study",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "HTML / CSS"],
  },
  {
    label: "AI / ML & Vision",
    items: ["YOLOv8 / Ultralytics", "OpenCV", "scikit-learn", "NLP", "LLM integration", "Model evaluation"],
  },
  {
    label: "Full-stack",
    items: ["React 19", "Node.js", "Express", "FastAPI", "Flask", "REST APIs", "Tailwind CSS", "Vite"],
  },
  {
    label: "AR / VR & 3D",
    items: ["WebAR", "Google model-viewer", "ARCore / ARKit", "glTF / GLB", "3D interaction"],
  },
  {
    label: "Data",
    items: ["MongoDB", "MySQL", "SQLite", "Schema design", "Zustand"],
  },
  {
    label: "Tooling",
    items: ["Git & GitHub", "Vercel", "Postman", "Linux"],
  },
];

export const marqueeWords = [
  "Computer vision",
  "WebAR",
  "Agentic AI",
  "Full-stack",
  "Digital twins",
  "YOLOv8",
  "React",
  "FastAPI",
  "Prompt engineering",
  "Product design",
];


import type { IndustryData, Candidate } from './types';

export const THEME = {
  bg: "bg-[#050A15]", // Deep Midnight Blue
  cardBg: "bg-[#111827]/80", // Slightly lighter for contrast
  cardBorder: "border-blue-500/20",
  primary: "text-[#3B82F6]", // NxtWave Edge Blue
  primaryBg: "bg-[#3B82F6]",
  accent: "text-[#60A5FA]", // Lighter Blue
  textMain: "text-white",
  textMuted: "text-slate-400"
};

export const INDUSTRY_DATA: IndustryData = {
  Overview: {
    companies: ["90+ Active Partners", "Across 5 Sectors"],
    metrics: { timeToHire: 7, industryAvg: 90, selectionRatio: "1:3", marketRatio: "1:100" },
    competitorA: { name: "Top 10% Performers", hired: "40+", speed: "3 Days" },
    competitorB: { name: "Average Edge Partner", hired: "12+", speed: "7 Days" },
    stacks: [
      { name: "Full Stack (MERN)", available: "350+ Profiles", avgCtc: "₹8-16 LPA", fillTime: "5 Days" },
      { name: "Java / Springboot", available: "280+ Profiles", avgCtc: "₹10-18 LPA", fillTime: "7 Days" },
      { name: "Python / Data", available: "170+ Profiles", avgCtc: "₹12-20 LPA", fillTime: "6 Days" }
    ]
  },
  Fintech: {
    companies: ["Jupiter", "Slice", "Upstox", "Kotak", "Uni Cards", "Volopay"],
    metrics: { timeToHire: 7, industryAvg: 90, selectionRatio: "1:3", marketRatio: "1:100" },
    competitorA: { name: "Leading Neobank", hired: 9, speed: "4 Days" },
    competitorB: { name: "Series B WealthTech", hired: 4, speed: "Final Round" },
    stacks: [
      { name: "Java / Springboot", available: "120+ Profiles", avgCtc: "₹12-18 LPA", fillTime: "6 Days" },
      { name: "Python (Data)", available: "80+ Profiles", avgCtc: "₹14-20 LPA", fillTime: "5 Days" },
      { name: "React / Node.js", available: "100+ Profiles", avgCtc: "₹10-15 LPA", fillTime: "4 Days" }
    ]
  },
  SaaS: {
    companies: ["Leadsquared", "Exotel", "Hiver", "Rocketium", "Springworks"],
    metrics: { timeToHire: 8, industryAvg: 85, selectionRatio: "1:4", marketRatio: "1:120" },
    competitorA: { name: "Global CRM Unicorn", hired: 12, speed: "5 Days" },
    competitorB: { name: "Sales Enablement SaaS", hired: 6, speed: "9 Days" },
    stacks: [
      { name: "MERN Stack", available: "150+ Profiles", avgCtc: "₹8-14 LPA", fillTime: "5 Days" },
      { name: "DevOps / AWS", available: "40+ Profiles", avgCtc: "₹10-16 LPA", fillTime: "8 Days" },
      { name: "Python / Django", available: "60+ Profiles", avgCtc: "₹9-15 LPA", fillTime: "7 Days" }
    ]
  },
  Logistics: {
    companies: ["Uber", "Delhivery", "Shadowfax", "Spinny"],
    metrics: { timeToHire: 6, industryAvg: 80, selectionRatio: "1:3", marketRatio: "1:80" },
    competitorA: { name: "Mobility Giant", hired: 15, speed: "3 Days" },
    competitorB: { name: "Last-Mile Delivery", hired: 8, speed: "Onboarded" },
    stacks: [
      { name: "GoLang", available: "30+ Profiles", avgCtc: "₹18-24 LPA", fillTime: "10 Days" },
      { name: "React Native", available: "80+ Profiles", avgCtc: "₹12-18 LPA", fillTime: "4 Days" },
      { name: "Backend (Node)", available: "90+ Profiles", avgCtc: "₹10-16 LPA", fillTime: "5 Days" }
    ]
  },
  Consumer: {
    companies: ["MagicPin", "Stanza Living", "Stan", "Flam App", "Frnd"],
    metrics: { timeToHire: 5, industryAvg: 75, selectionRatio: "1:5", marketRatio: "1:150" },
    competitorA: { name: "Hyperlocal Giant", hired: 18, speed: "2 Days" },
    competitorB: { name: "Social Gaming App", hired: 7, speed: "4 Days" },
    stacks: [
      { name: "Flutter / React Native", available: "110+ Profiles", avgCtc: "₹10-16 LPA", fillTime: "3 Days" },
      { name: "Unity (Gaming)", available: "40+ Profiles", avgCtc: "₹8-14 LPA", fillTime: "7 Days" },
      { name: "Backend (Node/Go)", available: "60+ Profiles", avgCtc: "₹12-18 LPA", fillTime: "5 Days" }
    ]
  },
  Enterprise: {
    companies: ["Brillio", "Virtusa", "Infosys", "Techolution", "QAD"],
    metrics: { timeToHire: 10, industryAvg: 95, selectionRatio: "1:4", marketRatio: "1:90" },
    competitorA: { name: "Global IT Consultancy", hired: 45, speed: "8 Days" },
    competitorB: { name: "Digital Transformation", hired: 22, speed: "12 Days" },
    stacks: [
      { name: "Java Full Stack", available: "180+ Profiles", avgCtc: "₹6-10 LPA", fillTime: "7 Days" },
      { name: "C# / .NET Core", available: "120+ Profiles", avgCtc: "₹6-12 LPA", fillTime: "9 Days" },
      { name: "Data Engineering", available: "60+ Profiles", avgCtc: "₹8-14 LPA", fillTime: "11 Days" }
    ]
  }
};

export const TECH_ROLES = {
  "Frontend Engineering": ["React.js Developer", "Angular Developer", "Vue.js Developer", "Next.js Developer", "Senior Frontend Engineer", "UI/UX Engineer"],
  "Backend Engineering": ["Node.js Developer", "Java Spring Boot Developer", "Python Django Developer", "GoLang Developer", ".NET Core Developer", "PHP/Laravel Developer", "Senior Backend Engineer"],
  "Full Stack Engineering": ["MERN Stack Developer", "MEAN Stack Developer", "Java Full Stack Developer", "Python Full Stack Developer", "DotNet Full Stack Developer"],
  "Mobile Development": ["React Native Developer", "Flutter Developer", "iOS Developer (Swift)", "Android Developer (Kotlin)", "Mobile Architect"],
  "Data Science & AI": ["Data Scientist", "Data Engineer", "Machine Learning Engineer", "AI Researcher", "Computer Vision Engineer", "NLP Engineer"],
  "Cloud & DevOps": ["DevOps Engineer", "AWS Solutions Architect", "Site Reliability Engineer (SRE)", "Cloud Security Engineer", "Kubernetes Administrator"],
  "QA & Testing": ["SDET (Software Dev Engineer in Test)", "Automation QA Engineer", "Performance Testing Engineer"]
};

export const LOCATIONS = ["Remote", "Bangalore", "Hyderabad", "Mumbai", "Delhi NCR (Gurgaon/Noida)", "Pune", "Chennai", "Kolkata"];
export const CTC_RANGES = ["8 - 12 LPA", "12 - 20 LPA", "20 - 30 LPA", "30 - 50 LPA", "50+ LPA"];

export const GENERATE_MOCK_CANDIDATES = (role?: string): Candidate[] => [
    { id: "C-4921", name: "Sravya", role: role || "Frontend Specialist", score: 98, college: "IIT Madras, B.Tech CS (2024)", stack: ["React", "Next.js", "TypeScript", "Tailwind"], project: "Built a real-time collaboration tool using WebSockets handling 10k+ concurrent connections.", availability: "Immediate", metrics: { dsa: 60, codingSpeed: 75, csFundamentals: 33, communication: 5 }, rank: "TOP 0.2076%" },
    { id: "C-8832", name: "Rahul", role: role ? role.replace("Developer", "Engineer") : "Full Stack Developer", score: 95, college: "NIT Trichy, B.Tech ECE (2024)", stack: ["Node.js", "React", "MongoDB", "AWS"], project: "Developed a scalable e-commerce platform with microservices architecture.", availability: "Immediate", metrics: { dsa: 55, codingSpeed: 80, csFundamentals: 40, communication: 4.5 }, rank: "TOP 0.5%" },
    { id: "C-3301", name: "Arjun", role: "Backend Engineer", score: 97, college: "IIIT Hyderabad, B.Tech CS (2024)", stack: ["Python", "Django", "PostgreSQL", "Docker"], project: "Created a high-throughput API for data processing reducing latency by 40%.", availability: "1 Week", metrics: { dsa: 65, codingSpeed: 70, csFundamentals: 38, communication: 4 }, rank: "TOP 0.3%" },
    { id: "C-1290", name: "Priya", role: "React Native Developer", score: 92, college: "BITS Pilani, B.E CS (2024)", stack: ["React Native", "Redux", "Firebase", "iOS/Android"], project: "Published 2 apps on Play Store with 10k+ downloads and 4.5 star rating.", availability: "Immediate", metrics: { dsa: 50, codingSpeed: 85, csFundamentals: 30, communication: 5 }, rank: "TOP 1.2%" }
];

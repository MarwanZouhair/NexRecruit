/**
 * DEMO MODE DATA — only used when DEMO_MODE = true in constants/demo.ts.
 * These are labeled placeholder jobs used for offline/demo runs only.
 * In production this data is replaced entirely by the real API (/jobs endpoint).
 * See services/jobs.ts for how DEMO_MODE is applied.
 */

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode?: "Remote" | "Hybrid" | "On-site";
  salary: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  tags: string[];
  aiMatchScore?: number;
  aiMatchDescription?: string;
  description: string;
};

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Frontend Engineer (React Native)",
    company: "Nova Robotics",
    location: "Milan, IT",
    workMode: "Hybrid",
    salary: "RAL 32k - 42k",
    type: "Full-time",
    tags: ["React Native", "TypeScript", "Mobile"],
    aiMatchScore: 91,
    aiMatchDescription:
      "Excellent fit for your mobile stack and strong alignment with product delivery needs.",
    description:
      "Build and maintain cross-platform mobile experiences for robotics operators.",
  },
  {
    id: "2",
    title: "Machine Learning Engineer",
    company: "Helix Labs",
    location: "Remote, EU",
    workMode: "Remote",
    salary: "RAL 40k - 55k",
    type: "Full-time",
    tags: ["Python", "PyTorch", "MLOps"],
    aiMatchScore: 88,
    aiMatchDescription:
      "Strong technical match in ML engineering and deployment practices for production workloads.",
    description:
      "Design and deploy production ML pipelines for predictive diagnostics.",
  },
  {
    id: "3",
    title: "Cloud DevOps Specialist",
    company: "SkyGrid Systems",
    location: "Turin, IT",
    workMode: "On-site",
    salary: "RAL 38k - 50k",
    type: "Contract",
    tags: ["AWS", "Kubernetes", "Terraform"],
    aiMatchScore: 79,
    aiMatchDescription:
      "Good infrastructure match, with partial overlap in observability and release automation depth.",
    description:
      "Automate CI/CD and infrastructure for distributed STEM platforms.",
  },
  {
    id: "4",
    title: "Data Analyst Intern",
    company: "QuantFlow",
    location: "Bologna, IT",
    workMode: "Hybrid",
    salary: "Rimborso 800 - 1k EUR / mese",
    type: "Internship",
    tags: ["SQL", "Power BI", "Statistics"],
    aiMatchScore: 73,
    aiMatchDescription:
      "Fair match for analytics foundations; role is better suited if you want to grow BI reporting skills.",
    description:
      "Support analytics and dashboarding for hiring intelligence reports.",
  },
  {
    id: "5",
    title: "Embedded Systems Engineer",
    company: "Orion Mobility",
    location: "Rome, IT",
    workMode: "On-site",
    salary: "RAL 34k - 44k",
    type: "Full-time",
    tags: ["C++", "RTOS", "CAN"],
    aiMatchScore: 84,
    aiMatchDescription:
      "Solid fit for embedded architecture and low-level performance constraints in mobility products.",
    description:
      "Develop firmware for next-generation electric mobility devices.",
  },
  {
    id: "6",
    title: "Backend Engineer (Node.js)",
    company: "CoreSignal",
    location: "Remote, IT",
    workMode: "Remote",
    salary: "RAL 33k - 45k",
    type: "Full-time",
    tags: ["Node.js", "PostgreSQL", "REST"],
    aiMatchScore: 87,
    aiMatchDescription:
      "Great alignment with your backend toolkit and API-focused product development experience.",
    description:
      "Build scalable APIs powering candidate-job matching for STEM roles.",
  },
  {
    id: "7",
    title: "Cybersecurity Analyst",
    company: "AegisNet",
    location: "Florence, IT",
    workMode: "Hybrid",
    salary: "RAL 32k - 42k",
    type: "Full-time",
    tags: ["SIEM", "SOC", "Threat Detection"],
    aiMatchScore: 76,
    aiMatchDescription:
      "Moderate fit with strong incident response overlap but less coverage on enterprise compliance workflows.",
    description:
      "Monitor and respond to security events across cloud-native stacks.",
  },
  {
    id: "8",
    title: "QA Automation Engineer",
    company: "ByteForge",
    location: "Naples, IT",
    workMode: "Hybrid",
    salary: "RAL 28k - 36k",
    type: "Full-time",
    tags: ["Playwright", "Jest", "CI"],
    aiMatchScore: 82,
    aiMatchDescription:
      "Strong quality engineering fit with good overlap on modern E2E testing and CI reliability goals.",
    description:
      "Create reliable end-to-end automation for high-traffic recruiting tools.",
  },
  {
    id: "9",
    title: "Biomedical Data Scientist",
    company: "MedAxis",
    location: "Pisa, IT",
    workMode: "On-site",
    salary: "RAL 38k - 52k",
    type: "Contract",
    tags: ["R", "Python", "Healthcare AI"],
    aiMatchScore: 80,
    aiMatchDescription:
      "Good domain and modeling alignment, especially for applied clinical prediction tasks.",
    description:
      "Model clinical data to support evidence-driven biotech recruiting.",
  },
  {
    id: "10",
    title: "Product Engineer (STEM Platform)",
    company: "NexRecruit", // DEMO REBRAND
    location: "Remote",
    workMode: "Remote",
    salary: "RAL 36k - 48k",
    type: "Full-time",
    tags: ["React", "Node.js", "UX"],
    aiMatchScore: 90,
    aiMatchDescription:
      "Excellent end-to-end match across product delivery, frontend craft, and backend feature ownership.",
    description:
      "Ship full-stack product features for a STEM-focused talent marketplace.",
  },
];

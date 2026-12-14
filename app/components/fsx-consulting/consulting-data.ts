export type ConsultingService = {
  id:
    | "assessment"
    | "strategy-roadmap"
    | "advisory"
    | "program-design"
    | "oversight";
  label: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
};

export const consultingServices: ConsultingService[] = [
  {
    id: "assessment",
    label: "Assessment",
    title: "AI Readiness Assessment",
    description:
      "We review your organisation's people, processes, data and technology to identify strengths, gaps and priority actions. The assessment provides a practical view of what needs to be in place before AI adoption.",
    image: {
      src: "/consulting-ai-readiness.webp",
      alt: "AI readiness assessment workshop with scorecard dashboard",
    },
  },
  {
    id: "strategy-roadmap",
    label: "Strategy & Roadmap",
    title: "AI Strategy & Roadmap",
    description:
      "We help define your AI priorities and develop a phased roadmap that connects potential use cases with organisational goals, available resources and measurable outcomes.",
    image: {
      src: "/consulting-strategy-roadmap.webp",
      alt: "AI strategy roadmap presentation in a boardroom",
    },
  },
  {
    id: "advisory",
    label: "Advisory",
    title: "Digital Transformation Advisory",
    description:
      "We advise on the organisational changes that support digital transformation, including governance, change management, operating models and programme design.",
    image: {
      src: "/consulting-advisory.webp",
      alt: "Digital transformation advisory session with AI governance framework",
    },
  },
  {
    id: "program-design",
    label: "Program Design",
    title: "Innovation Programme Design",
    description:
      "We help develop challenge frameworks, source relevant problems, structure participation and plan delivery for innovation programmes.",
    image: {
      src: "/consulting-program-design.webp",
      alt: "Innovation program design workshop with AI capability board",
    },
  },
  {
    id: "oversight",
    label: "Oversight",
    title: "Execution Oversight",
    description:
      "Where engaged, we support programme coordination, delivery tracking, vendor engagement and accountability against agreed milestones and outcomes.",
    image: {
      src: "/consulting-execution-oversight.webp",
      alt: "Execution oversight dashboard presentation",
    },
  },
];

export const workWithAudiences = [
  "Financial Institutions",
  "Health & Education Institutions",
  "Enterprise Organisations",
  "Government Agencies",
  "Founders & Early Stage Startups",
  "Innovation Programs",
];

export const serviceTypeOptions = [
  "AI Readiness Assessment",
  "AI Strategy & Roadmap",
  "AI Workforce Development",
  "AI Solution Development",
  "Technology Implementation",
  "Venture Building",
  "Innovation Programme Design",
  "Partnership Enquiry",
];

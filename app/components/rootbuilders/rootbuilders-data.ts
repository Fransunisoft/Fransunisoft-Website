export type StackCard = {
  id: string;
  title: string;
  description: string;
  color: string;
  image?: string;
};

export const rootBuildersApplicationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSc07jkQrxzrXlAMuykYnvouWHBQfSv3Y8I1knfbfU2pfpSkXA/viewform?usp=preview";

export const stackCards: StackCard[] = [
  {
    id: "real-problems",
    title: "Real Challenges",
    description:
      "Projects are based on challenges submitted by organisations, startups, public institutions or other partners. Each challenge is reviewed and scoped before it is included in a cohort.",
    color: "#b54c26",
    image: "/rootbuilders-stack-real-problems.webp",
  },
  {
    id: "supervised",
    title: "Guided Delivery",
    description:
      "Participants work with mentors, reviewers and programme leads who provide guidance as teams develop and test their solutions.",
    color: "#093A6D",
    image: "/rootbuilders-stack-real-problems.webp"
  },
  {
    id: "pipeline",
    title: "Builder Opportunities",
    description:
      "RootBuilders helps participants develop practical experience and may connect them to ventures, projects and opportunities across the Fransunisoft ecosystem and partner network. Opportunities depend on programme needs and availability.",
    color: "#373737",
    image: "/rootbuilders-stack-real-problems.webp"
  },
  {
    id: "integrated",
    title: "AI in the Workflow",
    description:
      "Participants explore how AI tools can support research, design, development, testing and decision making, with appropriate human review.",
    color: "#12675f",
    image: "/rootbuilders-stack-real-problems.webp"
  },
];

export const eligibilityCards = [
  {
    title: "All Skill Levels",
    text: "Applicants with different levels of experience are welcome where they meet the requirements of the selected track and are ready to commit to the programme.",
  },
  {
    title: "Career Switchers",
    text: "Transitioning into AI and technology with real project experience that stands out.",
  },
  {
    title: "Students & NYSC",
    text: "Students and National Youth Service Corps members can use the programme to develop practical skills and build project experience alongside their studies or service year.",
  },
  {
    title: "Working Professionals",
    text: "Upskill and build your AI and tech portfolio while maintaining your current role.",
  },
];

export const requirements = [
  ["Age", "18 to 55."],
  ["Location", "Africa focused, with Nigeria as the primary starting point. Remote first, with in person events."],
  ["Commitment", "10–15 hours per week over a 12-week (three-month) cohort cycle, including weekly check-ins, scheduled sessions and milestone deliverables."],
];

export const tracks = [
  ["Product Management", "AI driven roadmapping and prioritisation"],
  ["Data Analysis & Visualisation", "AI insights and intelligence"],
  ["AI Engineering", "Building intelligent systems and models"],
  ["UI/UX Design", "Human centred AI product design"],
  ["Frontend Development", "AI enhanced user experiences"],
  ["Quality Assurance", "Automated and AI assisted testing"],
  ["Cybersecurity", "AI powered threat detection and response"],
  ["DevOps & Cloud Computing", "AI deployment infrastructure"],
  ["Backend Development", "Scalable AI ready infrastructure"],
  ["Hardware & Robotics Engineering", "Physical AI systems"],
];

export const faqs = [
  {
    question: "What is RootBuilders?",
    answer: "RootBuilders is Fransunisoft's builder ecosystem and execution platform. It brings builders, founders and organisations together to work on real operational challenges and develop technology solutions through structured cohorts.",
  },
  {
    question: "How do I join?",
    answer: "Register through the RootBuilders platform and select the relevant application path. The available routes and application requirements are shown on the platform when a cohort is open.",
  },
  {
    question: "Do I get a certificate?",
    answer: "Participants who meet the programme's completion requirements may receive a certificate. The completion requirements for each cohort are shared when the cohort opens.",
  },
  {
    question: "What do I need to apply as a founder?",
    answer: "Your startup stage, a problem statement (100 to 600 characters), your target customer, team size, and a motivation statement. A startup name is optional if you're at the idea stage.",
  },
  {
    question: "What happens after an organisation submits a challenge?",
    answer: "The team reviews the submission for relevance, clarity and suitability. Fransunisoft may approve it, request more information or explain why it is not suitable for the current cohort.",
  },
  {
    question: "What is Demo Day / the Showcase?",
    answer: "It is an in person, virtual or hybrid event where teams present what they've built. A public pre event page features event details and participating teams. After the event, an archive page summarises the outcomes and provides links to the demos.",
  },
];

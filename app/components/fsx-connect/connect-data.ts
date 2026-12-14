export type ConnectAudienceId = "mentors" | "partners" | "investors";

export type ConnectAudience = {
  id: ConnectAudienceId;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  modal: {
    title: string;
    image: {
      src: string;
      alt: string;
    };
    bullets: string[];
  };
};

export const connectAudiences: ConnectAudience[] = [
  {
    id: "mentors",
    eyebrow: "Join as a Mentor or Advisor",
    title: "For mentors and advisors",
    subtitle: "Join as a Mentor or Advisor",
    description:
      "We connect professionals across AI, technology, product, finance, policy and ecosystem development with opportunities to mentor builders, advise ventures and contribute specialist knowledge.",
    image: {
      src: "/connect-modal-mentors.webp",
      alt: "FSX Connect mentoring builders session",
    },
    modal: {
      title: "For mentors and advisors",
      image: {
        src: "/connect-modal-mentors.webp",
        alt: "FSX Connect mentors and advisors modal image",
      },
      bullets: [
        "Mentor RootBuilders and FSX Academy teams through real product and venture challenges",
        "Share domain expertise across AI, technology, product, finance, policy, and growth",
        "Support ventures with go to market, investor readiness, and operational decision making",
        "Participate in expert sessions, reviews, workshops, and venture advisory engagements",
      ],
    },
  },
  {
    id: "partners",
    eyebrow: "Partner With Fransunisoft",
    title: "For Partners and Institutions",
    subtitle: "Partner With Fransunisoft",
    description:
      "We work with universities, public institutions, development organisations, businesses and ecosystem bodies to explore collaboration on talent development, innovation programmes, research and technology adoption.",
    image: {
      src: "/connect-modal-partners.webp",
      alt: "FSX Connect partnership handshake",
    },
    modal: {
      title: "For Partners and Institutions",
      image: {
        src: "/connect-modal-partners.webp",
        alt: "FSX Connect partners and institutions modal image",
      },
      bullets: [
        "Co design talent, innovation, and venture building programmes",
        "Access skilled RootBuilders teams for real world projects",
        "Launch joint research, digital transformation, and capacity building initiatives",
        "Support entrepreneurship, AI adoption, and technology ecosystem development",
        "Connect with founders, mentors, experts, and emerging ventures across the FSX network",
      ],
    },
  },
  {
    id: "investors",
    eyebrow: "Access the FSX Deal Flow",
    title: "For investors",
    subtitle: "Access the FSX Deal Flow",
    description:
      "FSX Connect can introduce interested investors to ventures and products developed within the Fransunisoft ecosystem. Any investment opportunity is subject to independent due diligence and terms agreed with the venture.",
    image: {
      src: "/connect-modal-investors.webp",
      alt: "FSX Connect investor deal flow",
    },
    modal: {
      title: "For investors",
      image: {
        src: "/connect-modal-investors.webp",
        alt: "FSX Connect investors modal image",
      },
      bullets: [
        "Early access to ventures developed within FSX Labs",
        "Opportunities from founders and RootBuilders teams with working products",
        "Execution oversight and venture support from FSX",
        "Visibility into product progress, team capability and market validation, where available",
        "Opportunities to engage ventures before wider fundraising rounds",
      ],
    },
  },
];

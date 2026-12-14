"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./StackCards.module.css";

import Stack1 from "./images/strategy.webp";
import Stack2 from "./images/aiworkforce.webp";
import Stack3 from "./images/aisolutions.webp";
import Stack4 from "./images/innovationprogram.webp";
import Stack5 from "./images/venturebuilding.webp";
import Stack6 from "./images/technology.webp";

gsap.registerPlugin(ScrollTrigger);
const TOP_STEP = 16; // px — controls the peek visible at the TOP
const RIGHT_STEP = 14;
export default function StackCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

      cards.forEach((card, index) => {
        // the last card has nothing stacking on top of it, so it never shrinks
        if (index === cards.length - 1) return;

        gsap.to(card, {
          scale: 0.94,
          ease: "none",
          transformOrigin: "top center", // keep the top edge fixed so the peek strip stays clean
          scrollTrigger: {
            trigger: card,
            start: "top top+=90",
            // tie the end to when the NEXT card (or the last one) reaches the top,
            // so the shrink plays out over the full time this card is covered
            endTrigger: cards[index + 1],
            end: "top top+=90",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const StackCardDetails = [
    {
      imgsrc: Stack1,
      title: "AI Strategy & Advisory",
      textColor: "text-white",
      bg: "bg-[#125C57]",
      description:
        "We help organisations identify where AI can add value, assess their readiness, prioritise relevant use cases and develop a practical roadmap for adoption. We also support governance and implementation planning so that strategy is connected to delivery.",
      idealFor:
        "Businesses, public institutions, financial services organisations and development organisations exploring or expanding their use of AI.",
      idealForColor: "text-white",
    },
    {
      imgsrc: Stack2,
      title: "AI Workforce Transformation",
      textColor: "text-black",
      bg: "bg-accent-500",
      description:
        "We help leaders and teams build the knowledge and practical skills to work with AI. Programmes can be designed for executives, technical teams and operational staff, based on organisational needs and existing capability.",
      idealFor:
        "Organisations preparing their people to use, manage and support AI enabled ways of working.",
      idealForColor: "text-black",
    },
    {
      imgsrc: Stack3,
      title: "AI Solution Development",
      textColor: "text-white",
      bg: "bg-primary-500",
      description:
        "We design and develop digital and AI enabled tools, products and platforms around defined user and operational needs. Solutions may include workflow automation, data driven applications and other use case specific tools, subject to technical and data requirements.",
      idealFor:
        "Organisations and founders that need a tailored digital product or technology solution.",
      idealForColor: "text-white",
    },
    {
      imgsrc: Stack4,
      title: "Innovation Programs",
      textColor: "text-black",
      bg: "bg-[#e9f6f5]",
      description:
        "We design and support innovation programmes, challenge based cohorts, problem solving sprints and hackathons that connect clearly defined organisational challenges with builders, experts and potential solution teams.",
      idealFor:
        "Public institutions, development organisations and businesses seeking structured ways to source and test solutions.",
      idealForColor: "text-[#20a89f]",
    },
    {
      imgsrc: Stack5,
      title: "Venture Building",
      textColor: "text-black",
      bg: "bg-[#FFF0eb]",
      description:
        "We work with founders and organisations to develop and validate technology ventures, from shaping an idea and building an initial product to exploring routes to market. Any co founding or equity arrangement is agreed on a case by case basis.",
      idealFor:
        "Founders and organisations developing new digital products or venture ideas.",
      idealForColor: "text-[#ff895D]",
    },
    {
      imgsrc: Stack6,
      title: "Technology Enablement",
      textColor: "text-black",
      bg: "bg-[#E7EEF5]",
      description:
        "We support the technical foundations required to build and operate digital products, including cloud architecture, systems integration, data pipelines, product engineering and ongoing technical support.",
      idealFor:
        "Organisations modernising existing systems or developing new digital infrastructure.",
      idealForColor: "text-[#0d519a]",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-7xl section-layout"
    >
      {StackCardDetails.map((stack, index) => (
        // OUTER wrapper: this is what's sticky, and its top offset per index
        // is what creates the peeking-strip effect from earlier cards
        <div
          key={index}
          className="sticky mb-16 sm:mb-28"
          style={{
            top: `${90 + index * TOP_STEP}px`,
            zIndex: index + 1,
            "--stack-top": `${90 + index * TOP_STEP}px`,
          } as CSSProperties}
        >
          {/* INNER wrapper: this is what GSAP scales, kept separate from the
              sticky element so scaling never fights with sticky positioning */}
          <div
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            tabIndex={0}
            role="region"
            aria-label={stack.title}
            className={`${styles.mobileCard} flex flex-col items-center gap-5 rounded-[20px] p-5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.25)] ring-1 ring-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 sm:rounded-[28px] sm:p-6 lg:flex-row lg:gap-8 ${stack.bg}`}
          >
            {/* Image */}
            <div className="w-full lg:w-1/2">
              <Image
                src={stack.imgsrc}
                alt={stack.title}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="w-full rounded-xl object-cover lg:rounded-2xl"
              />
            </div>

            {/* Text */}
            <div className="w-full lg:w-1/2">
              <h3
                className={`text-xl font-bold leading-tight lg:text-2xl ${stack.textColor}`}
              >
                {stack.title}
              </h3>

              <p
                className={`mt-3 text-sm leading-6 lg:text-base lg:leading-7 ${stack.textColor}`}
              >
                {stack.description}
              </p>

              <div
                className={`mt-5 border-t pt-4 ${
                  stack.textColor === "text-white"
                    ? "border-white/20"
                    : "border-neutral-300"
                }`}
              >
                <h4 className={`text-sm font-semibold ${stack.idealForColor}`}>
                  Ideal For
                </h4>

                <p
                  className={`mt-2 text-sm leading-6 lg:text-base lg:leading-7 ${stack.textColor}`}
                >
                  {stack.idealFor}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* spacer so the last card gets to fully settle before the section ends */}
      <div className="h-[50vh]" aria-hidden />
    </section>
  );
}

"use client";

import { useState } from "react";
import { ReactNode } from "react";
import { StaticImageData } from "next/image";

import consult from "@/app/components/HomeComponent/images/consult.png";
import academy from "@/app/components/HomeComponent/images/Academy.png";
import labs from "@/app/components/HomeComponent/images/labs.png";
import tech from "@/app/components/HomeComponent/images/Tech.png";
import events from "@/app/components/HomeComponent/images/Event.png";
import connect from "@/app/components/HomeComponent/images/connect.png";

import arrowImage from "@/app/components/HomeComponent/images/offActive.png";
import activeArrow from "@/app/components/HomeComponent/images/active.png";

import ConsultComponents from "./ConsultComponents";

export interface MenuItem {
  imgSrc: StaticImageData;
  menu: string;
  headingCard: string;
  subheading: string;
  message: ReactNode;
  buttonDetails: string;
}

export default function ConsultMenu() {
  // First menu is active by default
  const [activeIndex, setActiveIndex] = useState(0);

  const menu: MenuItem[] = [
    {
      imgSrc: consult,
      menu: "Consulting",
      headingCard: "FSX Consulting",
      subheading: "AI Strategy & Transformation",
      message: (
        <>
          We help organisations identify AI opportunities, assess readiness,
          develop adoption roadmaps and plan for responsible implementation.
          Where agreed, we also support delivery oversight.
        </>
      ),
      buttonDetails: "Explore FSX Consulting",
    },

    {
      imgSrc: academy,
      menu: "Academy",
      headingCard: "FSX Academy",
      subheading: "AI Talent & Workforce Development",
      message: (
        <>
          We develop AI literacy, technical skills and practical workforce
          capabilities through learning programmes for organisations and
          individual builders.
        </>
      ),
      buttonDetails: "Explore FSX Academy",
    },

    {
      imgSrc: labs,
      menu: "Labs",
      headingCard: "FSX Labs",
      subheading: "AI Products & Venture Studio",
      message: (
        <>
          We develop AI enabled products, MVPs and technology ventures,
          combining product thinking, technical capability and structured
          execution to move ideas towards launch.
        </>
      ),
      buttonDetails: "Explore FSX Labs",
    },

    {
      imgSrc: tech,
      menu: "Tech",
      headingCard: "FSX Tech",
      subheading: "Implementation & Infrastructure",
      message: (
        <>
          We provide engineering and implementation support, including systems
          integration and the technology infrastructure needed to operate
          reliable digital and AI enabled solutions.
        </>
      ),
      buttonDetails: "Explore FSX Tech",
    },

    {
      imgSrc: events,
      menu: "Events",
      headingCard: "FSX Events",
      subheading: "Innovation Programs & Ecosystem",
      message: (
        <>
          We design and deliver innovation programmes, summits, demo days and
          ecosystem events that bring organisations, builders, investors and
          public institutions together around practical challenges and
          opportunities.
        </>
      ),
      buttonDetails: "Explore FSX Events",
    },

    {
      imgSrc: connect,
      menu: "Connect",
      headingCard: "FSX Connect",
      subheading: "Network, Mentors & Partnership",
      message: (
        <>
          We connect mentors, advisers, institutional partners and investors
          with organisations, founders and builders across the Fransunisoft
          ecosystem.
        </>
      ),
      buttonDetails: "Explore FSX Connect",
    },
  ];

  const activeMenu = menu[activeIndex];

  return (
    <div>
      <section className="">
        <ConsultComponents
          menu={menu}
          activeIndex={activeIndex}
          onMenuClick={setActiveIndex}
          activeArrowImage={activeArrow}
          inactiveArrowImage={arrowImage}
          imageContainer={activeMenu.imgSrc}
          menutitle={activeMenu.menu}
          boxDetailsh1={activeMenu.headingCard}
          boxdetailssubHeading={activeMenu.subheading}
          details={activeMenu.message}
          buttonDetails={activeMenu.buttonDetails}
        />
      </section>
    </div>
  );
}
"use client";
import HeroSection from "../shared/HeroSection";

export default function LabsHero() {
  return (
    <HeroSection
      title={
        <>
          Technology That Works. Infrastructure That Scales.

        </>
      }
      description="FSX Tech is Fransunisoft's engineering and implementation unit. It supports the design, integration and maintenance of digital systems and infrastructure, with attention to reliability, security, performance and the needs of the operating environment."
      image={{
        src: "/fsxtechPhoto.webp",
        alt: "FSX Consulting AI strategy advisory meeting",
        width: 1824,
        height: 1308,
      }}
      primaryAction={{
        label: "Talk to FSX Tech",
        href: "#contact",
        variant: "primary",
      }}
    />

  )
}

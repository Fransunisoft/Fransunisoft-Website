"use client";
import HeroSection from "../shared/HeroSection";

export default function LabsHero() {
  return (
  <HeroSection
          title={
            <>
              Where <span className="text-primary font-bold!  text-3xl! sm:text-5xl!">AI Products </span>
            Are Built and <span className="text-primary font-bold! text-3xl! sm:text-5xl!">Ventures</span> Are Born
            </>
          }
          description="FSX Labs works with organisations and founders to shape digital products, develop and test minimum viable products (MVPs), and explore technology ventures. The work begins with a clear problem, user need and product objective."
          image={{
            src: "/fsxlabPhoto.webp",
            alt: "FSX Consulting AI strategy advisory meeting",
            width: 1824,
            height: 1308,
          }}
          primaryAction={{
            label: "Talk to FSX Labs",
            href: "#contact",
            variant: "primary",
          }}
        />
    
  )
}

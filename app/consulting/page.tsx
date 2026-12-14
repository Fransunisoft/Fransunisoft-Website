import ConsultingServices from "@/app/components/fsx-consulting/ConsultingServices";
import WhoWeWorkWith from "@/app/components/fsx-consulting/WhoWeWorkWith";
import PreFooter from "@/app/components/layout/PreFooter";
import HeroSection from "@/app/components/shared/HeroSection";

export default function ConsultingPage() {
  return (
    <main className="bg-background text-neutral-primary">
      <HeroSection
        title={
          <>
            AI Strategy.
            <br />
            Transformation
            Advisory.<span className="text-primary font-bold!  text-3xl! sm:text-5xl!">Measurable Outcomes.</span>
          </>
        }
        description="FSX Consulting helps organisations understand where AI can add value, assess their readiness and develop practical adoption roadmaps. We support transformation planning, governance and implementation oversight, with recommendations shaped by each organisation's context."
        image={{
          src: "/consulting-hero.webp",
          alt: "FSX Consulting AI strategy advisory meeting",
          width: 1824,
          height: 1308,
        }}
        primaryAction={{
          label: "Book a Session",
          href: "#contact",
          variant: "primary",
        }}
      />

      <ConsultingServices />
      <WhoWeWorkWith />
      <PreFooter />
    </main>
  );
}

import AcademyCapabilitySection from "@/app/components/fsx-academy/AcademyCapabilitySection";
import AcademyTracks from "@/app/components/fsx-academy/AcademyTracks";
import PreFooter from "@/app/components/layout/PreFooter";
import HeroSection from "@/app/components/shared/HeroSection";

export default function AcademyPage() {
  return (
    <main className="bg-background text-neutral-primary">
      <HeroSection
        title={
          <>
            A Workforce Ready for
            AI. Built by <span className=" text-3xl! sm:text-5xl! text-primary-500 font-semibold!">
              Fransunisoft.
            </span>
          </>
        }
        description="FSX Academy develops AI and technology capabilities through learning programmes for organisations and individuals. Our focus is on practical knowledge that people can apply in their work and projects."
        image={{
          src: "/academy-hero.webp",
          alt: "FSX Academy workforce training session",
          width: 2670,
          height: 1865,
        }}
        primaryAction={{
          label: "Join Us",
          href: "#who-we-serve",
          variant: "primary",
        }}
        secondaryAction={{
          label: "Explore All Benefits",
          href: "#tracks",
          variant: "outline",
          trailingArrow: true,
        }}
      />

      <section id="who-we-serve" className="section-layout bg-background">
        <div className="flex items-center gap-4">
          <p className=" font-extrabold whitespace-nowrap uppercase text-primary-600">
            01: Who We Serve
          </p>
          <div className="h-px flex-1 bg-neutral-card-border" />
        </div>
        <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-neutral-primary">
          Develop AI Capability Across
          <br />
          Your Organisation
        </h2>
      </section>

      <AcademyCapabilitySection />

      <div id="tracks">
        <AcademyTracks />
      </div>

      <PreFooter />
    </main>
  );
}

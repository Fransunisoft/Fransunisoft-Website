import EventTypesSection from "@/app/components/fsx-events/EventTypesSection";
import PreFooter from "@/app/components/layout/PreFooter";
import HeroSection from "@/app/components/shared/HeroSection";

export default function EventsPage() {
  return (
    <main className="bg-background text-neutral-primary">
      <HeroSection
        title={
          <>
            Bringing Organisations,
            <br />
            Builders and Ideas
            <br />
            Together.
          </>
        }
        description="FSX Events designs and delivers innovation programmes and events that connect organisations, builders, founders and ecosystem partners. Activities may include summits, challenge programmes, workshops, demo days and stakeholder convenings."
        image={{
          src: "/events-hero.webp",
          alt: "FSX Events innovation ecosystem gathering",
          width: 2675,
          height: 1870,
        }}
        primaryAction={{
          label: "Partner With FSX Events",
          href: "#event-types",
          variant: "primary",
        }}
        secondaryAction={{
          label: "Submit an Innovation Challenge",
          href: "#event-types",
          variant: "outline",
          trailingArrow: true,
        }}
      />

      <div id="event-types">
        <EventTypesSection />
      </div>

      <PreFooter />
    </main>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, Check, Star } from "lucide-react";
import HeroSection from "@/app/components/shared/HeroSection";
import ContactSection from "@/app/components/layout/ContactSection";
import { buttonVariants } from "@/app/components/ui/Button";
import { cn } from "@/app/lib/utils";
import { cohorts, levels, outcomes, packages, reasons, registrationUrl } from "./content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Claude AI Architect Accelerator | Fransunisoft",
  description: "A structured learning programme introducing participants to Claude and AI workflows, with progression into more technical topics. Delivered in Nigeria by Fransunisoft in collaboration with Biz Boosters Academy.",
};

function RegisterLink({ children = "Register your Interest", accent = false }: { children?: ReactNode; accent?: boolean }) {
  return <a href={registrationUrl} className={cn(buttonVariants({ variant: accent ? "accent" : "primary" }), styles.button, accent && styles.accentButton)}>{children}<ArrowRight size={20} aria-hidden="true" /></a>;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export default function ClaudeAcceleratorPage() {
  return (
    <main>
      <div className={styles.page}>
        <HeroSection
          className={styles.hero}
          eyebrow={<p className={styles.partner}><span aria-hidden="true" />Powered by Fransunisoft, in collaboration with <strong className="">Biz Boosters Academy</strong></p>}
          title={<>Claude AI Architect<br /><span>Accelerator</span></>}
          description={<>A structured learning programme introducing participants to Claude and AI workflows, with progression into more technical topics. Delivered in Nigeria by <strong>Fransunisoft</strong> in collaboration with Biz Boosters Academy.</>}
          image={{ src: "/claude-accelerator-hero.webp", alt: "Professionals discussing AI workflows together around a laptop", width: 1348, height: 1008 }}
          primaryAction={{ label: "Register Your Interest", href: registrationUrl }}
          secondaryAction={{ label: "Explore the Programme", href: "#pathway", variant: "outline" }}
          afterActions={<p className={styles.heroNote}>No payment now. Register your interest and we will confirm your spot and pricing details.</p>}
        />
        <dl className={cn("section-layout", styles.stats)} aria-label="Programme at a glance">
          {[['14 Weeks', 'Full Pathway'], ['₦150k', 'Starting from'], ['Live', 'Weekend Sessions'], ['CCA-F', 'Preparation Track']].map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <section id="pathway" className="section-layout" aria-labelledby="pathway-title">
          <SectionLabel>01 - THE PATHWAY</SectionLabel>
          <h2 id="pathway-title">Build Your Understanding of Claude and Progress Towards Practical AI Skills</h2>
          <p className={styles.sectionIntro}>The programme is organised into three learning stages. Participants can select an individual stage or follow the full pathway, subject to the current cohort structure and entry requirements.</p>
          <div className={styles.pathwayGrid}>
            {levels.map(level => <article key={level.title} className={styles.level}><h3>{level.title}</h3><p className={styles.tag}>{level.duration}</p><p className={styles.levelDescription}>{level.description}</p><RegisterLink /></article>)}
            <article className={styles.level}>
              <span className={styles.recommended}><Star size={16} fill="currentColor" aria-hidden="true" />Recommended</span>
              <h3>Full Pathway, all 3 levels</h3><p className={styles.tag}>14 weeks</p><p className={styles.levelDescription}>The full learning pathway across all three stages. The curriculum, schedule and entry requirements are confirmed at registration.</p><RegisterLink />
            </article>
          </div>
        </section>
        <section className="section-layout" aria-labelledby="outcomes-title">
          <SectionLabel>02 - WHAT YOU LEAVE WITH</SectionLabel><h2 id="outcomes-title">Programme Outcomes</h2>
          <ul className={styles.outcomeList}>{outcomes.map(outcome => <li key={outcome}><Check size={18} aria-hidden="true" /><span>{outcome}</span></li>)}</ul>
        </section>
        <section className="section-layout" aria-labelledby="why-title">
          <SectionLabel>03 - WHY LEARN WITH US</SectionLabel><h2 id="why-title">Built for Real Outcomes</h2>
          <div className={styles.reasonGrid}>{reasons.map(reason => <article key={reason.title} className={styles.reason}><h3>{reason.title}</h3><p>{reason.description}</p></article>)}</div>
        </section>
        <section id="pricing" className="section-layout" aria-labelledby="pricing-title">
          <SectionLabel>04 - NIGERIA PRICING</SectionLabel><h2 id="pricing-title">Pick Your Package</h2><p className={styles.sectionIntro}>Instalment plans available. Employer invoice on request.</p>
          <div className={styles.pricingPanel}>
            <div className={styles.priceGrid}>{packages.map((item, index) => <article key={item.title} className={cn(styles.priceCard, index === 3 && styles.featuredPrice)}>{index === 3 && <span className={styles.featuredLabel}>Most Complete</span>}<p className={styles.price}>{item.price}</p><h3>{item.title}</h3><p className={styles.packageDetail}>{item.detail}</p></article>)}</div>
            <p className={styles.pricingNote}>Package inclusions, exam fees and instalment options are confirmed at registration. Prices are subject to change before a place is confirmed.</p>
          </div>
        </section>
        <section id="cohorts" className="section-layout" aria-labelledby="cohorts-title">
          <SectionLabel>05 - COHORT SCHEDULE</SectionLabel><h2 id="cohorts-title">Cohorts</h2>
          <div className={styles.cohortGrid}>{cohorts.map(cohort => <article key={cohort.name} className={styles.cohort}><p className={styles.cohortName}>{cohort.name}</p><h3>{cohort.dates}</h3><p className={styles.cohortDetail}>{cohort.detail}</p><RegisterLink>{cohort.action}</RegisterLink></article>)}</div>
        </section>
        <section className={styles.finalCta} aria-labelledby="register-title">
          <div className={cn("section-layout", styles.finalInner)}>
            <div><h2 id="register-title">Explore the <span>Claude AI Architect Accelerator</span></h2><p>Register your interest to receive confirmed programme information, including the curriculum, schedule, fees and certification arrangements. Review the details before making a payment.</p><p>Questions? Contact us at <a href="mailto:hello@fransunisoft.com">hello@fransunisoft.com</a></p></div>
            <RegisterLink accent>Register Your Interest Now</RegisterLink>
          </div>
        </section>
      </div>
      <ContactSection />
    </main>
  );
}

import React from "react";

const mvpLinks = [
  { name: "Health Pointer (Smart Healthcare Assistant)", href: "https://healthpointer.netlify.app" },
  { name: "Community Safety App", href: "https://safety-app2.vercel.app/" },
  { name: "Prop Mate (Property Management System)", href: "https://prop-mate-e1z9.vercel.app" },
  { name: "Hospital Management System", href: "https://hospital-management-app-web.vercel.app" },
  { name: "Skill Exchange Platform", href: "https://skillappmvp.vercel.app" },
];

export default function Milestones() {
  return (
    <section id="milestones" className="section-layout">
      <div className="flex items-center gap-4">
        <p className="font-body whitespace-nowrap text-primary-500">
          02: OUR MILESTONES
        </p>

        <hr className="h-px flex-1 border-0 bg-neutral-border" />
      </div>

      <h2 className="mt-4 text-left">What We Have Built and Delivered</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-neutral-border bg-white p-6 shadow-sm">
          <h3 className="font-heading text-xl font-bold text-primary-700">
            RootBuilders pilot cohort (2025)
          </h3>
          <p className="mt-3 font-body text-sm leading-6 text-neutral-secondary lg:text-base lg:leading-7">
            More than 300 builders joined. 100 completed the three-month virtual
            building phase, following three months of foundational learning for
            3MTT Lagos Cohorts 1 and 2. The cohort addressed five real-world
            problem tracks: healthcare, community safety, property management,
            hospital management and skill exchange.
          </p>
        </article>

        <article className="rounded-2xl border border-neutral-border bg-white p-6 shadow-sm">
          <h3 className="font-heading text-xl font-bold text-primary-700">
            Product portfolio
          </h3>
          <p className="mt-3 font-body text-sm leading-6 text-neutral-secondary lg:text-base lg:leading-7">
            Five live MVPs were built:{" "}
            {mvpLinks.map((mvp, index) => (
              <React.Fragment key={mvp.href}>
                {index > 0 && (index === mvpLinks.length - 1 ? "; and " : "; ")}
                <a
                  href={mvp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-500 underline underline-offset-2 hover:text-accent-500"
                >
                  {mvp.name}
                </a>
              </React.Fragment>
            ))}
            .
          </p>
        </article>

        <article className="rounded-2xl border border-neutral-border bg-white p-6 shadow-sm">
          <h3 className="font-heading text-xl font-bold text-primary-700">
            Programmes and community reach
          </h3>
          <p className="mt-3 font-body text-sm leading-6 text-neutral-secondary lg:text-base lg:leading-7">
            The founder&apos;s programme and community experience includes 3MTT
            Nigeria – Lagos State (February 2024–Present), with 125,000+
            fellows; Google Africa Developer Scholarship 2021 and 2022 with
            Andela (July 2021–December 2022), with 120,000+ learners and 5,000+
            mentors; Google Developer Groups Ajah, DevFest and DSA Bootcamps
            (August 2019–Present), engaging 4,100+ developers; and Google
            Developer Student Clubs, including EKSU and SSA Regional Mentorship
            (2018–2021), engaging 1,000+ students. These are programme-specific
            figures and are not added together.
          </p>
        </article>

        <article className="rounded-2xl border border-neutral-border bg-white p-6 shadow-sm">
          <h3 className="font-heading text-xl font-bold text-primary-700">
            Ecosystem and programme engagements
          </h3>
          <p className="mt-3 font-body text-sm leading-6 text-neutral-secondary lg:text-base lg:leading-7">
            The founder&apos;s experience includes 3MTT Nigeria – Lagos State;
            Google Africa Developer Scholarship with Andela; Google Developer
            Groups Ajah and related DevFest and DSA Bootcamps; Google Developer
            Student Clubs; the Twitter Developer Community and Chirp Developer
            Challenge; Paystack; and Fransunisoft programmes, including FSX
            Academy and the Claude AI Architect Accelerator. These references
            describe programme, community and professional engagements and
            should not be read as a claim that each organisation is a formal
            Fransunisoft institutional partner.
          </p>
        </article>

        <article className="rounded-2xl border border-neutral-border bg-white p-6 shadow-sm md:col-span-2">
          <h3 className="font-heading text-xl font-bold text-primary-700">
            Claude AI Architect Accelerator
          </h3>
          <p className="mt-3 font-body text-sm leading-6 text-neutral-secondary lg:text-base lg:leading-7">
            Delivered in Nigeria by Fransunisoft in collaboration with Biz
            Boosters Academy. Cohort 1 ran from 5 September to 19 December 2026,
            with 15 participants.
          </p>
        </article>
      </div>
    </section>
  );
}

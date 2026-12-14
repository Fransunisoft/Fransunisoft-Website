import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Code2,
  MapPin,
  Target,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import Button from "@/app/components/ui/Button";
import RootBuildersStack from "@/app/components/rootbuilders/RootBuildersStack";
import RootBuildersHeader from "@/app/components/rootbuilders/RootBuildersHeader";
import {
  eligibilityCards,
  faqs,
  requirements,
  rootBuildersApplicationUrl,
  tracks,
} from "@/app/components/rootbuilders/rootbuilders-data";
import { cn } from "@/app/lib/utils";

const processSteps = [
  "Submit your problem brief via the RootBuilders portal.",
  "Fransunisoft reviews and scopes the challenge for suitability.",
  "A dedicated talent team is assigned and briefed.",
  "Selected teams develop and test a solution over the agreed programme timeline, with guidance from the RootBuilders team.",
  "The organisation reviews the work at a showcase or agreed presentation and considers possible next steps, including further testing or deployment.",
];

const rootBuildersSocialLinks: { Icon: IconType; label: string; href: string }[] = [
  { Icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/fransunisoft" },
  { Icon: FaXTwitter, label: "X", href: "https://twitter.com/fransunisoft" },
  { Icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/fransunisoft" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/company/fransunisoft/" },
  { Icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com/@fransunisoft" },
  { Icon: FaTiktok, label: "TikTok", href: "https://www.tiktok.com/@fransunisoft" },
];

export default function RootBuildersPage() {
  return (
    <main className="bg-[#fbfbfb] text-[#2f3438]">
      <RootBuildersHeader />
      <Hero />
      <WhyRootBuilders />
      <SummitBand />
      <ChallengeBand />
      <Eligibility />
      <Tracks />
      <Projects />
      <Faq />
      <BottomCta />
      <RootBuildersFooter />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[linear-gradient(#eef2f5_1px,transparent_1px),linear-gradient(90deg,#eef2f5_1px,transparent_1px)] bg-[size:48px_48px] opacity-80" />
      <div className="relative mx-auto grid min-h-[420px] section-layout place-items-center text-center lg:min-h-[560px]">
        <div className="relative max-w-[760px]">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border  bg-white px-4 py-3 text-sm font-semibold shadow-sm text-[#333333] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent-500" />
            A Fransunisoft builder ecosystem and execution platform
          </div>

          <Image
            src="/arrow.png"
            alt=""
            aria-hidden="true"
            width={160}
            height={160}
            sizes="96px"
            className="pointer-events-none absolute -left-28 top-4 hidden h-24 w-24 object-contain lg:block"
          />
          <Image
            src="/Graphic designer.png"
            alt=""
            aria-hidden="true"
            width={160}
            height={160}
            sizes="64px"
            className="pointer-events-none absolute -left-40 bottom-16 hidden h-16 w-16 object-contain lg:block"
          />
          <Code2 className="pointer-events-none absolute -right-36 top-8 hidden h-12 w-12 rounded-full bg-primary-600 p-2 text-white lg:block" />

          <h1 className="text-[38px] font-black leading-[1.02] sm:text-5xl lg:text-[62px]">
            Solve <span className="text-primary-600 text-2xl! sm:text-5xl! font-bold!">Real Problems.</span>
            <br />
            Build Practical Skills. Create Solutions With <span className="text-accent-500 text-2xl! sm:text-5xl! font-bold!">AI.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[650px] text-sm leading-7 ">
            RootBuilders is Fransunisoft&apos;s builder ecosystem and execution
            platform. It brings builders, founders and organisations together in
            structured cohorts to work on real challenges. Participants apply
            technology and AI to develop practical solutions, build project
            experience and take ideas further.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={rootBuildersApplicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="h-11 px-7 text-sm font-bold shadow-sm"
            >
              Apply to RootBuilders
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="/#contact"
              variant="outline"
              size="md"
              className="h-11 border-[#aeb8c2] bg-white px-7 text-sm font-bold text-[#333]"
            >
              Submit Organisational Challenge
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionEyebrow({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 whitespace-nowrap">
      <p className="text-[11px] font-black uppercase whitespace-nowrap text-primary-500">
        {number}
      </p> -
      <p className="text-[11px] font-black uppercase whitespace-nowrap] text-primary-500">
        {label}
      </p>
      <div className="h-px flex-1 bg-[#dde5eb]" />
    </div>
  );
}

function WhyRootBuilders() {
  return (
    <section id="why" className=" section-layout">
      <SectionEyebrow number="01" label="Why RootBuilders" />
      <h2 className="mt-6 max-w-[960px] font-black leading-tight text-[#333] lg:text-[42px]">
        Learn by Building. Develop Skills Through Real Challenges.
      </h2>
      <p className="mt-3 max-w-[540px] text-sm font-bold leading-6 lg:text-base">
        RootBuilders gives builders, founders and creators a structured
        environment to develop ideas, work with others and gain practical
        experience solving problems.
      </p>
      <RootBuildersStack />
    </section>
  );
}

function SummitBand() {
  return (
    <section className="bg-primary-800">
      <div className="mx-auto grid section-layout items-center gap-8 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <h2 className="text-[30px] font-black text-accent-500 lg:text-[40px]">
            RootBuilders Summit
          </h2>
          <p className="mt-4 max-w-[520px] text-sm leading-7 text-white/78">
            RootBuilders Summit brings together builders, founders,
            practitioners and institutional partners to share work from the
            programme and discuss practical approaches to technology led problem
            solving.
          </p>
          <Button
            href="/events"
            variant="outlineLight"
            className="mt-7 h-10 px-5 text-sm font-bold"
          >
            Explore FSX Events
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative mx-auto w-full max-w-[340px] rotate-[-3deg] ">
          <Image
            src="/summitband.webp"
            alt="RootBuilders Summit audience session"
            width={1540}
            height={1640}
            sizes="(min-width: 1024px) 340px, 90vw"
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function ChallengeBand() {
  return (
    <section id="challenge" className="bg-primary-800 mt-5 lg:mt-20">
      <div className="mx-auto grid section-layout gap-10 border-t border-white/10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-5 text-xs font-black tracking-[0.15em] text-accent-400">
            Partner With RootBuilders
          </p>
          <h2 className="text-[32px] font-black leading-tight text-white lg:text-[42px]">
            Have a real problem?
            <br />
            Submit it to
            <br />
            RootBuilders.
          </h2>
          <p className="mt-5 max-w-[460px] text-sm leading-7 text-white/75">
            Organisations can submit operational or service delivery challenges
            for consideration. Fransunisoft reviews each submission for
            suitability and scope. If selected, a team may work on the challenge
            during a cohort, with the expected deliverables agreed in advance.
          </p>
          <Button
            href="/#contact"
            variant="accent"
            className="mt-7 h-10 px-5 text-sm font-bold"
          >
            Submit Organisational Challenge
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <ol className="space-y-0">
          {processSteps.map((step, index) => (
            <li
              key={step}
              className="grid grid-cols-[58px_1fr] border-y border-white/16 py-5"
            >
              <span className="font-heading! text-4xl! font-black leading-none text-accent-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm font-bold leading-6 text-white/68">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Eligibility() {
  return (
    <section className=" section-layout">
      <SectionEyebrow number="02" label="Who Can Apply (Talent)" />
      <h2 className="mt-5 text-[32px]  leading-tight text-[#333] ">
        Built for builders
        <br />
        at every stage.
      </h2>

      <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-start">
        <div className="space-y-3">
          {eligibilityCards.map((card, index) => (
            <div
              key={card.title}
              className={cn(
                "rounded-[15px] border-l-4 border-r-4 bg-[#edf6fb] p-4 shadow-md",
                index === 0 && "border-accent-500",
                index === 1 && "border-secondary-500",
                index === 2 && "border-primary-500",
                index === 3 && "border-[#333]"
              )}
            >
              <h5 className=" ">{card.title}</h5>
              <p className="mt-1  leading-5">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-1 lg:pt-8">
          {requirements.map(([title, text], index) => (
            <div key={title} className="flex gap-3">
              <span
                className={cn(
                  "mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full text-white",
                  index === 0 && "bg-primary-100 text-primary-700",
                  index === 1 && "bg-secondary-100 text-secondary-700",
                  index === 2 && "bg-accent-100 text-accent-700"
                )}
              >
                {index === 0 && <Calendar className="h-5 w-5" />}
                {index === 1 && <MapPin className="h-5 w-5" />}
                {index === 2 && <Target className="h-5 w-5" />}
              </span>
              <div>
                <h5 className="text-base">{title}</h5>
                <p className="mt-1  leading-5 ">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tracks() {
  return (
    <section id="tracks" className="section-layout">
      <SectionEyebrow number="03" label="Tracks" />
      <h2 className="mt-8 max-w-[1120px] font-black leading-[1.08] text-[#333] sm:text-[44px] lg:text-[64px]">
        Choose a Track. Build Practical
        <br />
        Technology Skills With AI.
      </h2>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-7">
        {tracks.map(([track, caption], index) => (
          <div
            key={track}
            className={`flex min-h-[118px] flex-col items-center justify-center gap-2 rounded-[18px] bg-secondary-800 px-5 py-6 text-center shadow-[0_8px_18px_rgba(0,0,0,0.18)] lg:min-h-[150px] lg:rounded-[20px] lg:px-8 ${
              index % 4 === 1 || index % 4 === 2
                ? "lg:col-span-5"
                : "lg:col-span-7"
            }`}
          >
            <h3 className="font-black leading-tight text-white ">
              {track}
            </h3>
            <p className=" text-base font-semibold leading-tight text-white/90 ">
              {caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const blocks = [
    {
      label: "FSX Challenges",
      title: "Structured Practice Projects",
      text: "Work on guided projects designed to strengthen your skills, help you apply what you learn and develop work you can include in your portfolio.",
      bullets: [
        "Curated real world challenges",
        "Portfolio grade projects",
        "Skill progression tracking",
      ],
    },
    {
      label: "Your Ideas",
      title: "Participant Led Projects",
      text: "Pitch your own product ideas and get mentorship to bring them to life. Build something meaningful that solves problems you care about.",
      bullets: [
        "Bring your vision to life",
        "Expert mentorship support",
        "Team collaboration",
      ],
    },
  ];

  return (
    <section className="section-layout grid gap-10 bg-[#fbfbfb] lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
      <div className="lg:col-start-1 lg:row-start-1">
        <SectionEyebrow number="04" label="Projects" />
        <h2 className="mt-7 text-[34px] font-black leading-tight text-[#333] lg:text-[48px]">
          What will participants work on?
        </h2>
      </div>
      <Image
        src="/projectRoot.webp"
        alt="RootBuilders participant working on a laptop"
        width={1820}
        height={3650}
        sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 100vw"
        className="mx-auto h-auto w-full max-w-[560px] rounded-[22px] object-cover lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-28"
      />
      <div className="space-y-12 lg:col-start-1 lg:row-start-2 lg:mt-4">
        {blocks.map((block) => (
          <div key={block.title}>
            <p className="font-black leading-tight text-accent-500">
              {block.label}
            </p>
            <h3 className="mt-5 text-[30px] font-black leading-tight text-[#333] lg:text-[40px]">
              {block.title}
            </h3>
            <p className="mt-4 max-w-[720px] text-lg leading-8 text-[#42474d] lg:text-[22px] lg:leading-9">
              {block.text}
            </p>
            <ul className="mt-5 space-y-4">
              {block.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-center gap-4 text-lg leading-6 text-[#45494d] lg:text-[22px]"
                >
                  <CheckCircle2 className="h-7 w-7 shrink-0 fill-primary-600 text-white" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto grid section-layout gap-10 lg:grid-cols-[0.52fr_1fr] lg:items-center">
      <Image
        src="/faqRoot.webp"
        alt="Person raising a hand during a RootBuilders session"
        width={1500}
        height={2300}
        sizes="400px"
        className="mx-auto hidden h-auto max-h-[530px] w-full max-w-[400px] rounded-[12px] object-cover grayscale lg:block"
      />
      <div>
        <h2 className="text-center text-[30px] font-black text-primary-800 lg:text-[38px]">
          You&apos;ve Got Questions?
        </h2>
        <p className="text-center text-sm leading-6 text-[#74808a]">
          Find answers to common questions about applying, participating and
          working with RootBuilders.
        </p>
        <div className="mt-7 space-y-3">
          {faqs.map(({ question, answer }) => (
            <details
              key={question}
              name="rootbuilders-faq"
              className="group rounded-[6px] bg-[#e7f1f8] px-5 py-3"
            >
              <summary className="flex list-none items-center justify-between gap-4 text-md font-bold text-[#333]">
                {question}
                <span aria-hidden="true" className="shrink-0 text-3xl font-black text-primary-600">
                  <span className="group-open:hidden text-2xl">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <div className="-mx-5 -mb-3 mt-3 rounded-b-[6px] bg-white px-5 pb-3 pt-3 shadow-md">
                <p className="text-sm leading-6 text-[#5c6872]">{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCta() {
  return (
    <section id="apply" className="mx-auto grid section-layout gap-5 lg:grid-cols-2">
      <div className="relative flex flex-col items-center overflow-hidden rounded-[32px] bg-primary-600 px-6 pb-40 pt-10 text-center text-white sm:px-8 sm:pt-12 lg:p-10 lg:pb-40">
        {(["left", "right"] as const).map((side) => (
          <svg
            key={side}
            aria-hidden="true"
            viewBox="0 0 150 140"
            className={`pointer-events-none absolute bottom-0 z-0 h-[140px] w-[150px] ${side === "left" ? "left-0" : "right-0 -scale-x-100"}`}
          >
            <path fill="#5b8fbe" d="M0 70 75 0h75v70l-75 70H0z" />
            <path fill="#0a3a6f" d="m75 140 75-70v70z" />
            <rect x="75" width="75" height="70" fill="#0a3a6f" />
          </svg>
        ))}
        <h2 className="relative z-10 text-[30px] font-black leading-tight lg:text-[42px]">
          Ready to Build Solutions
          <br />
          That Matter for Africa?
        </h2>
        <p className="relative z-10 mx-auto mt-4 max-w-[460px] text-center text-sm leading-6 text-white/80">
          Join RootBuilders to develop practical skills, work with other
          builders and use technology to address real challenges. Check the
          platform for current cohort dates and application status.
        </p>
        <div className="relative z-10 mt-7 flex flex-col items-center gap-3">
          <Button
            href={rootBuildersApplicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            className="h-10 w-fit px-6 text-sm font-bold"
          >
            Apply to RootBuilders
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href="/#contact"
            variant="outlineLight"
            className="h-10 w-fit px-6 text-sm font-bold"
          >
            Submit Your Organisation Challenge
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Image
        src="/rootbuilders-cta.webp"
        alt="Builder joining a remote cohort session"
        width={2400}
        height={2400}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-full min-h-[300px] w-full rounded-[10px] object-cover"
      />
    </section>
  );
}

function RootBuildersFooter() {
  return (
    <footer className="bg-[#e8f2f8] text-center">
      <div className="section-layout">
        <div className="mx-auto max-w-[860px]">
          <p className="text-sm font-bold text-[#8b98a5]">Our Parent Organisation</p>
          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="font-heading text-[30px] font-black text-primary-700">
              Powered by
            </span>
            <Image
              src="/logo.png"
              alt="Fransunisoft"
              width={220}
              height={36}
              className="h-8 w-auto object-contain"
            />
          </div>
          <p className="mx-auto mt-4 max-w-[720px] text-sm leading-7 text-[#5e6872]">
            RootBuilders is a Fransunisoft initiative that connects African
            talent with practical technology challenges. Through structured
            cohorts and the wider FSX ecosystem, including FSX Academy, FSX Labs
            and FSX Events, participants can develop skills, project experience
            and professional connections.
          </p>
          <p className="mt-4 text-sm font-bold text-[#58636d]">
            Follow us on social media to stay updated on opportunities, events,
            and tech insights.
          </p>
          <div className="mt-5 flex justify-center gap-3 text-primary-700">
            {rootBuildersSocialLinks.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-8 w-8 place-items-center rounded bg-white shadow-sm transition hover:-translate-y-0.5 hover:bg-accent-100"
                aria-label={`Fransunisoft on ${label}`}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <Button
            href="/"
            variant="primary"
            className="mt-7 h-10 px-6 text-sm font-bold"
          >
            Explore Fransunisoft
          </Button>
        </div>
      </div>
      <div className="bg-primary-600">
        <div className="section-layout section-layout--compact text-center">
          <p className="text-xs font-semibold text-white/85">
            2026 RootBuilders by Fransunisoft. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

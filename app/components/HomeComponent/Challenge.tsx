import Image from "next/image";
import challengeImage from "@/app/components/HomeComponent/images/challenge.png";
import ChallengeCard from "./ChallengeCard";
export default function Challenge() {
    
  return (
    <>
      <main className="">
        <section className="flex section-layout flex-col gap-8 md:flex-row md:gap-10">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-4">
              <p className="font-body whitespace-nowrap text-primary-500">
                01: THE CHALLENGE
              </p>

              <hr className="h-px flex-1 border-0 bg-neutral-border" />
            </div>

            <div className="mt-2">
              <h2 className="font-heading text-[32px] ">
                Africa&apos;s AI Opportunity Is Growing. <br />
                Is Your Organisation Ready?
              </h2>

              <p className="mt-6 font-heading leading-tight ">
                Artificial intelligence is changing how businesses operate, how
                institutions deliver services and how people work. For African
                organisations, the opportunity is significant. But taking
                advantage of it requires more than access to AI tools. It
                requires a clear strategy, capable people, suitable technology
                and the ability to turn ideas into working solutions.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full">
            <Image
              src={challengeImage}
              alt="Challenge"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </section>
        <section className="mt-3">
          <ChallengeCard />
        </section>
      </main>
    </>
  );
}

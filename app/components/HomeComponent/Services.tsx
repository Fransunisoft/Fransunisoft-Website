import React from "react";

export default function Services({
  eyebrow = "02: OUR SERVICES",
  heading = (
    <>
      Practical Services Across AI, Talent, <br />
      Technology and Ventures.
    </>
  ),
}: {
  eyebrow?: string;
  heading?: React.ReactNode;
}) {
  return (
    <div className="mt-5 section-layout">
      <div className="flex items-center  gap-4">
        <p className="font-body whitespace-nowrap text-primary-500">
          {eyebrow}
        </p>

        <hr className="h-px flex-1 border-0 bg-neutral-border" />
      </div>
      <div>
        <h2 className="text-left">
          {heading}
        </h2>
      </div>
    </div>
  );
}

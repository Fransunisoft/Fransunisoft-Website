import React from "react"
import Sector from "./Sector";

export default function SectorSection() {
  return (
    <div>
      <div className="section-layout">
        <div className="flex items-center gap-4">
          <p className="font-body whitespace-nowrap text-primary-500">
            05: OUR PARTNERS
          </p>

          <hr className="h-px flex-1 border-0 bg-neutral-border" />
        </div>
        <div>
          <h2 className="text-left">
            Work Across Sectors, <br />
            Scales, and Stages
          </h2>
          <p className="font-body text-[#333]">
            We work with public institutions, financial services organisations,
            education and healthcare institutions, growing businesses, startups
            and development organisations. The right engagement depends on your
            goals, operating context and stage of growth.
          </p>
        </div>
      </div>
      <Sector />
    </div>
  );
}

import Image from "next/image";
import vectorImage from "./images/Vector.png";
export default function EcoSystem() {
  return (
    <div id="ecosystem" className=" section-layout">
      <div className="flex items-center gap-4">
        <p className="font-body whitespace-nowrap text-primary-500">
          03: ECOSYSTEM
        </p>

        <hr className="h-px flex-1 border-0 bg-neutral-border" />
      </div>
      <div>
        <h2 className="text-left">
          One Ecosystem. Six Capabilities. <br />
          A Shared Focus on Execution.
        </h2>
        <p className="font-body">
          Fransunisoft brings together six units, each with a distinct role. FSX
          Consulting and FSX Academy help organisations and people prepare. FSX
          Labs and FSX Tech build and run products and systems. FSX Events and
          FSX Connect bring builders, partners and institutions together. Each
          unit can be engaged on its own, and they work together where an
          engagement calls for it.
        </p>
      </div>
    </div>
  );
}

import React from "react";
import CoreValueMenu from "./CoreValueMenu";
import styles from "./AboutMobile.module.css";

export default function CoreValue() {
  return (
    <div className={`section-layout ${styles.values}`}>
      <div className="flex items-center gap-4">
        <p className="font-body whitespace-nowrap text-primary-500">
          04: OUR CORE VALUES
        </p>

        <hr className="h-px flex-1 border-0 bg-neutral-border" />
      </div>
      <h2 className="text-left">What We Stand For</h2>
      <CoreValueMenu />
    </div>
  );
}

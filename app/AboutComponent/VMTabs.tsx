import React from "react";
import styles from "./AboutMobile.module.css";

export default function VMTabs() {
  return (
    <div className={`rounded-[20px] bg-[#072D55] p-6 ${styles.visionCards}`}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-10">
        {/* Vision */}
        <div className="group rounded-[15px] border border-transparent bg-[#0D519A] p-7 transition-all duration-300 hover:border-accent-500 hover:bg-transparent">
          <p className="mb-5 font-body! text-accent-500">VISION</p>

          <h3 className=" font-bold  text-white">
            To become a trusted African partner for venture building, talent
            development, AI transformation and technology implementation.
          </h3>
        </div>

        {/* Divider */}
        <div className="my-2 w-px bg-white/50" />

        {/* Mission */}
        <div className="group rounded-[15px] border border-transparent bg-[#0D519A] p-7 transition-all duration-300 hover:border-accent-500 hover:bg-transparent">
          <p className="mb-5 font-body text-accent-500">MISSION</p>

          <h3 className="text-3xl font-bold leading-[1.08] text-white">
            To help African organisations and builders adopt AI, develop talent
            ready for the future, build ventures and implement technology
            solutions that respond to real needs and support sustainable growth.
          </h3>
        </div>
      </div>
    </div>
  );
}

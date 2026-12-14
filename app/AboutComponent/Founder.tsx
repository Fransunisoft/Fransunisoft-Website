import React from "react";
import ceo from "./images/ceo.png";
import Image from "next/image";
import github from "./images/githab.png";
import linkedin from "./images/linkedin.png";
import x from "./images/X.png";
import instagram from "./images/instagram.png";
import styles from "./AboutMobile.module.css";
export default function Founder() {
  return (
    <div id="founder" className={`section-layout ${styles.founder}`}>
      <div className="flex items-center gap-4">
        <p className="font-body whitespace-nowrap text-primary-500">
          05: FOUNDER & CEO
        </p>

        <hr className="h-px flex-1 border-0 bg-neutral-border" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="p-4">
          <Image
            src={ceo}
            alt="founder and ceo image"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div>
          <h2>Oluwaseyi Francis Ayodele</h2>
          <p className="text-[#20A89F] font-body">
            Founder & Chief Executive Officer, Fransunisoft
          </p><br />
          <div>
            <p className="text-justify">
              Oluwaseyi Francis Ayodele is a software engineer and ecosystem
              builder, and the founder of Fransunisoft, a company working across
              ventures, talent development, technology and AI transformation.
            </p> <br />

            <p className="text-justify ">
              His experience spans software development, fintech, consulting,
              innovation programmes and community building. His roles have
              included Founder &amp; CEO, Fransunisoft (2025–Present); State
              Program Manager (Lagos), 3MTT Nigeria / Federal Ministry of
              Communications, Innovation and Digital Economy–NITDA
              (2024–Present); Mobile &amp; POS Software Engineer, Blusalt
              Financial Services (2023–2026); Senior Android &amp; POS Engineer
              at Alerzo, ITEX Integrated Services and Arca Payments (2019–2023);
              Community Lead, Google Developer Group Ajah (2019–Present); Global
              Developer Community Moderator, Twitter / X (2021–2022); and
              Program Assistant, Andela / Google Africa Developer Scholarship
              (2021–2022). His programme and community experience includes
              125,000+ 3MTT fellows; 120,000+ Google Africa Developer
              Scholarship learners and 5,000+ mentors; 4,100+ developers engaged
              through GDG Ajah, DevFest and DSA Bootcamps; and 1,000+ students
              engaged through Google Developer Student Clubs and regional
              mentorship.
            </p><br />

            <div>
              <div className="border-l-[5px] border-[#FF5A1F] pl-7">
                <h4 className="text-justify">
                  He established Fransunisoft to help address the gap between
                  ideas, talent and execution. The company brings together
                  venture building, learning, technology implementation and
                  advisory to help organisations and builders move from plans to
                  practical solutions.
                </h4> <br />
              </div>
            </div>

            <p className="text-justify">
              His focus is on building an organisation that helps African
              businesses and institutions make effective use of technology and
              develop the talent needed to sustain it.
            </p> <br />   
          </div>
          <div className="flex gap-2">
            <Image src={github} alt="GitHub" />
            <a href="https://www.linkedin.com/in/oluwaseyiayodele/" target="_blank" rel="noopener noreferrer" aria-label="Founder on LinkedIn">
              <Image src={linkedin} alt="LinkedIn" />
            </a>
            <a href="https://x.com/seyifayodele" target="_blank" rel="noopener noreferrer" aria-label="Founder on X">
              <Image src={x} alt="X" />
            </a>
            <a href="https://www.instagram.com/seyifayodele/" target="_blank" rel="noopener noreferrer" aria-label="Founder on Instagram">
              <Image src={instagram} alt="Instagram" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import styles from "./AboutMobile.module.css";

export default function StoryDetails() {
  return (
    <div className={`grid grid-cols-2 ${styles.storyDetails}`}>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h1>
          Built to Help Turn Africa&apos;s Ideas and Talent Into Practical
          Solutions.
        </h1>
      </div>
      <div>
        <p className="font-body!">
          Fransunisoft was built around a challenge we see across the continent:
          Africa has talented people, ambitious ideas and organisations ready to
          innovate, but turning that potential into working solutions often
          requires stronger execution capacity.
        </p> <br />

        <p className="font-body">
          We began in the venture and talent space, connecting African builders
          with practical problems and opportunities to develop their skills.
          That work exposed a wider need. Businesses and institutions were
          exploring digital tools but often lacked the people, technical support
          or clear plans to put them to work.
        </p>  <br />
        <p className="font-body">
          Today, Fransunisoft brings together venture building, workforce
          development, technology implementation and AI strategy. We work with
          organisations and builders to identify opportunities, develop
          capabilities and turn ideas into solutions that can be tested and put
          to use.
        </p> <br />
        <div>
          <div className="border-l-[5px] border-[#FF5A1F] pl-7">
            <h4 className="text-justify font-bold!">
              From the RootBuilders pilot cohort, where more than 300 builders
              joined and 100 completed the three-month virtual building phase,
              to programmes and community initiatives connected with 3MTT,
              Google Africa Developer Scholarship, Google Developer Groups Ajah
              and Andela, our work has focused on practical execution. The
              milestones below set out selected programmes, products and
              engagements.
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

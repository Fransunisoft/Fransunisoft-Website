export default function ChallengeCard() {
  const challenges = [
    {
      title: "AI adoption needs a clear strategy.",
      description:
        "Without clear priorities, organisations can spend time and money experimenting with AI tools without knowing which business problems they are solving or how success will be measured.",
      bg: "bg-[#e1e6eb]",
      titleColor: "text-black",
    },
    {
      title: "Skills must keep pace with technology.",
      description:
        "Teams need the knowledge and confidence to use AI responsibly, identify useful applications and work effectively with new tools. Workforce development is an essential part of adoption.",
      bg: "bg-secondary-800",
       titleColor: "text-white",
    },
    {
      title: "Ideas need implementation capacity.",
      description:
        "Moving from an AI use case to a working solution requires the right technical skills, data, systems and delivery support. Many organisations need help connecting these pieces.",
      bg: "bg-primary-500",
       titleColor: "text-white",
     
    },
    {
      title: "Innovation must lead to practical outcomes.",
      description:
        "Pilots and experiments only create value when they address a real need and have a path to adoption. Organisations need to test, learn, improve and scale solutions that work.",
      bg: "bg-accent-400",
       titleColor: "text-black",
    },
  ];

  return (
    <section className="grid grid-cols-1 section-layout md:grid-cols-2">
  {challenges.map((challenge, index) => (
    <div
      key={index}
      className={`${challenge.bg} rounded-2xl border border-neutral-border p-8`}
    >
      <h3 className={`font-heading  text-2xl ${challenge.titleColor}`}>
        {challenge.title}
      </h3>

      <p className={`mt-4  font-body text-lg ${challenge.titleColor}`}>
        {challenge.description}
      </p>
    </div>
  ))}
</section>
  );
}

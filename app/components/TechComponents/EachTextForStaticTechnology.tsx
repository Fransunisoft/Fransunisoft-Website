const technologyServices = [
  {
    title: "Cloud Infrastructure & Architecture",
    description:
      "We design and configure cloud environments to support digital products and organisational systems, taking account of security, performance, resilience and cost.",
  },
  {
    title: "Systems Integration",
    description:
      "We connect existing systems, data sources and third party platforms so information and workflows can operate more effectively across an organisation.",
  },
  {
    title: "AI Infrastructure",
    description:
      "We support the data pipelines, deployment environments and monitoring required to run AI enabled applications reliably. Scope depends on the organisation's data and technical readiness.",
  },
  {
    title: "Product Engineering",
    description:
      "We provide product development and engineering support for agreed projects, including feature development, maintenance and improvements to existing platforms.",
  },
  {
    title: "Technology Reviews",
    description:
      "We review existing systems, identify technical risks and opportunities for improvement, and recommend practical next steps for modernisation.",
  },
];

export default function EachTextForStaticTechnology() {
  return (
    <div className="w-full">
      {technologyServices.map((service) => (
        <div
          key={service.title}
          className="border-b border-neutral-300 py-5 first:pt-0"
        >
          <h4 className="font-serif text-2xl font-bold leading-tight text-[#0D519A]">
            {service.title}
          </h4>

          <p className="mt-3 text-sm leading-6 text-[#333333]">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  );
}

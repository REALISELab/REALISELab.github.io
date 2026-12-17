import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { ResearchAreas } from "../../content/ResearchAreas";

// The four research areas, in the order the homepage lists them.
const AREAS = [
  { key: "agentic-software-engineering", to: "/ai4se", image: "img/ai4se.png" },
  { key: "performance-testing", to: "/performance-engineering", image: "img/performance_engineering.jpg" },
  { key: "software-supply-chain", to: "/dependency-management", image: "img/software_supply_chain.jpg" },
  { key: "reliability-of-ai-systems", to: "/se4ai", image: "img/se4ai.png" },
];

function AreaCard({ area, to, image }) {
  const src = useBaseUrl(image);
  const ongoing = area.projects.filter((p) => p.status === "Ongoing");
  const people = ongoing.flatMap((p) => p.people.map((person) => person.name));
  return (
    <Link
      to={to}
      className="group flex flex-col overflow-hidden rounded-2xl border border-solid border-gray-200 bg-white !text-inherit !no-underline transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC000] dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="aspect-[16/7] overflow-hidden bg-black">
        <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="!mb-2 !text-2xl !leading-tight">{area.title}</h2>
        {people.length > 0 && (
          <p className="!mb-4 flex-1 text-sm text-gray-600 dark:text-gray-400">
            {ongoing.length} ongoing {ongoing.length === 1 ? "project" : "projects"} ·{" "}
            {people.join(", ")}
          </p>
        )}
        <span className="mt-auto self-start border-0 border-b-2 border-solid border-[#FFC000] font-semibold">
          Explore {area.title} →
        </span>
      </div>
    </Link>
  );
}

export default function Projects() {
  return (
    <Layout
      title="Research areas"
      description="REALISE Lab studies how software is maintained and evolves, across four research areas."
    >
      <header className="bg-black px-4 py-10 text-white lg:px-8 lg:py-14">
        <div className="mx-auto max-w-5xl">
          <h1 className="!mb-0 !text-4xl !leading-tight !text-white lg:!text-5xl">
            Research areas
          </h1>
          <p className="!mb-0 mt-4 max-w-3xl text-lg text-gray-300">
            We study how software is maintained and evolves. Our work is organized in four
            research areas, each made up of our students' projects.
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {AREAS.map(({ key, to, image }) => (
            <AreaCard key={key} area={ResearchAreas[key]} to={to} image={image} />
          ))}
        </div>
      </main>
    </Layout>
  );
}

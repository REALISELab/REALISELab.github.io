import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { DefaultPublications } from "../../content/Publications";

// A title can match more than one entry (e.g. a thesis and its preprint);
// every match gets its own chip.
const byTitle = new Map();
DefaultPublications.forEach((p) => {
  const key = p.title.trim();
  byTitle.set(key, [...(byTitle.get(key) || []), p]);
});

// Fail the build on a mistyped title rather than silently dropping a paper.
function findPublications(title) {
  const pubs = byTitle.get(title.trim());
  if (!pubs) {
    throw new Error(`ResearchAreas.js: no publication titled "${title}"`);
  }
  return pubs;
}

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    className="h-3 w-3 shrink-0"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

function venueLabel(pub) {
  if (pub.type === "Preprints") return "Preprint";
  const venue = pub.type === "Thesis" ? "Thesis" : pub.venueShort || pub.venue;
  const tutorial = /tutorial/i.test(pub.venue || "") ? " tutorial" : "";
  return `${venue} ${pub.year}${tutorial}`;
}

function PaperChip({ pub }) {
  const raw = pub.pdfPathHref || "";
  const isExternal = /^https?:\/\//.test(raw);
  const local = useBaseUrl(raw.replace(/^\/+/, "/"));
  const href = raw ? (isExternal ? raw : local) : null;
  const label = venueLabel(pub);
  const base =
    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-black px-3 py-1.5 text-[13px] font-semibold !text-white !no-underline dark:bg-white dark:!text-black";
  const className =
    base +
    " transition-colors hover:bg-[#FFC000] hover:!text-black focus-visible:bg-[#FFC000] focus-visible:!text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC000] dark:hover:bg-[#FFC000]";

  if (!href) {
    return (
      <span className={base} title={pub.title}>
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title={pub.title}
      aria-label={`${label}: ${pub.title} (opens in a new tab)`}
    >
      {label}
      <ArrowIcon />
    </a>
  );
}

function StatusBadge({ status }) {
  const ongoing = status === "Ongoing";
  return (
    <span
      className={
        "rounded-full px-2.5 py-0.5 text-[13px] font-semibold " +
        (ongoing
          ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
          : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300")
      }
    >
      {status}
    </span>
  );
}

function QuestionList({ questions, showPending }) {
  return (
    <ul className="!m-0 list-none !p-0">
      {questions.map((question) => {
        const pubs = question.papers.flatMap(findPublications);
        return (
          <li
            key={question.q}
            className="!m-0 grid grid-cols-1 items-start gap-2 border-0 border-t border-solid border-gray-200 py-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-4 dark:border-gray-700"
          >
            <span className="font-medium">{question.q}</span>
            <span className="flex flex-wrap gap-1.5 lg:justify-end">
              {pubs.length > 0
                ? pubs.map((pub) => <PaperChip key={pub.title + pub.type} pub={pub} />)
                : showPending && (
                    <span className="whitespace-nowrap rounded-full border border-dashed border-gray-400 px-3 py-1 text-[13px] text-gray-600 dark:text-gray-400">
                      In progress
                    </span>
                  )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function ProjectVideo({ video }) {
  const src = useBaseUrl(video.src);
  const poster = useBaseUrl(video.poster || "");
  return (
    <figure className="!mx-0 !mb-4 !mt-0 max-w-xl">
      <video
        controls
        preload="none"
        poster={video.poster ? poster : undefined}
        className="w-full rounded-lg bg-black"
      >
        <source src={src} type="video/mp4" />
      </video>
      <figcaption className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        {video.caption}
      </figcaption>
    </figure>
  );
}

function Project({ project }) {
  const completed = project.status === "Completed";
  return (
    <article className="rounded-2xl border border-solid border-gray-200 bg-gray-50 p-6 lg:p-7 dark:border-gray-700 dark:bg-gray-800/60">
      <h3 className="!mb-2 !text-xl !leading-snug">{project.title}</h3>
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-600 dark:text-gray-400">
        <span>
          {project.people.map((person, i) => (
            <React.Fragment key={person.name}>
              {i > 0 && ", "}
              <Link
                to={person.href}
                className="font-semibold !text-gray-900 dark:!text-gray-100"
              >
                {person.name}
              </Link>
            </React.Fragment>
          ))}
        </span>
        <StatusBadge status={project.status} />
      </div>
      <p className="!mb-4 text-gray-800 dark:text-gray-200">{project.summary}</p>
      {project.video && <ProjectVideo video={project.video} />}
      {project.questions.length > 0 && (
        <QuestionList questions={project.questions} showPending={!completed} />
      )}
      {project.artifacts?.length > 0 && (
        <div className="border-0 border-t border-solid border-gray-200 pt-4 dark:border-gray-700">
          <p className="!mb-2 text-sm font-semibold text-gray-600 dark:text-gray-400">
            Datasets and tools
          </p>
          <ul className="!m-0 flex list-none flex-col gap-2 !p-0">
            {project.artifacts.map((artifact) => (
              <li
                key={artifact.label}
                className="!m-0 grid grid-cols-1 items-start gap-2 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-4"
              >
                <span>{artifact.label}</span>
                <span className="flex flex-wrap gap-1.5 lg:justify-end">
                  {findPublications(artifact.paper).map((pub) => (
                    <PaperChip key={pub.title + pub.type} pub={pub} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export default function ResearchArea({ area }) {
  const allPubsHref =
    "/publications?" + area.topics.map((t) => `topic=${encodeURIComponent(t)}`).join("&");
  return (
    <>
      <header className="bg-black px-4 py-10 text-white lg:px-8 lg:py-14">
        <div className="mx-auto max-w-5xl">
          <p className="!mb-2 font-semibold text-[#FFC000]">Research area</p>
          <h1 className="!mb-0 !text-4xl !leading-tight !text-white lg:!text-5xl">
            {area.title}
          </h1>
          <p className="!mb-0 mt-4 max-w-3xl text-lg text-gray-300">{area.question}</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
        <h2 className="!mb-6 !text-2xl">Projects</h2>
        <div className="flex flex-col gap-6">
          {[...area.projects]
            // Ongoing projects first; order within each group is kept.
            .sort((a, b) => (a.status === "Completed") - (b.status === "Completed"))
            .map((project) => (
            <Project key={project.title} project={project} />
          ))}
        </div>
        {area.previousWork?.length > 0 && (
          <section className="mt-12">
            <h2 className="!mb-2 !text-2xl">Previous work</h2>
            <p className="!mb-4 text-gray-600 dark:text-gray-400">
              Questions our earlier projects in this area answered.
            </p>
            {area.previousWork.map((group) => (
              <div key={group.topic} className="mt-6">
                <h3 className="!mb-1 !text-lg">{group.topic}</h3>
                <QuestionList questions={group.questions} showPending={false} />
              </div>
            ))}
          </section>
        )}
        <p className="!mb-0 mt-8">
          <Link
            to={allPubsHref}
            className="border-0 border-b-2 border-solid border-[#FFC000] font-semibold !text-inherit !no-underline"
          >
            All {area.title} publications →
          </Link>
        </p>
      </main>
    </>
  );
}

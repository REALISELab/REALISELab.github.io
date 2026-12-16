import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import PartnersMainPage from "./PartnersOnHomePage";
import { news } from "../../content/HomeNews";
import TeamSlideshow from "./TeamSlideshow";

// Only the most recent entries of content/HomeNews.js are shown on the homepage.
const LATEST_NEWS_COUNT = 3;

const RESEARCH_AREAS = [
  { title: "AI Development Agents", href: "/ai4se" },
  { title: "Software Performance Testing", href: "/performance-engineering" },
  {
    title: "Open-Source Software Development and Dependency Management",
    href: "/dependency-management",
  },
  { title: "Maintenance and Reliability of AI-Based Systems", href: "/se4ai" },
];

const SECTION_HEADING = "!text-2xl lg:!text-3xl font-bold !mt-0 !mb-0";
const ACCENT_LINK =
  "font-semibold text-blue-700 no-underline hover:text-blue-800 hover:underline dark:text-blue-400 dark:hover:text-blue-300";

// HomeNews hrefs are relative ("blog/x", "publications/x.pdf"). Classify them so
// internal routes go through <Link> (covered by onBrokenLinks) and files/external
// URLs stay plain <a>. Returns null when there is nothing to link to.
function resolveNewsHref(href) {
  const value = (href || "").trim();
  if (!value) return null;
  if (/^(https?:)?\/\//.test(value)) return { kind: "external", href: value };
  if (/^(mailto:|tel:|#)/.test(value)) return { kind: "plain", href: value };
  const path = `/${value.replace(/^\/+/, "")}`;
  // Paths with a file extension (PDFs etc.) are static files, not routes.
  if (/\.[a-z0-9]+$/i.test(path.split(/[?#]/)[0])) return { kind: "plain", href: path };
  return { kind: "route", href: path };
}
const newsDate = (description) => (description || "").replace(",", "");

const CARD_CLASS =
  "group flex flex-col overflow-hidden rounded-xl bg-white no-underline shadow-md transition hover:no-underline hover:shadow-lg dark:bg-gray-800";

function NewsCard({ item }) {
  const target = resolveNewsHref(item.href);
  const body = (
    <>
      {item.image ? (
        <img src={item.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
      ) : (
        <div className="flex aspect-[16/9] w-full items-center justify-center bg-black p-8">
          <img
            src="/img/realise-logo.png"
            alt=""
            width="2310"
            height="609"
            loading="lazy"
            className="h-auto max-h-full w-full max-w-[80%] object-contain"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="!mb-1 text-sm text-gray-500 dark:text-gray-400">{newsDate(item.description)}</p>
        <h3
          className={`!mb-0 !mt-0 !text-base lg:!text-lg font-semibold !leading-snug text-gray-900 dark:text-white ${
            target ? "group-hover:underline" : ""
          }`}
        >
          {item.title}
        </h3>
      </div>
    </>
  );
  if (!target) return <div className={CARD_CLASS}>{body}</div>;
  if (target.kind === "route")
    return (
      <Link to={target.href} className={CARD_CLASS}>
        {body}
      </Link>
    );
  return (
    <a
      href={target.href}
      {...(target.kind === "external" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={CARD_CLASS}
    >
      {body}
    </a>
  );
}

export default function Home() {
  const latest = news.slice(0, LATEST_NEWS_COUNT);
  return (
    <Layout>
      {/* Hero */}
      <div className="gradient-bg-light">
        <div className="flex flex-col items-center px-6 py-10 text-center lg:py-14">
          <h1 className="sr-only">REALISE Lab</h1>
          <img
            className="h-auto w-full max-w-[90%] lg:max-w-xl"
            src="img/realise-logo.png"
            alt="REALISE"
            width="2310"
            height="609"
          />
          <p className="!mb-0 mt-6 max-w-2xl text-base text-gray-300 lg:text-lg">
            Research on Analytics and Intelligence for Software Engineering at Concordia
            University, Montréal
          </p>
          <div className="mt-8 grid w-full max-w-md grid-cols-2 gap-3 lg:flex lg:w-auto lg:max-w-none lg:justify-center">
            <Link
              to="/apply"
              className="col-span-2 rounded-full border border-solid border-transparent bg-[#FFC000] px-5 py-2.5 text-center text-sm font-semibold text-[#111827] no-underline hover:bg-[#e6ad00] hover:text-[#111827] hover:no-underline lg:text-base"
            >
              Interested in joining?
            </Link>
            <Link
              to="/publications"
              className="rounded-full border border-solid border-gray-500 px-5 py-2.5 text-center text-sm font-semibold text-white no-underline hover:border-white hover:bg-white/10 hover:text-white hover:no-underline lg:text-base"
            >
              Publications
            </Link>
            <Link
              to="/tools"
              className="rounded-full border border-solid border-gray-500 px-5 py-2.5 text-center text-sm font-semibold text-white no-underline hover:border-white hover:bg-white/10 hover:text-white hover:no-underline lg:text-base"
            >
              Tools &amp; Datasets
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Intro */}
        <section className="py-10 lg:py-14">
          <div className="mx-auto max-w-3xl text-left text-base leading-7 text-gray-700 lg:text-lg lg:leading-8 dark:text-gray-300">
            <p>
              Welcome to the <b>RE</b>search on <b>A</b>na<b>L</b>ytics and <b>I</b>ntelligence
              for <b>S</b>oftware <b>E</b>ngineering (REALISE) Lab! We are a dynamic and inclusive
              research group at Concordia University, in the vibrant city of Montréal.
            </p>
            <p className="!mb-0">
              Our mission is to help engineers build better software. We use data analytics and
              artificial intelligence to improve software maintenance and evolution. Concordia's
              Software Engineering program is ranked{" "}
              <a
                href="https://csrankings.org/#/fromyear/2014/toyear/2025/index?soft&world"
                target="_blank"
                rel="noopener noreferrer"
                className={ACCENT_LINK}
              >
                9th in the world
              </a>
              .
            </p>
          </div>

          {/* Current research */}
          <div className="mx-auto mt-10 max-w-5xl">
            <h2 className="!mb-4 !mt-0 text-center !text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Our current research
            </h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {RESEARCH_AREAS.map((area) => (
                <Link
                  key={area.href}
                  to={area.href}
                  className="group flex flex-col justify-between rounded-xl border border-solid border-gray-200 p-4 text-gray-900 no-underline transition hover:border-blue-600 hover:text-gray-900 hover:no-underline hover:shadow-md dark:border-gray-700 dark:text-gray-100 dark:hover:border-blue-400 dark:hover:text-gray-100"
                >
                  <span className="text-sm font-semibold leading-snug lg:text-base">{area.title}</span>
                  <span className="mt-3 hidden text-sm font-semibold text-blue-700 group-hover:underline lg:block dark:text-blue-400">
                    Project →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-10 lg:py-14">
          <div className="mb-6 text-center">
            <h2 className={SECTION_HEADING}>Meet the Team</h2>
          </div>
          <TeamSlideshow />
        </section>

        {/* News */}
        <section className="py-10 lg:py-14">
          <div className="mb-6 flex items-baseline justify-center lg:justify-between">
            <h2 className={SECTION_HEADING}>Latest News</h2>
            <Link to="/blog" className={`hidden lg:inline ${ACCENT_LINK}`}>
              See all news →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {latest.map((item) => (
              <NewsCard key={item.href + item.title} item={item} />
            ))}
          </div>
          <div className="mt-6 text-center lg:hidden">
            <Link to="/blog" className={ACCENT_LINK}>
              See all news →
            </Link>
          </div>
        </section>

        {/* Partners */}
        <section className="py-10 lg:py-14">
          <div className="mb-6 flex items-baseline justify-center lg:justify-between">
            <h2 className={SECTION_HEADING}>Our Partners</h2>
            <Link to="/partners" className={`hidden lg:inline ${ACCENT_LINK}`}>
              All partners →
            </Link>
          </div>
          <PartnersMainPage />
          <div className="mt-6 text-center lg:hidden">
            <Link to="/partners" className={ACCENT_LINK}>
              All partners →
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}

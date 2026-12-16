import React, { useEffect, useState } from "react";
import Link from "@docusaurus/Link";

// Group photos shown on the homepage, in order. `position` sets which part of
// the photo stays visible when it is cropped to the slideshow's frame.
const SLIDES = [
  {
    src: "img/summer-gathering-2026-1.jpg",
  },
  {
    src: "img/summer-gathering-2025-3.jpg",
  },
  {
    src: "img/group-pic-summer-2024.jpg",
    position: "center 70%",
  },
];

const AUTOPLAY_MS = 6000;

export default function TeamSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (paused || focused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, focused]);

  const go = (i) => setIndex((i + SLIDES.length) % SLIDES.length);

  return (
    <div
      className="mx-auto w-full max-w-4xl"
      role="group"
      aria-roledescription="carousel"
      aria-label="Team photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className="relative aspect-[15/7] w-full overflow-hidden rounded-lg bg-gray-900 shadow-lg">
        <Link to="/team" className="group absolute inset-0 block focus:outline-none">
          {SLIDES.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={i === index ? "The REALISE Lab team" : ""}
              aria-hidden={i !== index}
              loading={i === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              style={{ objectPosition: s.position || "center" }}
            />
          ))}
          {/* Focus ring drawn above the photos so overflow-hidden can't clip it. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg ring-inset ring-blue-500 group-focus-visible:ring-4"
          />
        </Link>

        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => { go(index - 1); setPaused(true); }}
          className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-black/40 text-xl text-white hover:bg-black/60"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => { go(index + 1); setPaused(true); }}
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-black/40 text-xl text-white hover:bg-black/60"
        >
          ›
        </button>
      </div>

      <div className="mt-2 flex justify-center gap-1">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            onClick={() => { setIndex(i); setPaused(true); }}
            className="group flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0"
          >
            <span
              className={`block h-2.5 w-2.5 rounded-full ${
                i === index ? "bg-blue-600" : "bg-gray-300 group-hover:bg-gray-400"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="mt-5 text-center">
        <Link
          to="/team"
          className="inline-block rounded-full border border-solid border-gray-300 px-5 py-2 font-semibold text-gray-900 no-underline hover:border-gray-500 hover:bg-gray-50 hover:text-gray-900 hover:no-underline dark:border-gray-600 dark:text-gray-100 dark:hover:border-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
        >
          See everyone on the team →
        </Link>
      </div>
    </div>
  );
}

import React from "react";
import { partners } from "../../content/Partners";

// Compact logo grid for the homepage; the /partners page has its own component.
const PartnersMainPage = () => (
  <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-4">
    {partners.map((partner) => (
      <a
        key={partner.name}
        href={partner.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-20 items-center justify-center rounded-xl border border-solid border-gray-100 bg-white p-3 transition hover:shadow-md lg:h-24 dark:border-gray-700 dark:bg-white/90"
      >
        <img
          className="max-h-11 max-w-[85%] object-contain lg:max-h-14"
          src={partner.imagePath}
          alt={partner.name}
          loading="lazy"
        />
      </a>
    ))}
  </div>
);

export default PartnersMainPage;

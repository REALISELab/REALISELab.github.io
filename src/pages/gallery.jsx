import React from "react";
import Layout from "@theme/Layout";
import { gallery } from "../../content/Gallery";

const GalleryCard = ({ item }) => (
  <article className="flex flex-col overflow-hidden rounded-xl shadow-md bg-white dark:bg-gray-800">
    <a href={`/${item.image}`} target="_blank" rel="noopener noreferrer" className="block">
      <img
        src={`/${item.image}`}
        alt={item.title}
        loading="lazy"
        className="w-full aspect-[4/3] object-cover transition duration-150 hover:scale-105"
      />
    </a>
    <div className="flex flex-col flex-1 p-5">
      <p className="text-sm text-gray-500 dark:text-gray-400">{item.date}</p>
      <h2 className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
        {item.title}
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 flex-1">
        {item.description}
      </p>
      {item.href && (
        <a href={item.href} className="mt-3 text-sm text-blue-500 underline">
          Read more
        </a>
      )}
    </div>
  </article>
);

export default function Gallery() {
  return (
    <Layout title="Gallery">
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-5xl lg:mx-0 px-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Gallery
            </h1>
            <p className="mt-8 text-lg leading-8 text-gray-600 dark:text-gray-300">
              Moments from the events we attend and host, and from life in the lab.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 px-4 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <GalleryCard key={item.image} item={item} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

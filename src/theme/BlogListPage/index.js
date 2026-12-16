// Swizzled from @docusaurus/theme-classic: shows the News (blog) list as a grid
// of image cards instead of full post previews. A card's picture comes from the
// post's `image:` front matter; posts without one get the lab logo.
import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';

function BlogListPageMetadata({metadata}) {
  const {
    siteConfig: {title: siteTitle},
  } = useDocusaurusContext();
  const {blogDescription, blogTitle, permalink} = metadata;
  const title = permalink === '/' ? siteTitle : blogTitle;
  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

// Picture for posts without a photo (mostly papers): the venue in large type,
// from the post's `venue:` and `kind:` front matter. Colour depends on the kind.
const tileColors = {
  'Conference paper': 'from-[#0b2545] to-[#1d4e89]',
  'Journal paper': 'from-[#3b1f5c] to-[#6a3d9a]',
  'Research grant': 'from-[#0f3d2e] to-[#1f7a5a]',
};

function VenueTile({venue, kind}) {
  const colors = tileColors[kind] || 'from-[#3a2a12] to-[#8a5a1c]';
  return (
    <div
      className={clsx(
        'relative w-full aspect-[4/3] bg-gradient-to-br flex flex-col items-center justify-center p-6 text-center transition duration-150 hover:scale-105',
        colors,
      )}>
      {kind && (
        <span className="absolute top-4 left-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white">
          {kind}
        </span>
      )}
      <span className="text-4xl font-extrabold tracking-tight text-white leading-tight">{venue}</span>
      <span className="absolute bottom-4 right-4 text-xs font-semibold tracking-widest text-white/60">REALISE LAB</span>
    </div>
  );
}

function NewsCard({post}) {
  const {metadata, frontMatter} = post.content;
  const image = frontMatter.image;
  // Photos fill the frame; logos and diagrams (PNG) are shown whole on white.
  const isPhoto = image && /\.jpe?g$/i.test(image);
  return (
    <article className="flex flex-col overflow-hidden rounded-xl shadow-md bg-white dark:bg-gray-800">
      <Link to={metadata.permalink} className="block overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={metadata.title}
            loading="lazy"
            className={clsx(
              'w-full aspect-[4/3] transition duration-150 hover:scale-105',
              isPhoto ? 'object-cover' : 'object-contain bg-white p-4',
            )}
          />
        ) : frontMatter.venue ? (
          <VenueTile venue={frontMatter.venue} kind={frontMatter.kind} />
        ) : (
          <div className="w-full aspect-[4/3] bg-black flex items-center justify-center p-8 transition duration-150 hover:scale-105">
            <img src="/img/realise-logo.png" alt="REALISE Lab" className="max-w-full max-h-full object-contain" />
          </div>
        )}
      </Link>
      <div className="flex flex-col flex-1 p-5">
        <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(metadata.date)}</p>
        <h2 className="mt-1 mb-0 !text-lg font-semibold !leading-snug">
          <Link to={metadata.permalink} className="text-gray-900 dark:text-white">
            {metadata.title}
          </Link>
        </h2>
        <div className="flex-1">
          <p className="mt-2 mb-0 text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
            {metadata.description}
          </p>
        </div>
        <Link to={metadata.permalink} className="mt-3 text-sm text-blue-500 underline">
          Read more
        </Link>
      </div>
    </article>
  );
}

const postYear = (post) => new Date(post.content.metadata.date).getUTCFullYear();

function BlogListPageContent({metadata, items}) {
  // All posts are on one page (postsPerPage: 'ALL'), so the year filter can
  // work in the browser. "All" is the default.
  const years = [...new Set(items.map(postYear))].sort((a, b) => b - a);
  const [year, setYear] = useState(null);
  const shown = year ? items.filter((p) => postYear(p) === year) : items;
  const chip = (active) =>
    clsx(
      'rounded-full px-4 py-1.5 text-sm font-medium border cursor-pointer transition',
      active
        ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white'
        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600',
    );
  return (
    <Layout>
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-5xl lg:mx-0 px-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">News</h1>
            <p className="mt-8 text-lg leading-8 text-gray-600 dark:text-gray-300">
              The latest from the REALISE Lab: papers, defenses, awards, events and more.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2 px-4" role="group" aria-label="Filter news by year">
            <button type="button" className={chip(year === null)} aria-pressed={year === null} onClick={() => setYear(null)}>
              All
            </button>
            {years.map((y) => (
              <button key={y} type="button" className={chip(year === y)} aria-pressed={year === y} onClick={() => setYear(y)}>
                {y}
              </button>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 px-4 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => (
              <NewsCard key={post.content.metadata.permalink} post={post} />
            ))}
          </div>
          <div className="mt-12 px-4">
            <BlogListPaginator metadata={metadata} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function BlogListPage(props) {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}

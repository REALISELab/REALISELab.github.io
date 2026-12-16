import React, { useCallback, useEffect, useRef, useState } from "react";
import Layout from "@theme/Layout";
import { gallery } from "../../content/Gallery";

const url = (src) => `/${src}`;

// Album cover: the event's first photo, with its title on top.
const AlbumCard = ({ album, onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    className="group relative block w-full overflow-hidden rounded-xl shadow-md text-left border-0 p-0 cursor-pointer bg-black"
    aria-label={`Open photos: ${album.title}`}
  >
    <img
      src={url(album.photos[0].src)}
      alt={album.title}
      loading="lazy"
      className="w-full aspect-[4/3] object-cover transition duration-300 group-hover:scale-105 group-hover:opacity-90"
    />
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-12">
      <p className="text-xs text-gray-300 m-0">{album.date}</p>
      <h2 className="text-lg font-semibold text-white m-0 leading-snug">{album.title}</h2>
    </div>
    {album.photos.length > 1 && (
      <span className="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
        {album.photos.length} photos
      </span>
    )}
  </button>
);

// Full-screen slideshow for one album: arrows, ←/→ keys, swipe, Esc to close.
// It is remounted (via key) whenever it moves to another album.
const Lightbox = ({ albumIndex, start, onClose, onChangeAlbum }) => {
  const album = gallery[albumIndex];
  const [photoIndex, setPhotoIndex] = useState(start);
  const touchX = useRef(null);
  const count = album.photos.length;

  // Past the last photo of an album, move on to the next album (and back).
  const step = useCallback(
    (delta) => {
      const next = photoIndex + delta;
      if (next >= 0 && next < count) return setPhotoIndex(next);
      const nextAlbum = (albumIndex + delta + gallery.length) % gallery.length;
      onChangeAlbum(nextAlbum, delta < 0 ? gallery[nextAlbum].photos.length - 1 : 0);
    },
    [photoIndex, count, albumIndex, onChangeAlbum]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [step, onClose]);

  const photo = album.photos[Math.min(photoIndex, count - 1)];
  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-3xl text-white hover:bg-white/30 border-0 cursor-pointer";

  return (
    <div
      className="fixed inset-0 z-[1000] flex flex-col bg-black"
      role="dialog"
      aria-modal="true"
      aria-label={album.title}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm text-gray-300">
          {albumIndex + 1} / {gallery.length} events
        </span>
        <button
          type="button"
          onClick={onClose}
          className="h-10 w-10 rounded-full bg-white/15 text-2xl text-white hover:bg-white/30 border-0 cursor-pointer"
          aria-label="Close"
        >
          ×
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center min-h-0 px-16">
        <button type="button" className={`${arrow} left-3`} aria-label="Previous photo"
          onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
        <img
          key={photo.src}
          src={url(photo.src)}
          alt={photo.caption || album.title}
          className="max-h-full max-w-full object-contain rounded-md"
          onClick={(e) => e.stopPropagation()}
        />
        <button type="button" className={`${arrow} right-3`} aria-label="Next photo"
          onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
      </div>

      <div className="px-6 py-4 text-center text-white" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm text-gray-400 m-0">
          {album.date}
          {count > 1 && ` · Photo ${photoIndex + 1} of ${count}`}
        </p>
        <h2 className="text-xl font-semibold text-white mt-1 mb-1">{album.title}</h2>
        <p className="text-gray-300 m-0">
          {photo.caption ? `${photo.caption}. ` : ""}
          {album.description}
          {album.href && (
            <>
              {" "}
              <a href={album.href} className="text-blue-300 underline">Read more</a>
            </>
          )}
        </p>
        {count > 1 && (
          <div className="mt-3 flex justify-center gap-2">
            {album.photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                aria-label={`Photo ${i + 1}`}
                onClick={() => setPhotoIndex(i)}
                className={`h-2.5 w-2.5 rounded-full border-0 p-0 cursor-pointer ${i === photoIndex ? "bg-white" : "bg-white/35"}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default function Gallery() {
  const [open, setOpen] = useState(null); // { album, photo } or null

  return (
    <Layout title="Gallery">
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-5xl lg:mx-0 px-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Gallery</h1>
            <p className="mt-8 text-lg leading-8 text-gray-600 dark:text-gray-300">
              Moments from the events we attend and host, and from life in the lab.
              Click an event to flip through its photos.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((album, i) => (
              <AlbumCard key={album.title} album={album} onOpen={() => setOpen({ album: i, photo: 0 })} />
            ))}
          </div>
        </div>
      </div>
      {open && (
        <Lightbox
          key={`${open.album}-${open.photo}`}
          albumIndex={open.album}
          start={open.photo}
          onClose={() => setOpen(null)}
          onChangeAlbum={(album, photo) => setOpen({ album, photo })}
        />
      )}
    </Layout>
  );
}


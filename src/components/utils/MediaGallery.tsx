"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

type Props = {
  title: string;
  images: string[];
  video?: string;
};

export default function MediaGallery({
  title,
  images,
  video,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [currentIndex, setCurrentIndex] =
    useState<number | null>(null);

  const activeImage =
    currentIndex === null
      ? undefined
      : images[currentIndex];

  useEffect(() => {
    const dialog = dialogRef.current;

    if (activeImage && dialog && !dialog.open) {
      dialog.showModal();
    }

    if (!activeImage && dialog?.open) {
      dialog.close();
    }
  }, [activeImage]);

  function move(direction: number) {
    if (!images.length) return;

    setCurrentIndex((index) =>
      index === null
        ? null
        : (index + direction + images.length) %
          images.length
    );
  }

  if (!images.length && !video) return null;

  return (
    <section className="mt-12 space-y-6">

      <h2 className="font-architect text-2xl font-semibold">
        Media
      </h2>

      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {images.map((src, index) => (
            <button
              key={`${index}-${src}`}
              type="button"
              aria-label={`View ${title} image ${index + 1}`}
              onClick={() => setCurrentIndex(index)}
              className="group relative w-full h-52 sm:h-64 xl:h-72 rounded-xl overflow-hidden cursor-pointer"
            >
              <Image
                src={src}
                alt={`${title} image ${index + 1}`}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 250px"
                className="object-contain md:object-cover transition group-hover:scale-105"
              />
            </button>
          ))}

        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${title} image preview`}
        className="fixed inset-0 m-auto max-w-none max-h-none w-[94vw] h-[85vh] rounded-xl bg-zinc-950 text-white backdrop:bg-black/85"
        onClose={() => setCurrentIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >

        {activeImage && (
          <>
            <div className="relative w-full h-full">

              <Image
                src={activeImage}
                alt={`${title} image ${(currentIndex ?? 0) + 1}`}
                fill
                sizes="94vw"
                className="object-contain"
              />

            </div>

            <button
              type="button"
              aria-label="Close image preview"
              className="absolute top-3 right-3 p-2 rounded-full bg-black/70"
              onClick={() => dialogRef.current?.close()}
            >
              <X />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 -translate-y-1/2 p-2 rounded-full bg-black/70"
                  onClick={() => move(-1)}
                >
                  <ChevronLeft />
                </button>

                <button
                  type="button"
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 -translate-y-1/2 p-2 rounded-full bg-black/70"
                  onClick={() => move(1)}
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </>
        )}

      </dialog>

      {video && (
        <div className="aspect-video rounded-xl overflow-hidden shadow-md">

          <iframe
            src={video}
            title={`${title} video`}
            loading="lazy"
            className="w-full h-full"
            allowFullScreen
          />

        </div>
      )}

    </section>
  );
}
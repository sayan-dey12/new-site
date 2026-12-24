"use client";

import Image from "next/image";

import {
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  images: string[];
  video?: string;
};

const rotations = [
  "",
  "media-photo-right",
  "media-photo-straight",
];

const viewerControl = `
  inline-flex size-11 shrink-0
  items-center justify-center
  rounded-lg border border-white/20
  bg-white/10 text-white
  hover:bg-white/20
  focus-visible:outline-2
  focus-visible:outline-white
`;

export default function MediaGallery({
  title,
  images,
  video,
}: Props) {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const imageAreaRef = useRef<HTMLDivElement>(null);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const totalImages = images.length;
  const activeImage = images[currentIndex];

  // Show a maximum of three photographs.
  const previewImages = images.slice(0, 3);

  function openGallery(
    index: number,
    trigger: HTMLButtonElement
  ) {
    triggerRef.current = trigger;

    setCurrentIndex(index);
    setZoomed(false);
    setOpen(true);
  }

  function selectImage(index: number) {
    setCurrentIndex(index);
    setZoomed(false);
  }

  function move(direction: number) {
    if (totalImages <= 1) return;

    setCurrentIndex((index) =>
      (index + direction + totalImages) % totalImages
    );

    setZoomed(false);
  }

  // Center the scrollable image when zooming.
  useEffect(() => {
    if (!open) return;

    const area = imageAreaRef.current;

    if (!area) return;

    if (zoomed) {
      area.scrollLeft =
        (area.scrollWidth - area.clientWidth) / 2;

      area.scrollTop =
        (area.scrollHeight - area.clientHeight) / 2;
    } else {
      area.scrollLeft = 0;
      area.scrollTop = 0;
    }
  }, [zoomed, currentIndex, open]);

  function handleTouchStart(
    event: TouchEvent<HTMLDivElement>
  ) {
    if (zoomed || event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  }

  function handleTouchMove(
    event: TouchEvent<HTMLDivElement>
  ) {
    if (event.touches.length > 1) {
      touchStart.current = null;
    }
  }

  function handleTouchEnd(
    event: TouchEvent<HTMLDivElement>
  ) {
    const start = touchStart.current;

    touchStart.current = null;

    if (
      !start ||
      zoomed ||
      event.changedTouches.length !== 1
    ) {
      return;
    }

    const end = event.changedTouches[0];

    const deltaX = end.clientX - start.x;
    const deltaY = end.clientY - start.y;

    // Prevent vertical gestures from changing images.
    if (
      Math.abs(deltaX) < 50 ||
      Math.abs(deltaX) < Math.abs(deltaY) * 1.4
    ) {
      return;
    }

    move(deltaX < 0 ? 1 : -1);
  }

  if (!totalImages && !video) return null;

  return (
    <section className="mt-12 mb-10 space-y-6">

      {/* SECTION HEADING */}

      <div className="space-y-2">
        <h2 className="font-architect text-2xl sketch-underline">
          Media
        </h2>

        {totalImages > 0 && (
          <p className="font-handwriting text-xl text-muted-foreground">
            A closer look at the project.
          </p>
        )}
      </div>

      {/* PHOTOGRAPH PREVIEWS */}

      {totalImages > 0 && (
        <div className="space-y-6">

          <div
            className={cn(
              "grid grid-cols-1 gap-6 px-4 py-5",

              totalImages === 1 &&
                "max-w-sm mx-auto",

              totalImages === 2 &&
                "sm:grid-cols-2",

              totalImages >= 3 &&
                "sm:grid-cols-3"
            )}
          >
            {previewImages.map((src, index) => (
              <div
                key={`${src}-${index}`}
                data-count={totalImages}
                className={cn(
                  "min-w-0",

                  index > 0 && "hidden sm:block",

                  index === 0 &&
                    totalImages > 1 &&
                    "media-photo-stack"
                )}
              >
                <button
                  type="button"
                  onClick={(event) =>
                    openGallery(
                      index,
                      event.currentTarget
                    )
                  }
                  aria-label={
                    `View ${title} image ${index + 1}`
                  }
                  className={cn(
                    "media-photo group",
                    rotations[index]
                  )}
                >
                  <div className="
                    relative w-full aspect-4/3
                    overflow-hidden rounded-sm
                    bg-muted/40
                  ">
                    <Image
                      src={src}
                      alt={`${title} image ${index + 1}`}
                      fill
                      sizes="
                        (max-width: 639px) 90vw,
                        (max-width: 1023px) 30vw,
                        260px
                      "
                      className="object-contain"
                    />

                    {/* Fullscreen indicator */}

                    <span className="
                      absolute bottom-2 right-2
                      rounded-md bg-background/90
                      text-foreground p-2
                      border border-pencil
                      opacity-0
                      group-hover:opacity-100
                      group-focus-visible:opacity-100
                      motion-safe:transition-opacity
                    ">
                      <Maximize2 size={15} />
                    </span>

                    {/* Mobile remaining image count */}

                    {index === 0 &&
                      totalImages > 1 && (
                        <span className="
                          absolute bottom-2 right-2
                          bg-primary
                          text-primary-foreground
                          px-3 py-1 rounded-md
                          font-mono text-sm
                          sm:hidden
                        ">
                          +{totalImages - 1}
                        </span>
                      )}
                  </div>

                  <span className="
                    block pt-2 text-center
                    font-handwriting text-lg
                    text-card-foreground
                  ">
                    Photograph {index + 1}
                  </span>

                </button>
              </div>
            ))}
          </div>

          {/* OPEN ENTIRE GALLERY */}

          <div className="flex justify-center">

            <Button
              type="button"
              variant="outline"
              className="
                notebook-button
                bg-card text-card-foreground
              "
              onClick={(event) =>
                openGallery(0, event.currentTarget)
              }
            >
              <Images size={18} />

              {totalImages === 1
                ? "View photograph"
                : `View all ${totalImages} photographs`}
            </Button>

          </div>
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX */}

      {totalImages > 0 && (
        <Dialog
          open={open}
          onOpenChange={setOpen}
        >
          <DialogContent
            showCloseButton={false}
            className="
              flex flex-col
              w-screen max-w-none sm:max-w-none
              h-dvh
              rounded-none border-0
              bg-zinc-950 text-zinc-100
              p-2 sm:p-4 gap-3
              motion-reduce:animate-none
            "
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              triggerRef.current?.focus();
            }}
            onKeyDown={(event) => {
              if (zoomed) return;

              if (event.key === "ArrowLeft") {
                event.preventDefault();
                move(-1);
              }

              if (event.key === "ArrowRight") {
                event.preventDefault();
                move(1);
              }
            }}
          >

            {/* VIEWER HEADER */}

            <div className="
              flex items-center justify-between
              gap-3 shrink-0
            ">
              <DialogTitle className="
                font-architect text-lg
                text-white truncate
              ">
                {title}
              </DialogTitle>

              <DialogDescription className="sr-only">
                View project photographs.
                Swipe horizontally or use the navigation
                buttons to change photographs.
              </DialogDescription>

              <div className="flex items-center gap-2">

                <span
                  aria-live="polite"
                  className="
                    font-mono text-xs sm:text-sm
                    whitespace-nowrap
                    text-zinc-300
                  "
                >
                  {currentIndex + 1} / {totalImages}
                </span>

                <button
                  type="button"
                  aria-label={
                    zoomed ? "Zoom out" : "Zoom in"
                  }
                  className={viewerControl}
                  onClick={() =>
                    setZoomed((value) => !value)
                  }
                >
                  {zoomed ? (
                    <ZoomOut size={19} />
                  ) : (
                    <ZoomIn size={19} />
                  )}
                </button>

                <DialogClose asChild>
                  <button
                    type="button"
                    aria-label="Close gallery"
                    className={viewerControl}
                  >
                    <X size={21} />
                  </button>
                </DialogClose>

              </div>
            </div>

            {/* MAIN IMAGE VIEWER */}

            <div className="
              relative flex-1 min-h-0
              overflow-hidden
              rounded-lg bg-black
            ">

              <div
                ref={imageAreaRef}
                className={cn(
                  "h-full w-full",
                  zoomed
                    ? "overflow-auto"
                    : "overflow-hidden"
                )}
                style={{
                  touchAction: zoomed
                    ? "auto"
                    : "pan-y pinch-zoom",
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={() => {
                  touchStart.current = null;
                }}
              >

                <div
                  className={cn(
                    "relative",

                    zoomed
                      ? "w-[200%] h-[200%]"
                      : "w-full h-full"
                  )}
                >
                  {activeImage && (
                    <Image
                      src={activeImage}
                      alt={
                        `${title} image ${
                          currentIndex + 1
                        }`
                      }
                      fill
                      sizes={zoomed ? "200vw" : "100vw"}
                      loading="eager"
                      draggable={false}
                      className="object-contain select-none"
                    />
                  )}
                </div>

              </div>

              {/* DESKTOP ARROWS */}

              {totalImages > 1 && !zoomed && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() => move(-1)}
                    className={cn(
                      viewerControl,
                      `
                        hidden sm:inline-flex
                        absolute left-3 top-1/2
                        -translate-y-1/2
                        bg-black/60
                      `
                    )}
                  >
                    <ChevronLeft />
                  </button>

                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() => move(1)}
                    className={cn(
                      viewerControl,
                      `
                        hidden sm:inline-flex
                        absolute right-3 top-1/2
                        -translate-y-1/2
                        bg-black/60
                      `
                    )}
                  >
                    <ChevronRight />
                  </button>
                </>
              )}

            </div>

            {/* MOBILE NAVIGATION */}

            {totalImages > 1 && (
              <div className="
                flex items-center justify-center
                gap-5 sm:hidden shrink-0
              ">
                <button
                  type="button"
                  aria-label="Previous photograph"
                  className={viewerControl}
                  onClick={() => move(-1)}
                >
                  <ChevronLeft />
                </button>

                <span className="
                  font-handwriting text-lg text-zinc-300
                ">
                  {zoomed
                    ? "Drag to explore"
                    : "Swipe to explore"}
                </span>

                <button
                  type="button"
                  aria-label="Next photograph"
                  className={viewerControl}
                  onClick={() => move(1)}
                >
                  <ChevronRight />
                </button>

              </div>
            )}

            {/* DESKTOP THUMBNAILS */}

            {totalImages > 1 && (
              <div className="
                hidden sm:flex
                shrink-0 max-w-full
                gap-2 overflow-x-auto
                p-2
              ">
                {images.map((src, index) => (
                  <button
                    key={`${src}-${index}`}
                    type="button"
                    aria-label={
                      `View photograph ${index + 1}`
                    }
                    aria-current={
                      index === currentIndex
                        ? "true"
                        : undefined
                    }
                    onClick={() => selectImage(index)}
                    className={cn(
                      `
                        relative shrink-0
                        w-20 h-14 rounded-md
                        overflow-hidden border-2
                        bg-zinc-900
                        focus-visible:outline-2
                        focus-visible:outline-white
                      `,

                      index === currentIndex
                        ? "border-ink opacity-100"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="80px"
                      loading="lazy"
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

          </DialogContent>
        </Dialog>
      )}

      {/* EXISTING VIDEO SUPPORT */}

      {video && (
        <div className="notebook-card p-2">
          <div className="
            aspect-video overflow-hidden rounded-md
          ">
            <iframe
              src={video}
              title={`${title} video`}
              loading="lazy"
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        </div>
      )}

    </section>
  );
}
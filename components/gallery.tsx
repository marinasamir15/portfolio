"use client";

import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const control =
  "flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white/20";

/** Project preview that opens a full-screen gallery. */
export function Gallery({ title, images }: { title: string; images: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);

  return (
    <>
      <button
        type="button"
        aria-label={`Open ${title} gallery`}
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
        className="group/image relative block w-full cursor-pointer overflow-hidden rounded-2xl"
      >
        <Image
          src={images[0]}
          alt={`${title} preview`}
          width={1600}
          height={800}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="h-auto w-full transition-transform duration-700 group-hover/image:scale-105"
        />
        <span className="absolute inset-0 flex items-center justify-center transition-all duration-500 group-hover/image:bg-black/50 group-hover/image:backdrop-blur-sm">
          <span className="flex translate-y-4 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium tracking-wide text-white opacity-0 transition-all duration-500 group-hover/image:translate-y-0 group-hover/image:opacity-100">
            <Images aria-hidden className="h-5 w-5" />
            Gallery · {images.length} {many ? "photos" : "photo"}
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`${title} gallery`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(92vw,1200px)] bg-transparent backdrop:bg-black/80 backdrop:backdrop-blur-md"
      >
        <div className="mb-3 flex items-center justify-between text-white">
          <p className="font-medium">
            {title}{" "}
            {many && (
              <span className="text-white/70">
                {index + 1} / {images.length}
              </span>
            )}
          </p>
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()} className={control}>
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <Image src={images[index]} alt={`${title} screenshot ${index + 1}`} width={1600} height={800} sizes="92vw" className="h-auto w-full rounded-2xl" />
        {many && (
          <div className="mt-4 flex justify-center gap-4">
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={control}>
              <ChevronLeft aria-hidden />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className={control}>
              <ChevronRight aria-hidden />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

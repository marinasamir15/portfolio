"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { profile } from "@/lib/data";

/** Portrait card that tilts towards the cursor. Shows a monogram if the photo is null or its file is missing. */
export function ProfileCard() {
  const card = useRef<HTMLDivElement>(null);
  const [photoFailed, setPhotoFailed] = useState(false);
  const photo = photoFailed ? null : profile.photo;

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.current.style.transform = `rotateX(${(0.5 - y) * 14}deg) rotateY(${(x - 0.5) * 14}deg)`;
    card.current.style.setProperty("--px", `${x * 100}%`);
    card.current.style.setProperty("--py", `${y * 100}%`);
  };
  const reset = () => {
    if (card.current) card.current.style.transform = "";
  };

  return (
    <div className="bg-muted/50 w-full max-w-sm rounded-3xl border p-4 shadow-2xl backdrop-blur-2xl">
      <div style={{ perspective: 700 }} onPointerMove={tilt} onPointerLeave={reset}>
        <div
          ref={card}
          className="group relative aspect-[0.718] overflow-hidden rounded-[30px] bg-[#1c1510] shadow-xl transition-transform duration-300 ease-out"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(180deg, transparent 0 9%, rgb(220 160 100 / 0.55) 12%, transparent 16% 24%), linear-gradient(145deg, rgb(150 105 65 / 0.75), rgb(57 40 28 / 0.6))",
              filter: "blur(6px)",
              transform: "scale(1.1)",
            }}
          />
          {photo ? (
            <>
              {/* Unoptimized so a deleted file isn't still served from the image cache. */}
              <Image
                src={photo}
                alt={`Portrait of ${profile.fullName}`}
                fill
                unoptimized
                onError={() => setPhotoFailed(true)}
                className="object-cover object-top"
              />
              {/* On hover the wall blurs and lights up under the cursor, while the cut-out on top stays sharp. */}
              {profile.photoHover && (
                <div aria-hidden>
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <Image src={profile.photoHover.backdrop} alt="" fill unoptimized className="object-cover object-top" />
                    <div
                      className="absolute inset-0 mix-blend-overlay"
                      style={{ background: "radial-gradient(circle at var(--px, 50%) var(--py, 50%), rgb(255 228 205 / 0.65), rgb(0 0 0 / 0.45) 75%)" }}
                    />
                  </div>
                  <Image src={profile.photoHover.person} alt="" fill unoptimized className="object-cover object-top" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/85 via-black/45 to-transparent" />
            </>
          ) : (
            <div aria-hidden className="absolute inset-0 flex items-center justify-center pt-16">
              <span className="flex size-44 items-center justify-center rounded-full border border-[#dcc0a1]/40 bg-black/35 font-serif text-7xl text-[#f3dcc0] italic shadow-2xl backdrop-blur-md">
                MS
              </span>
            </div>
          )}
          <div className={`absolute inset-x-0 text-center ${photo ? "bottom-7" : "top-10"}`}>
            <p className="bg-linear-to-b from-white to-[#dcc0a1] bg-clip-text text-3xl font-semibold text-transparent lg:text-4xl">{profile.firstName}</p>
            <p className="text-sm font-semibold text-[#ecd5ba] md:text-base">{profile.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

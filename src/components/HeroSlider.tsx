"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Photo } from "@/components/Gallery";

const DELAY_MS = 5000;

export default function HeroSlider({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const count = photos.length;

  const goTo = (i: number) => {
    if (i === active) return;
    setPrevious(active);
    setActive(i);
  };

  // Move to the next photo every few seconds (skipped if the visitor prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      setPrevious(active);
      setActive((active + 1) % count);
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, [active, count]);

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {photos.map((photo, i) => {
          // -1 = off to the left, 0 = on screen, 1 = waiting on the right
          const offset = ((i - active + count + 1) % count) - 1;
          // Only the photo leaving and the photo arriving animate; the rest jump into place unseen
          const moving = i === active || i === previous;
          return (
            <div
              key={photo.src}
              className={`absolute inset-0 ${
                moving
                  ? "transition-transform duration-1000 ease-in-out motion-reduce:transition-none"
                  : ""
              }`}
              style={{ transform: `translateX(${offset * 100}%)` }}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover opacity-40"
              />
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center gap-3">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === active}
            className={`h-2.5 w-2.5 rounded-full border border-white transition ${
              i === active ? "bg-white" : "hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </>
  );
}

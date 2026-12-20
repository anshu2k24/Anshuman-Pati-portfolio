"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const photos = [
  ["banner.webp", "Mentoring a workshop at DSCE", "36%"],
  ["hack_explain.jpeg", "Walking through a hackathon demo", "50%"],
  ["shatru.jpeg", "Team Shatru at Altaria", "38%"],
  ["dias_acm.jpeg", "Speaking at an ACM session", "34%"],
  ["stage_formal.jpeg", "Hosting a college event", "40%"],
  ["acm_summer_cert.jpeg", "Summer school graduation at IISc", "50%"],
  ["acm_dig.jpeg", "With the robotics faculty at IISc", "35%"],
  ["acm_ppl.jpeg", "Our Edge AI and Robotics cohort", "50%"],
  ["me_iisc.jpeg", "On campus at IISc Bangalore", "37%"],
];

export default function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(null);
  const [file, caption] = photos[current];

  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setCurrent((current + 1) % photos.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [current, playing]);

  function move(step) {
    setCurrent((index) => (index + step + photos.length) % photos.length);
  }

  return (
    <section
      aria-label="Campus photographs"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
    >
      <div
        className="relative isolate aspect-[4/3] touch-pan-y overflow-hidden rounded-xl bg-neutral-950 sm:aspect-[16/10] lg:aspect-[4/3]"
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        {photos.map(([src, alt, focus], index) => (
          <Image
            key={src}
            src={"/images/" + src}
            alt={alt}
            aria-hidden={index !== current}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 540px, 100vw"
            style={{ objectPosition: "center " + focus }}
            className={`object-cover motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${index === current ? "opacity-100" : "scale-105 opacity-0"}`}
          />
        ))}
        <a
          href={"/images/" + file}
          aria-label={"View full photo: " + caption}
          className="absolute inset-0 bg-linear-to-t from-black/85 via-transparent to-transparent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        />
        <button
          type="button"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying(!playing)}
          className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/55 text-sm text-white hover:bg-black/80"
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white sm:p-6">
          <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
            <p className="mb-1 font-mono text-xs tracking-widest">{current + 1} / {photos.length}</p>
            <p className="text-sm font-medium sm:text-lg">{caption}</p>
          </div>
          <div className="pointer-events-auto flex shrink-0">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className="size-11 cursor-pointer text-2xl hover:text-blue-200">←</button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)} className="size-11 cursor-pointer text-2xl hover:text-blue-200">→</button>
          </div>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-9 gap-1 sm:gap-2">
        {photos.map(([src, alt, focus], index) => (
          <button
            type="button"
            key={src}
            aria-label={"Show " + alt}
            aria-pressed={current === index}
            onClick={() => setCurrent(index)}
            className="relative aspect-square cursor-pointer overflow-hidden rounded-sm opacity-60 hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-blue-600 aria-pressed:ring-offset-1"
          >
            <Image src={"/images/" + src} alt="" fill sizes="72px" className="object-cover" style={{ objectPosition: "center " + focus }} />
          </button>
        ))}
      </div>
    </section>
  );
}

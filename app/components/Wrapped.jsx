"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Wrapped.module.css";

const stories = [
  ["Tata, 2026 :)", "Here’s what 2026 did to me.", "stage_formal.jpeg", "hack_explain.jpeg", "me_iisc.jpeg"],
  ["9.805", "Kept my CGPA up and survived NPTEL with an Elite + Silver in machine learning."],
  ["8+ hackathons", "Two wins! That’s Team Shatru at Altaria.", "shatru.jpeg"],
  ["Top 100", "Selected nationwide for ACM Summer School at IISc. We studied Edge AI and robotics.", "acm_summer_cert.jpeg"],
  ["First paper!", "I presented Drishti, our campus safety project, at IEEE TEMSCON-ASPAC as first author."],
  ["10+ stages", "I got to host Catalysis and HackMan X, our 24-hour hackathon.", "stage_formal.jpeg"],
  ["6 months", "Finished my research internship at Technogrep. Later, I freelanced at Archscale Guild."],
  ["The best part", "Made a ton of friends across the country.", "acm_ppl.jpeg"],
  ["Hello, 2027", "Woof, I had fun. 2027 better know what it’s getting into XD", "dias_acm.jpeg"],
];

function StoryTitle({ title }) {
  const [count, setCount] = useState(null);
  const number = title.match(/^(?:Top )?(\d+(?:\.\d+)?)/)?.[1];

  useEffect(() => {
    if (!number || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    const decimals = number.split(".")[1]?.length ?? 0;
    let frame;
    function tick(now) {
      const progress = Math.min(1, Math.max(0, now - start) / 550);
      setCount((Number(number) * (1 - (1 - progress) ** 3)).toFixed(decimals));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [number]);

  return <h2 aria-label={title}><span aria-hidden="true">{count ? title.replace(number, count) : title}</span></h2>;
}

export default function Wrapped() {
  const dialog = useRef(null);
  const touch = useRef(null);
  const [step, setStep] = useState(0);
  const [title, caption, ...photos] = stories[step];
  const last = step === stories.length - 1;

  function move(by) {
    setStep((i) => Math.max(0, Math.min(stories.length - 1, i + by)));
  }

  return (
    <>
      <button className={styles.ticket} aria-haspopup="dialog" onClick={() => {
        setStep(0);
        dialog.current.showModal();
      }}>
        <svg aria-hidden="true" viewBox="0 0 48 52" fill="none" stroke="currentColor" strokeWidth="4">
          <path d="M24 24C-14 21 10-11 24 24C40-9 58 22 24 24ZM24 24Q21 39 5 40M24 24Q32 25 36 48" />
        </svg>
        <strong>2026 Wrapped</strong>
        <span className="font-hand">Unwrap ↗</span>
      </button>
      <dialog ref={dialog} className={styles.book} aria-label="Anshuman’s 2026 Wrapped"
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}>
        <div className={styles.page} style={{backgroundColor: ["#ffdf65", "#b4efd7", "#ff9987"][step % 3]}}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 48) move(dx < 0 ? 1 : -1);
          }}>
          <div className="flex gap-1" aria-hidden="true">
            {stories.map(([name], i) => <span key={name} className={'h-1 flex-1 rounded-full bg-current ' + (i > step ? 'opacity-20' : '')} />)}
          </div>
          <header className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-widest">AP / WRAPPED ’26</span>
            <button aria-label="Close recap" onClick={() => dialog.current.close()}>×</button>
          </header>
          <div className="flex flex-1">
            <span className="sr-only" aria-live="polite" aria-atomic="true">{title}. {caption}</span>
            <article key={step} className={styles.story}>
              {photos.length > 0 && <div className={styles.photos}>
                {photos.map((file) => (
                  <Image key={file} src={'/images/' + file} alt="" width={600} height={450} sizes="390px" />
                ))}
              </div>}
              <StoryTitle title={title} />
              <p>{caption}</p>
              {last && Array.from({length: 32}, (_, i) =>
                <i key={i} aria-hidden="true" style={{left: (i * 37 % 100) + '%', animationDelay: (i % 9) * 0.09 + 's'}} />)}
            </article>
          </div>
          <div className={styles.controls + " " + "flex items-center justify-between"}>
            <button aria-label="Previous story" disabled={!step} onClick={() => move(-1)}>←</button>
            <span className="font-mono text-sm">{step + 1} / {stories.length}</span>
            <button aria-label={last ? "Replay" : "Next story"} onClick={() => last ? setStep(0) : move(1)}>
              {last ? "↻" : "→"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

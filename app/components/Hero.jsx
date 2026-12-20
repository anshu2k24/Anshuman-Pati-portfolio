"use client";

import Socials from "./Socials";
import PhotoCarousel from "./PhotoCarousel";

export default function Hero() {
  return (
    <section id="home" className="pt-24 lg:pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.08]">
              Anshuman Pati
            </h1>

            <p className="max-w-xl text-xl leading-relaxed text-neutral-800 sm:text-2xl">
              I’m an engineering student in Bengaluru working on machine unlearning,
              LLM security and real-time computer vision.
            </p>

            <p className="max-w-xl text-lg leading-relaxed text-neutral-600">
              I’m the first author of an{" "}
              <a href="#writing" className="underline underline-offset-4">IEEE paper on anomaly detection in live video</a>. At DSCE, I give{" "}
              <a href="#talks" className="underline underline-offset-4">technical talks and host events</a>.
            </p>

            <p className="text-base font-medium text-neutral-800">
              Open to internships in applied AI and ML research.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/Anshuman-Pati.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-neutral-900 text-white px-6 py-3.5 text-base font-medium rounded-xl hover:bg-neutral-800 transition-all shadow-sm"
                >
                  Resume (PDF)
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center bg-white text-neutral-800 border border-neutral-300 px-6 py-3.5 text-base font-medium rounded-xl hover:border-neutral-900 hover:text-neutral-900 transition-all shadow-xs"
                >
                  Get in touch
                </a>
              </div>
              <Socials id="intro-socials" />
            </div>
          </div>

          <div className="order-first min-w-0 lg:order-last lg:col-span-6">
            <PhotoCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}

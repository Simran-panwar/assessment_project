"use client";

import { useState } from "react";

const CONNECTIVITY = [
  ["Hunter Valley Golf And Country Club", "220m"],
  ["Rydges Resort Hunter Valley", "550m"],
  ["Cressnock Airport", "1.7km"],
  ["Cressnock CBD", "7km"],
  ["Nulkaba Public School", "4.8km"],
  ["Cressnock Hospital", "7.3km"],
  ["Mcdonalds, KFC, Oporto", "7km"],
];

const SLIDES = [
  "/assets/launching1.avif",
  "/assets/polo.avif",
  "assets/sprint.jpg",
];

export default function Launching() {
  const [slide, setSlide] = useState(0);

  return (
    <section className="bg-white py-6">
      <div className="mx-auto grid max-w-full overflow-hidden rounded-none grid-cols-1 md:grid-cols-[380px_1fr] lg:grid-cols-[420px_1fr]">

        <div className="relative bg-gradient-to-br from-teal-deep via-[#1f5740] to-brand p-5 sm:p-6 text-white">
          <p className="text-base sm:text-lg md:text-xl font-light text-white">LAUNCHING</p>
          <h3 className="mt-4 sm:mt-7 text-xl sm:text-2xl font-bold leading-tight">
            Signature Slam Academy
            <br />
            Hunter Valley
          </h3>

          <p className="my-5 sm:my-8 text-base sm:text-xl font-semibold tracking-wide">
            SSA Connectivity
          </p>

          <ul className="my-4 sm:my-5 space-y-3 sm:space-y-4">
            {CONNECTIVITY.map(([name, dist]) => (
              <li key={name} className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-[13px]">
                <img src="/assets/golfOutline.svg" alt="" className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span className="font-semibold min-w-0 truncate">{name}</span>
                <span className="mx-1 sm:mx-2 flex-1 border-b border-dashed border-white min-w-[8px]" />
                <span className="whitespace-nowrap text-white shrink-0">{dist}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[260px] sm:min-h-[360px] md:min-h-[480px]">
          <img
            src={SLIDES[slide]}
            alt="Aerial view of Hunter Valley"
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 sm:bottom-5 right-4 sm:right-6 flex gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-2 sm:h-2.5 rounded-full transition-all ${slide === i ? "w-5 sm:w-6 bg-white" : "w-2 sm:w-2.5 bg-white/50"
                  }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
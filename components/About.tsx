"use client";

import { useState } from "react";

const TABS = ["About Us", "Coaches", "Vision", "Mission"];

const STATS = [
  { value: "20", label: "courts" },
  { value: "12", label: "coaches" },
  { value: "17", label: "years" },
  { value: "10", label: "clubs" },
];

const IMAGES = [
  {
    src: "/assets/aboutImage1.svg",
    alt: "Tennis coach and player high-five",
  },
  {
    src: "/assets/aboutImage2.svg",
    alt: "Young players at the net",
  },
  {
    src: "/assets/aboutImage3.svg",
    alt: "Player on outdoor court",
  },
  {
    src: "/assets/aboutImage4.svg",
    alt: "Tennis player with racket",
  },
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-12 md:pb-24 md:pt-20">
      <img
        src="/assets/about.svg"
        alt="background shape"
        className="pointer-events-none absolute -top-4 left-0 h-[200px] w-auto select-none object-contain  sm:h-[280px] md:h-[350px] lg:h-[380px] "
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start lg:flex-row">
          <div className="hidden w-[200px] shrink-0 lg:block" />

          <div className="flex-1 text-center lg:text-left">
            <p className="text-center text-[15px] leading-[1.7] text-[#1D1D1D] sm:text-[18px] sm:leading-[32px] md:text-[20px] md:leading-[36px] lg:text-left lg:text-[22px] lg:leading-[38px]">
              To be the first venue in the world to have{" "}
              <span className="font-semibold text-[#A6C437]">
                60 multi surface courts
              </span>{" "}
              at one location and establish first one stop tennis academy in
              the Asia Pacific producing grand slam champions.
            </p>

            <nav className="no-scrollbar mt-6 flex justify-center gap-3 overflow-x-auto pb-4 min-[400px]:gap-6 sm:gap-8 lg:justify-start lg:gap-10">
              {TABS.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 pb-2 text-[11px] transition-all duration-300 min-[400px]:text-[15px] sm:text-[15px] ${
                    active === i
                      ? "font-semibold text-black after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:rounded-full after:bg-[#A6C437]"
                      : "font-semibold text-[#C1C1C1] hover:text-gray-600"
                  }`}
                >
                  {t}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1200px] gap-12 px-6 pt-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-center pt-10 text-center lg:items-start lg:pt-24 lg:text-left">
          <h2 className="relative inline-block pr-4 text-3xl font-bold text-black sm:text-4xl">
            About Us

            <span className="absolute -right-2 top-0 h-2 w-2 rounded-full bg-[#A6C437]" />
          </h2>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-gray-500 lg:max-w-md">
            To be the first venue in the world to have 60 multi surface courts
            at one location and establish first one stop tennis academy in the
            Asia Pacific producing grand slam champions.
          </p>

          <div className="mt-10 grid w-full max-w-md grid-cols-4 gap-4 lg:gap-6">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center lg:items-start"
              >
                <p className="text-2xl font-bold text-[#A6C437] sm:text-3xl lg:text-4xl">
                  {s.value}
                </p>

                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 sm:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <button className="mt-10 rounded-full bg-[#A6C437] px-8 py-3 text-[13px] font-medium text-white shadow-sm transition-transform [@media(hover:hover)]:hover:scale-105 active:scale-95">
            Read More
          </button>
        </div>

        <div className="no-scrollbar mt-4 flex w-full overflow-x-auto md:justify-start lg:mt-0 lg:block lg:overflow-visible">
          <div className="flex w-[130%] shrink-0 flex-col gap-3 px-1 sm:w-full sm:max-w-none md:w-full lg:block lg:space-y-3 lg:px-0">
            <div className="flex gap-3">
              <img
                src={IMAGES[0].src}
                alt={IMAGES[0].alt}
                className="h-[180px] rounded-md object-cover sm:h-[220px] md:h-[240px] lg:h-[220px]"
                style={{ flex: "58 1 0%" }}
              />

              <img
                src={IMAGES[1].src}
                alt={IMAGES[1].alt}
                className="h-[180px] rounded-md object-cover sm:h-[220px] md:h-[240px] lg:h-[220px]"
                style={{ flex: "42 1 0%" }}
              />
            </div>

            <div className="flex gap-3">
              <img
                src={IMAGES[2].src}
                alt={IMAGES[2].alt}
                className="h-[180px] rounded-md object-cover sm:h-[220px] md:h-[240px] lg:h-[220px]"
                style={{ flex: "42 1 0%" }}
              />

              <img
                src={IMAGES[3].src}
                alt={IMAGES[3].alt}
                className="h-[180px] rounded-md object-cover sm:h-[220px] md:h-[240px] lg:h-[220px]"
                style={{ flex: "58 1 0%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
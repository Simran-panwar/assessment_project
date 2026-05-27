import React from "react";
import { MoveRight } from "lucide-react";

export default function CoachesEvents() {
  return (
    <section className="w-full font-sans">
      <div className="grid w-full grid-cols-1 md:grid-cols-2">

        <div className="group relative flex min-h-[220px] flex-col justify-center overflow-hidden md:min-h-[240px]">
          <img
            src="/assets/pickleBall.svg"
            alt="Coaches background"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 px-8 sm:px-10 md:px-12 py-10">
            <h3 className="relative mb-3 inline-block text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-[1.6rem]">
              Our Coaches
              <span
                aria-hidden="true"
                className="absolute -right-3 top-1 h-[7px] w-[7px] rounded-full bg-white"
              />
            </h3>

            <p className="max-w-[300px] text-[13px] font-normal leading-relaxed text-white/80">
              Lorem Ipsum has been the industry's standard dummy text ever
              since the 1500s,
            </p>

            <a
              href="#"
              className="group/link mt-6 inline-flex items-center gap-2.5 text-[13px] font-bold text-white"
            >
              Read More
              <MoveRight
                className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[220px] flex-col justify-center overflow-hidden bg-[#9DB81A] md:min-h-[240px]">

          <div className="relative z-10 px-8 sm:px-10 md:px-12 py-10">
            <h3 className="relative mb-3 inline-block text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-[1.6rem]">
              Events
              <span
                aria-hidden="true"
                className="absolute -right-3 top-1 h-[7px] w-[7px] rounded-full bg-white"
              />
            </h3>

            <p className="max-w-[300px] text-[13px] font-normal leading-relaxed text-white/80">
              Lorem Ipsum has been the industry's standard dummy text ever
              since the 1500s,
            </p>

            <a
              href="#"
              className="group/link mt-6 inline-flex items-center gap-2.5 text-[13px] font-bold text-white"
            >
              Read More
              <MoveRight
                className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <img
            src="/assets/sportsWomen.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-[90%] w-auto object-contain object-bottom  select-none"
          />
        </div>

      </div>
    </section>
  );
}
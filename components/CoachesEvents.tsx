import React from "react";
import { MoveRight } from "lucide-react";

export default function CoachesEvents() {
  return (
    <section className="w-full bg-white font-sans">
      <div className="grid w-full grid-cols-1 md:grid-cols-2">
        <div className="group relative flex min-h-[240px] flex-col justify-center overflow-hidden sm:min-h-[280px] md:min-h-[320px] lg:min-h-[340px]">
          <img
            src="/assets/pickleBall.svg"
            alt="Coaches background"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px]" />

          <div className="relative z-10 px-6 py-8 text-white sm:px-10 sm:py-10 md:px-14 md:py-12 lg:px-16">
            <div className="mb-3 flex items-start gap-1.5">
              <h3 className="relative inline-block text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
                Our Coaches
                <span className="absolute -right-3 top-1 h-2.5 w-2.5 rounded-full bg-white" />
              </h3>
            </div>

            <p className="max-w-xs text-sm font-normal leading-relaxed text-white/80 sm:max-w-sm">
              Lorem Ipsum has been the industry's standard dummy text ever
              since the 1500s.
            </p>

            <a
              href="#"
              className="mt-6 inline-flex w-fit items-center gap-2 border-b border-transparent pb-0.5 text-sm font-semibold tracking-wide transition-all hover:border-white"
            >
              Read More
              <MoveRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="relative flex min-h-[260px] overflow-hidden bg-[#9DB81A] sm:min-h-[300px] md:min-h-[340px]">

  {/* Content */}
  <div className="relative z-10 flex w-full flex-col justify-center px-8 py-10 text-white sm:px-12 md:w-[58%] md:px-16 lg:px-20">
    
    <h3 className="relative inline-block w-fit text-4xl font-extrabold tracking-tight sm:text-5xl">
      Events

      <span className="absolute -right-5 top-1 h-3 w-3 rounded-full bg-white" />
    </h3>

    <p className="mt-8 max-w-[280px] text-lg leading-[1.7] text-white/95">
      Lorem Ipsum has been the industry's standard dummy text ever since the
      1500s,
    </p>

    <a
      href="#"
      className="group mt-10 inline-flex w-fit items-center gap-3 text-lg font-medium text-white"
    >
      Read More

      <MoveRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  </div>

  {/* Sports Woman Image */}
  <div className="absolute bottom-0 right-0 flex h-full w-[42%] items-end justify-end sm:w-[38%] md:w-[40%] lg:w-[36%]">
    <img
      src="/assets/sportsWomen.png"
      alt="Sports Woman"
      className="h-[88%] w-auto object-contain opacity-12"
    />
  </div>
</div>

      </div>
    </section>
  );
}
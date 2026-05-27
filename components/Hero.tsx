import { ChevronsLeft } from "lucide-react";

function WidgetTab({ label, isMobile = false }: { label: string; isMobile?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${isMobile ? "justify-start" : "justify-end"}`}>
      <ChevronsLeft className={`h-4 w-4 ${isMobile ? "text-brand" : "text-brand-light"}`} strokeWidth={2.5} />
      <span className={`text-xs font-semibold tracking-[0.18em] ${isMobile ? "text-neutral-900" : "text-white"}`}>
        {label}
      </span>
      {!isMobile && <span className="ml-1 hidden h-px w-10 bg-brand md:inline-block" />}
    </div>
  );
}

export function HeroWidgets({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <div className={`flex flex-col gap-4 ${isMobile ? "w-full" : "w-[240px] xl:w-[270px]"}`}>
      <WidgetTab label="WEATHER" isMobile={isMobile} />

      <div
        className={`rounded-md p-4 shadow-lg backdrop-blur-sm xl:p-5 border ${isMobile
          ? "bg-neutral-100 text-neutral-900 border-neutral-200"
          : "bg-brand/85 text-white border-white/5"
          }`}
      >
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold xl:text-sm">
          <span className={`inline-block h-2 w-2 rounded-full animate-pulse ${isMobile ? "bg-brand" : "bg-white"}`} />
          Hunter Valley
        </p>

        <div className="flex items-end justify-between">
          <span className="text-4xl font-bold leading-none xl:text-5xl">
            19<sup className="text-xl font-semibold xl:text-2xl">°C</sup>
          </span>

          <div className="text-right">
            <p className="text-sm font-semibold xl:text-base">Weather</p>
            <p className={`text-[11px] xl:text-xs ${isMobile ? "text-neutral-600" : "text-white/80"}`}>
              Saturday, 8 pm
            </p>
          </div>
        </div>
      </div>

      <WidgetTab label="ONGOING MATCHES" isMobile={isMobile} />
      <WidgetTab label="SCORE" isMobile={isMobile} />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full">
      <div className="relative flex min-h-[640px] w-full items-center justify-center overflow-hidden sm:min-h-[720px] lg:h-[800px]">

        <img
          src="../assets/hero.gif"
          alt="Tennis courts"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-200/30 via-black/35 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand/20 via-transparent to-black/40" />

        <div className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-white/90 sm:text-sm sm:tracking-[0.42em]">
            SSA HUNTER VALLEY
          </p>

          <h1 className="max-w-4xl text-2xl font-light tracking-wide text-white sm:text-4xl md:text-[44px] lg:leading-tight">
            GROW YOUR GAME WITH THE
          </h1>

          <h1 className="mt-1 text-3xl font-extrabold tracking-wide text-white sm:text-5xl md:text-[56px] lg:leading-tight">
            PROFESSIONALS
          </h1>

          <div className="mt-5 h-px w-full max-w-[240px] bg-white sm:max-w-80" />

          <div className="relative mt-5 flex w-full max-w-[90%] items-center justify-center sm:max-w-[520px]">
            <div className="absolute h-8 w-full bg-[linear-gradient(90deg,rgba(205,237,78,0)_3.45%,#D2F24F_50.62%,rgba(210,242,79,0)_91.38%)] shadow-[0px_4px_4px_0px_#00000040] opacity-70" />
            <p className="relative z-10 px-2 text-[10px] font-medium tracking-[0.2em] text-white uppercase sm:text-sm sm:tracking-[0.32em]">
              ADOPT • NURTURE • DELIVER
            </p>
          </div>
          <button className="pill-outline mt-8 transition-transform [@media(hover:hover)]:hover:scale-105 active:scale-95">
            Register Now
          </button>
        </div>

        <img
          src="../assets/downArrow.svg"
          alt="scroll down"
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 opacity-80 sm:block"
        />

        <div className="absolute bottom-6 right-4 hidden lg:flex xl:right-8">
          <HeroWidgets />
        </div>
      </div>
    </section>
  );
}
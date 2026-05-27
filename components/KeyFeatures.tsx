const FEATURES = [
  "First venue in the world",
  "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium",
  "First facility in the world to have capabilities to hold WTA & ATP events on any three court surface at one location",
  "First tennis academy in the world to have capabilities to stage WTA & ATP events too",
  "First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium; 5 Star Hunter Valley resort and airport all in 500 meters radius",
  "First one stop tennis academy in Asia Pacific",
];

function FeatureItem({ text, bold }: { text: string; bold?: boolean }) {
  return (
    <li className="flex gap-3">
      <img src="assets/arrowRight.svg" alt="" className="mt-1 h-4 w-4 shrink-0" />
      <span className={`text-sm sm:text-base leading-relaxed ${bold ? "text-[#000000] font-serif" : "text-[#000000]"}`}>
        {text}
      </span>
    </li>
  );
}

export default function KeyFeaturesSection() {
  return (
    <div className="relative bg-white">
      <img
        src="/assets/keyFeatures.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-[80%] w-full object-cover object-top pointer-events-none"
      />

      <div className="relative z-10">
        <div className="py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

            <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="heading-dot text-2xl sm:text-3xl md:text-4xl font-bold text-[#000000]">
                  Key Features
                </h2>
                <p className="mt-2 sm:mt-3 text-sm sm:text-base text-[#000000]">
                  Lorem Ipsum has been the industry&rsquo;s standard dummy text ever since the 1500s.
                </p>
              </div>
              <button className="pill-btn shrink-0">Register Now</button>
            </div>

            <div className="mt-8 sm:mt-12 grid gap-x-16 gap-y-5 sm:gap-y-7 md:grid-cols-2">
              <ul className="space-y-5 sm:space-y-7">
                {FEATURES.map((f, i) => (
                  <FeatureItem key={i} text={f} bold={i === 2} />
                ))}
              </ul>
              <ul className="space-y-5 sm:space-y-7">
                {FEATURES.map((f, i) => (
                  <FeatureItem key={i} text={f} bold={i === 1} />
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pb-12 sm:pb-16 md:pb-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

            <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="heading-dot text-2xl sm:text-3xl md:text-4xl font-bold text-[#000000]">
                  A Glimpse of Excellence
                </h2>
                <p className="mt-2 sm:mt-3 text-sm sm:text-base text-[#000000]">
                  Lorem Ipsum has been the industry&rsquo;s standard dummy text ever since the 1500s.
                </p>
              </div>
              <button className="pill-btn shrink-0">Register Now</button>
            </div>

            <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 md:grid-cols-[1fr_1.5fr]">
              <img
                src="/assets/glimpseImage1.svg"
                alt="Player on court"
                className="h-[220px] sm:h-[320px] md:h-[450px] w-full rounded-lg object-cover"
              />
              <img
                src="/assets/glimpseImage2.svg"
                alt="Aerial view of tennis courts"
                className="h-[220px] sm:h-[320px] md:h-[450px] w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
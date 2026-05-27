const PROGRAMS = [
  {
    title: "Academy",
    subtitle: "Live and train with us",
    img: "/assets/academy.svg",
  },
  {
    title: "Camps",
    subtitle: "Train like a pro with us",
    img: "/assets/camps.svg",
    hideOverlay: true,
  },
  {
    title: "Performance",
    subtitle: "Elevate your game with us",
    img: "/assets/performance.svg",
  },
];

export default function Programs() {
  return (
    <section className="bg-white pb-12 sm:pb-16 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

        <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 md:flex-row md:items-center">
          <div className="max-w-lg">
            <h2 className="heading-dot text-2xl sm:text-3xl md:text-4xl font-bold text-[#000000]">
              Programs
            </h2>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed text-[#000000]">
              Lorem Ipsum has been the industry&rsquo;s standard dummy text ever since the 1500s,
              when an unknown printer took a galley of type and scrambled it to make a type
              specimen book.
            </p>
          </div>
          <button className="pill-btn shrink-0">Register Now</button>
        </div>

        <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {PROGRAMS.map((p) => (
            <div
              key={p.title}
              className="group relative h-[280px] sm:h-[360px] md:h-[462px] overflow-hidden rounded-lg"
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${p.img}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              {!p.hideOverlay && (
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-center text-white">
                  <h3 className="text-lg sm:text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-[11px] sm:text-xs text-white/80">{p.subtitle}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
const PROS = [
  {
    name: "Craig Tiley",
    role: "CEO Tennis Australia & Australian Open",
    img: "/assets/craigTiley.svg",
  },
  {
    name: "Stephen Farrow",
    role: "Director - Tournament, Players & International Relations",
    img: "/assets/stephenFarrow.svg",
  },
  {
    name: "Cameron Pearson",
    role: "Head Major Events - Tennis Australia",
    img: "/assets/cameronPearson.svg",
  },
];

export default function Professionals() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">

          <div className="max-w-xl">
            <h2 className="relative inline-block pr-4 text-2xl font-bold text-black sm:text-3xl md:text-4xl">
              Meet our professionals

              <span className="absolute -right-2 top-1 h-2.5 w-2.5 rounded-full bg-[#A6C437]" />
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#555555] sm:text-base">
              Lorem Ipsum has been the industry&rsquo;s standard dummy text
              since the 1500s.
            </p>
          </div>

          <button className="rounded-full bg-[#A6C437] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:scale-105">
            View All
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 sm:gap-7 md:mt-12 lg:grid-cols-3 lg:gap-8">

          {PROS.map((p) => (
            <div key={p.name} className="group">

              <div className="overflow-hidden rounded-2xl">
                <img
                  src={p.img}
                  alt={p.name}
                  className="aspect-[4/4] w-full rounded-lg object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-bold text-black sm:text-2xl">
                  {p.name}
                </h3>

                <p className="mt-1 text-sm italic leading-6 text-[#666666] sm:text-base">
                  {p.role}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
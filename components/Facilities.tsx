import React from 'react';
import Image from 'next/image';

interface FacilityItem {
  id: string;
  title: string;
  badges: string[];
  description: string;
  imageUrl: string;
}

const topRowData: FacilityItem[] = [
  {
    id: 'tennis',
    title: 'Tennis',
    badges: ['9 Clay Courts', '4 Hard Courts'],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    imageUrl: '/assets/tennis.avif',
  },
  {
    id: 'accommodation',
    title: 'Accommodation',
    badges: ['5 Star Hotel'],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    imageUrl: '/assets/accomodation.avif',
  },
];

const bottomRowData: FacilityItem[] = [
  {
    id: 'fitness',
    title: 'Fitness',
    badges: ['Gym', 'Fitness Room'],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    imageUrl: '/assets/fitness.avif',
  },
  {
    id: 'recovery',
    title: 'Recovery',
    badges: ['Spa', 'Pool', 'Massage'],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    imageUrl: '/assets/recovery.avif',
  },
];

const PlayButton = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/20 group cursor-pointer z-10">
    <div className="w-11 h-11 rounded-full bg-white/90 shadow-lg flex items-center justify-center transition-transform group-hover:scale-110">
      <svg className="w-4 h-4 text-slate-800 fill-current translate-x-0.5" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z" />
      </svg>
    </div>
  </div>
);

export default function FacilitiesSection() {
  return (
    <section className="w-full bg-white font-sans">

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-4 sm:pb-6">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            Facilities
          </h2>
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#99B81B] flex-shrink-0" />
        </div>
        <p className="text-gray-400 max-w-xs text-sm leading-relaxed">
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>
      </div>

      <div className="lg:hidden">

        {topRowData.map((item) => (
          <div key={item.id} className="px-4 sm:px-6 mb-6">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full h-56 sm:h-72">
                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" priority />
                <PlayButton />
              </div>
              <div
                className="px-5 py-5"
                style={{ background: 'linear-gradient(103deg, #002F50 11%, #99B81B 111%)' }}
              >
                <h3 className="text-xl sm:text-2xl font-medium text-white mb-3 tracking-tight">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {item.badges.map((badge, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs font-light rounded-full bg-white text-black">
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="text-white text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          </div>
        ))}

        {bottomRowData.map((item) => (
          <div key={item.id} className="px-4 sm:px-6 mb-6">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
              <div className="relative w-full h-56 sm:h-72">
                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                <PlayButton />
              </div>
              <div className="px-5 py-5 bg-white">
                <h3 className="text-xl sm:text-2xl font-medium text-gray-900 mb-3 tracking-tight">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {item.badges.map((badge, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs font-light rounded-full bg-[#99B81B] text-white">
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="text-gray-900 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden lg:block">

        <div className="max-w-[1200px] mx-auto px-6 relative z-30">
          <div className="grid grid-cols-2 gap-7 w-[65%]">
            {topRowData.map((item) => (
              <div key={item.id} className="relative w-full h-80 rounded-2xl overflow-hidden shadow-2xl">
                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" priority />
                <PlayButton />
              </div>
            ))}
          </div>
        </div>

        <div
          className="w-full relative z-10 -mt-40"
          style={{ background: 'linear-gradient(103deg, #002F50 11%, #99B81B 111%)' }}
        >
          <img
            src="/assets/trophy.svg"
            alt="trophy watermark"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[250px] h-[500px] pointer-events-none"
          />

          <div className="max-w-[1200px] mx-auto px-6 pt-40 pb-40">
            <div className="flex justify-start py-8">
              <div className="grid grid-cols-2 gap-7 w-[65%]">
                {topRowData.map((item) => (
                  <div key={item.id} className="text-white">
                    <h3 className="text-[28px] font-medium mb-3 tracking-tight">{item.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {item.badges.map((badge, idx) => (
                        <span key={idx} className="px-3 py-1 text-xs font-light rounded-full bg-white text-black">
                          {badge}
                        </span>
                      ))}
                    </div>
                    <p className="text-white text-base leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-20 max-w-[1200px] mx-auto px-6 -mt-40">
          <div className="flex justify-end">
            <div className="grid grid-cols-2 gap-7 w-[65%]">
              {bottomRowData.map((item) => (
                <div key={item.id} className="relative w-full h-80 rounded-2xl overflow-hidden shadow-2xl bg-white">
                  <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                  <PlayButton />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white relative z-10">
          <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-20">
            <div className="flex justify-end">
              <div className="grid grid-cols-2 gap-7 w-[65%]">
                {bottomRowData.map((item) => (
                  <div key={item.id} className="text-gray-900">
                    <h3 className="text-[28px] font-medium mb-3 tracking-tight">{item.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {item.badges.map((badge, idx) => (
                        <span key={idx} className="px-3 py-1 text-xs font-light rounded-full bg-[#99B81B] text-white">
                          {badge}
                        </span>
                      ))}
                    </div>
                    <p className="text-black text-base leading-relaxed max-w-xs">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
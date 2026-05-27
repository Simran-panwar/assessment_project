const WORDS = ["ADOPT", "NURTURE", "DELIVER"];

export default function Marquee() {
  return (
    <section className="overflow-hidden bg-white py-8 sm:py-10 md:py-12">
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 8s linear infinite;
        }
      `}</style>

      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {WORDS.map((w, i) => (
              <span key={`${dup}-${i}`} className="flex items-center">
                <span
                  className={`px-4 sm:px-6 md:px-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight ${
                    i % 2 === 0
                      ? "text-brand"
                      : "text-transparent [-webkit-text-stroke:1px_#99B81B] sm:[-webkit-text-stroke:2px_#99B81B]"
                  }`}
                >
                  {w}
                </span>
                <span className="text-lg sm:text-xl md:text-2xl text-brand">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
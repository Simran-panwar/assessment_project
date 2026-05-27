export default function Quote() {
  return (
    <section className="relative overflow-hidden">
      <img
        src="/assets/wavyLines.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 sm:px-10 md:px-16 py-10 sm:py-12 flex flex-col items-center text-center">
        <blockquote className="max-w-3xl text-[18px] sm:text-[22px] md:text-[26px] lg:text-[30px] font-semibold leading-[1.6] text-white">
          &ldquo; We have created an environment ideal for building craft. Our
          goal is to be recognized as the best tennis performance centre in the
          world. &rdquo;
        </blockquote>

        <hr className="my-6 sm:my-8 border-0 h-px w-full max-w-3xl bg-white" />
        <div className="w-full max-w-2xl text-left">
          <p className="text-[13px] sm:text-[15px] font-medium text-white">John Doe</p>
          <p className="mt-0.5 text-[11px] sm:text-[13px] text-white">Chairman</p>
        </div>
      </div>
    </section>
  );
}
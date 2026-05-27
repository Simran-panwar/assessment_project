import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Phone,
  Mail,
} from "lucide-react";

const NAV_COLUMNS = [
  ["About Us", "Programs"],
  ["Coaches", "Amenities"],
  ["News", "Blogs"],
  ["Matches"],
  ["Events"],
  ["FAQs"],
];

export default function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-white font-sans antialiased">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-10">
          <div className="flex w-full justify-center lg:w-[24%] lg:justify-start">
            <img
              src="/assets/ssaLogo.svg"
              alt="SSA Logo"
              className="h-auto w-[130px] sm:w-[160px] md:w-[180px] lg:w-[200px]"
            />
          </div>

          <div className="flex w-full flex-col lg:w-[76%]">
            <div className="grid grid-cols-2 gap-y-8 text-center sm:grid-cols-3 sm:text-left md:grid-cols-4 lg:grid-cols-6">
              {NAV_COLUMNS.map((column, colIdx) => (
                <div
                  key={colIdx}
                  className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left"
                >
                  {column.map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="text-sm font-medium text-gray-800 transition-all duration-300 hover:text-[#8CB727]"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              ))}
            </div>

            <div className="my-8 h-px w-full bg-gray-200" />

            <div className="grid gap-10 md:grid-cols-2">
              <div className="flex flex-col gap-4 text-center md:text-left">
                <h3 className="text-lg font-semibold text-[#8CB727]">
                  Signature Slam Academy
                </h3>

                <p className="text-sm leading-relaxed text-gray-700">
                  30 Wills Hill Road, Lovedale, NSW
                </p>

                <div className="flex flex-col gap-3">
                  <a
                    href="tel:+915642589752"
                    className="flex items-center justify-center gap-3 text-sm text-gray-700 transition hover:text-[#8CB727] md:justify-start"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#8CB727]" />
                    <span>+91 5642589752</span>
                  </a>

                  <a
                    href="mailto:info@ssagroup.com"
                    className="flex items-center justify-center gap-3 text-sm text-gray-700 transition hover:text-[#8CB727] md:justify-start"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#8CB727]" />
                    <span className="break-all">
                      info@ssagroup.com
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col items-center md:items-start">
                <h3 className="text-lg font-semibold text-[#8CB727]">
                  Connect with us
                </h3>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                  {[
                    Facebook,
                    Twitter,
                    Instagram,
                    Youtube,
                  ].map((Icon, index) => (
                    <a
                      key={index}
                      href="#"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition-all duration-300 hover:border-[#8CB727] hover:bg-[#8CB727] hover:text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-teal-900 to-[#8CB727]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-4 py-4 text-center text-xs text-white sm:px-6 md:flex-row md:text-left lg:px-10">
          <a
            href="#"
            className="transition hover:text-white/70 hover:underline"
          >
            Terms And Condition
          </a>

          <p className="leading-relaxed">
            © 2023 All Rights Reserved
            <span className="block sm:inline">
              {" "}
              www.signatureslamacademy.com
            </span>
          </p>

          <a
            href="#"
            className="transition hover:text-white/70 hover:underline"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
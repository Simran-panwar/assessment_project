"use client";

import { useEffect, useState } from "react";

function Logo({ dark = false }: { dark?: boolean }) {
  const c = dark ? "#FFFFFF" : "#1A1A1A";
  return (
    <div className="flex items-center gap-2">
      <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
        <path d="M14 8h20v6a10 10 0 0 1-20 0V8Z" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M14 11H9a4 4 0 0 0 5 6M34 11h5a4 4 0 0 1-5 6" stroke={c} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M24 24v8M18 40h12M20 40v-4h8v4" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight" style={{ color: c }}>
        SSA
      </span>
    </div>
  );
}

interface NavbarProps {
  sidebarContent?: React.ReactNode;
}

export default function Navbar({ sidebarContent }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || isOpen ? "bg-white/95 shadow-sm backdrop-blur" : "bg-white"
          }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo dark={false} />

          <div className="hidden md:flex items-center gap-6">
            <button className="rounded-full border border-brand/70 px-7 py-2 text-sm font-medium text-ink transition hover:bg-brand hover:text-white">
              Register Now
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-md p-2 text-neutral-800 hover:bg-neutral-100 md:hidden focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex h-screen w-screen flex-col bg-white px-6 pt-[90px] pb-8 transition-all duration-300 ease-in-out md:hidden ${isOpen
            ? "translate-y-0 opacity-100 visibility-visible"
            : "-translate-y-full opacity-0 visibility-hidden pointer-events-none"
          }`}
      >
        <div className="flex flex-col gap-8 overflow-y-auto h-full w-full items-center py-4">

          <button
            onClick={() => setIsOpen(false)}
            className="w-full max-w-sm shrink-0 rounded-full border border-brand/70 px-7 py-3 text-center text-base font-semibold text-neutral-900 transition hover:bg-brand hover:text-white active:scale-95"
          >
            Register Now
          </button>

          {sidebarContent && (
            <div className="w-full max-w-sm border-t border-neutral-200 pt-6 mt-2">
              {sidebarContent}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
"use client";

import { useState } from "react";

const VARIANT_LINKS = [
  { label: "Platinum 5.8", href: "#variants" },
  { label: "Platinum 7.8", href: "#variants" },
  { label: "Platinum 9.8", href: "#variants" },
];

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Videos", href: "#videos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto w-full max-w-7xl transition-all duration-500 ease-in-out mt-4 md:mt-6 rounded-2xl border shadow-lg backdrop-blur-xl px-6 pointer-events-auto bg-white/95 border-slate-100/80 py-1.5 md:py-2">
        <div className="flex items-center justify-between">
          <a className="flex items-center shrink-0" href="#hero">
            <img
              src="/assets/images/new-logo.png"
              alt="Jal Amrrut Logo"
              className="h-12 w-auto md:h-14 object-contain transition-transform duration-300 hover:scale-105"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <a
              className="relative text-slate-700 hover:text-sky-500 font-semibold text-sm tracking-wide py-1 transition-colors duration-300 group/nav"
              href="#hero"
            >
              <span>Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-blue-500 group-hover/nav:w-full transition-all duration-300 ease-out" />
            </a>

            <a
              className="relative text-slate-700 hover:text-sky-500 font-semibold text-sm tracking-wide py-1 transition-colors duration-300 group/nav"
              href="#about"
            >
              <span>About</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-blue-500 group-hover/nav:w-full transition-all duration-300 ease-out" />
            </a>

            <div className="relative group py-2">
              <button
                type="button"
                className="relative flex items-center gap-1 text-slate-700 hover:text-sky-500 font-semibold text-sm tracking-wide py-1 transition-colors duration-300 focus:outline-none group/btn"
              >
                <span>Variants</span>
                <svg
                  className="w-4 h-4 text-slate-400 group-hover:text-sky-500 group-hover:rotate-180 transition-all duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-blue-500 group-hover/btn:w-full transition-all duration-300 ease-out" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-48 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-sky-100/40 py-2.5 overflow-hidden transition-all duration-300 transform opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto">
                {VARIANT_LINKS.map((item) => (
                  <a
                    key={item.label}
                    className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-sky-50/60 hover:text-sky-500 font-medium transition-colors duration-200"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {NAV_LINKS.slice(2).map((item) => (
              <a
                key={item.label}
                className="relative text-slate-700 hover:text-sky-500 font-semibold text-sm tracking-wide py-1 transition-colors duration-300 group/nav"
                href={item.href}
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-blue-500 group-hover/nav:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              className="relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-full shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden group shrink-0"
              href="tel:+919637235195"
            >
              <span className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 fill-current animate-bounce group-hover:rotate-12 transition-transform"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.27 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.27 1.11z" />
                </svg>
                Call Now
              </span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="text-slate-700 hover:text-sky-500 p-2 focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6 fill-none stroke-current" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 border-t border-slate-100 flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#variants"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-colors"
            >
              Variants (5.8 / 7.8 / 9.8)
            </a>
            <a
              href="tel:+919637235195"
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-full shadow-md"
            >
              Call Now (+91 9637235195)
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

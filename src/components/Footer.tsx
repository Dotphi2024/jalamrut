export default function Footer() {
  return (
    <footer className="relative bg-[#020b1e] text-slate-300 font-sans overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-blue-950/40 backdrop-blur-md border border-blue-800/30 p-6 md:p-10 rounded-3xl shadow-2xl">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Contact Us to help You choose your
            </h2>
            <p className="text-xl md:text-2xl font-bold text-sky-400 mt-1">
              Perfect Water Purifier
            </p>
          </div>
          <a
            href="tel:+919637235195"
            className="flex items-center gap-3 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-sky-400 to-blue-600 rounded-full shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 hover:scale-105 active:scale-95 transition-all duration-300 group"
          >
            <svg
              className="w-5 h-5 fill-current animate-bounce group-hover:rotate-12 transition-transform"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.27 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.27 1.11z" />
            </svg>
            <span className="tracking-wide font-extrabold">
              +91 9637235195
            </span>
          </a>
        </div>
      </div>

      <div className="w-full overflow-hidden leading-[0] transform rotate-180 -mt-1 select-none pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] text-[#03132e] fill-current"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z"
            opacity=".25"
          />
          <path
            d="M0,0V15.81C13,36.92,276.49,97,485,97c227.15,0,459-70.06,715-77V0Z"
            opacity=".5"
          />
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c180-32,312-53,492-34.82,99.77,10.07,179.74,27.18,232.17,34.34V0Z" />
        </svg>
      </div>

      <div className="bg-[#03132e] pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center font-bold tracking-tight text-lg">
                  <img
                    src="/assets/images/footer-logo.png"
                    alt="Jal Amrrut"
                    className="h-24 w-auto object-contain rounded-2xl"
                  />
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                Jal Amrrut makes advanced, mineral-rich water technology
                affordable for every family—offering premium ionized water
                quality at a price everyone can access. Transform Your Water,
                Elevate your life.
              </p>
              <div className="flex items-center gap-3 mt-2">
                <a
                  href="https://www.facebook.com/people/HWSH-Opportunities-Pvt-Ltd/61585640097207/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-800 hover:bg-sky-500 hover:text-white hover:-translate-y-1 transition-all duration-300 text-slate-400 shadow-md"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/hwsh.opportunities/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-800 hover:bg-sky-500 hover:text-white hover:-translate-y-1 transition-all duration-300 text-slate-400 shadow-md"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-5">
              <h3 className="text-white font-bold text-base tracking-wide border-b border-blue-800/40 pb-2">
                Quick links
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm">
                {[
                  { label: "Home", href: "#hero" },
                  { label: "About Us", href: "#about" },
                  { label: "Products", href: "#variants" },
                  { label: "Videos", href: "#videos" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Contact Us", href: "#contact" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      className="text-slate-400 hover:text-sky-400 font-medium hover:pl-1 transition-all duration-200 block"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-5">
              <h3 className="text-white font-bold text-base tracking-wide border-b border-blue-800/40 pb-2">
                Our Variants
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm">
                {["Platinum 5.8", "Platinum 7.8", "Platinum 9.8"].map(
                  (variant) => (
                    <li key={variant}>
                      <a
                        className="text-slate-400 hover:text-sky-400 font-medium hover:pl-1 transition-all duration-200 block capitalize"
                        href="#variants"
                      >
                        {variant}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-5">
              <h3 className="text-white font-bold text-base tracking-wide border-b border-blue-800/40 pb-2">
                Office
              </h3>
              <ul className="flex flex-col gap-4 text-sm text-slate-400">
                <li className="flex gap-3 items-start">
                  <div className="mt-1 p-1.5 rounded-lg bg-slate-800 text-sky-400">
                    <svg
                      className="w-4 h-4 fill-none stroke-current"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <a
                      href="tel:+919225328848"
                      className="hover:text-sky-400 transition-colors"
                    >
                      Call Us: +91 922 5328 848
                    </a>
                    <a
                      href="tel:+919637235195"
                      className="hover:text-sky-400 transition-colors"
                    >
                      +91 963 7235 195
                    </a>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="mt-1 p-1.5 rounded-lg bg-slate-800 text-sky-400">
                    <svg
                      className="w-4 h-4 fill-none stroke-current"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <a
                    href="tel:02534069984"
                    className="hover:text-sky-400 transition-colors"
                  >
                    Landline : 0253 4069984
                  </a>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="mt-1 p-1.5 rounded-lg bg-slate-800 text-sky-400">
                    <svg
                      className="w-4 h-4 fill-none stroke-current"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <a
                      href="mailto:enquiry@jalamrrut.com"
                      className="hover:text-sky-400 transition-colors break-all"
                    >
                      enquiry@jalamrrut.com
                    </a>
                    <a
                      href="mailto:rajeev@zodiaclearning.com"
                      className="hover:text-sky-400 transition-colors break-all"
                    >
                      rajeev@zodiaclearning.com
                    </a>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="mt-1 p-1.5 rounded-lg bg-slate-800 text-sky-400">
                    <svg
                      className="w-4 h-4 fill-none stroke-current"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <span className="leading-relaxed">
                    6, Vidyavihar Society, Near Bankar Chouk, Kathe Lane, Off
                    Pune Road, Nashik 422 011
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800/60 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
            <div className="text-center md:text-left leading-relaxed">
              <span>Jal Amrrut © 2026 All Right Reserved.</span>
              <span className="block md:inline md:ml-1 text-sky-500/80">
                Crafted by ❤️{" "}
                <a
                  href="https://www.dotphi.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-100 transition-colors"
                >
                  DOTPHI
                </a>
              </span>
            </div>
            <div className="order-first md:order-none">
              <a
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-full shadow-md hover:scale-105 active:scale-95 transition-all duration-300"
                href="tel:+919637235195"
              >
                Call Now
              </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <a
                className="hover:text-slate-300 transition-colors"
                href="#contact"
              >
                Terms of Service
              </a>
              <span className="text-slate-800 font-extralight">|</span>
              <a
                className="hover:text-slate-300 transition-colors"
                href="#contact"
              >
                Privacy Policy
              </a>
              <span className="text-slate-800 font-extralight">|</span>
              <a
                className="hover:text-slate-300 transition-colors"
                href="#contact"
              >
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function EcosystemSection() {
  return (
    <div id="ecosystem" className="mt-20 pt-16 border-t border-slate-100/80">
      <div className="text-center mb-12 max-w-xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-black tracking-widest text-sky-600 bg-sky-50 rounded-full uppercase border border-sky-100/50">
          Our Ecosystem
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 leading-tight">
          Production &amp; Scientific Collaborations
        </h3>
        <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-50/30 border border-slate-100 rounded-[2.5rem] overflow-hidden group hover:shadow-xl transition-all duration-500 flex flex-col h-full">
          <div className="w-full relative h-48 bg-white flex items-center justify-center p-6 border-b border-slate-100 overflow-hidden shrink-0">
            <img
              src="/assets/images/hwsh.png"
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-700"
              alt="HWSH Opportunities Pvt. Ltd. Logo"
            />
            <span className="absolute top-4 left-4 text-[9px] font-black text-sky-600 uppercase tracking-widest bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100/50">
              Manufacturing
            </span>
          </div>
          <div className="p-8 flex flex-col justify-between flex-grow gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-sky-500/10 shrink-0">
                  <svg
                    className="w-5 h-5 fill-none stroke-current"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-extrabold text-[10px] uppercase tracking-wider text-slate-400 block leading-none">
                    Manufactured &amp; Marketed by
                  </span>
                  <span className="font-black text-slate-900 text-base leading-tight block mt-0.5">
                    HWSH Opportunities Pvt. Ltd.
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-light mt-3">
                State-of-the-art production assembly and rigorous quality
                standard certifications, delivering pristine drinking water
                solutions directly from the heart of Nashik&apos;s industrial
                zone.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
              <svg
                className="w-4 h-4 text-slate-400 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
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
              <span className="text-[11px] text-slate-500 font-medium">
                M95, MIDC Ambad, Nashik 422 010
              </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50/30 border border-slate-100 rounded-[2.5rem] overflow-hidden group hover:shadow-xl transition-all duration-500 flex flex-col h-full">
          <div className="w-full relative h-48 bg-white flex items-center justify-center p-6 border-b border-slate-100 overflow-hidden shrink-0">
            <img
              src="/assets/images/prandyas-const.png"
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-700"
              alt="Pradnya Consultant Logo"
            />
            <span className="absolute top-4 left-4 text-[9px] font-black text-sky-600 uppercase tracking-widest bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100/50">
              Scientific R&amp;D
            </span>
          </div>
          <div className="p-8 flex flex-col justify-between flex-grow gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-sky-500/10 shrink-0">
                  <svg
                    className="w-5 h-5 fill-none stroke-current"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-extrabold text-[10px] uppercase tracking-wider text-slate-400 block leading-none">
                    In Technical Collaboration with
                  </span>
                  <span className="font-black text-slate-900 text-base leading-tight block mt-0.5">
                    Pradnya Consultant
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-light mt-3">
                Pioneering water science consultation, optimization of
                ionization standards, and advanced mineral balance protocols
                ensuring peak therapeutic health benefits.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
              <svg
                className="w-4 h-4 text-slate-400 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              <span className="text-[11px] text-slate-500 font-medium">
                Expert Scientific Water Consultation
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

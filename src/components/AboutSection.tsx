export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-[2.5rem] p-2 bg-gradient-to-tr from-sky-100 to-blue-200 shadow-2xl overflow-hidden group">
              <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-white">
                <img
                  src="/assets/images/founder.png"
                  alt="Mr. Rajeev Sarode - Jal Amrrut Founder"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur text-[10px] font-black text-slate-800 tracking-wider rounded-full shadow-sm border border-slate-100/50">
                  <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                  Founder &amp; Director
                </span>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-2 sm:right-6 md:right-8 bg-white border border-slate-100 p-6 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 max-w-[200px] text-center z-20 group">
              <div className="relative flex items-center justify-center w-14 h-14 bg-sky-50 rounded-full shadow-inner mx-auto mb-3 group-hover:scale-105 transition-transform duration-300">
                <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-sky-500 to-blue-600">
                  8+
                </span>
                <span className="absolute -inset-1 rounded-full border border-sky-400/20 animate-ping opacity-75" />
              </div>
              <h4 className="text-sm font-black text-slate-800 tracking-wide uppercase">
                Years of Exps
              </h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal font-light">
                In research, innovation, and restructuring alkaline water
                systems.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            <div className="flex flex-col gap-3">
              <span className="text-sky-500 font-extrabold text-sm tracking-widest uppercase mx-auto lg:mx-0">
                Our Foundation Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Making Premium Ionized Water Accessible
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mt-2 mx-auto lg:mx-0 rounded-full" />
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light">
              &lsquo;Jal Amrrut&rsquo; is a unique and innovative brand
              introduced by <strong>Mr. Rajeev Sarode</strong>, designed to make
              Anti-oxidant Rich, Restructured Ionised Alkaline Drinking Water
              accessible to all. While premium ionizers in the market cost
              lakhs, Jal Amrrut brings high-quality, health-boosting water at an
              affordable price, making it possible for middle-class and
              lower-middle-class families to benefit from the same advanced
              technology.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light">
              The water produced by Jal Amrrut is alkalized to{" "}
              <strong>7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5 and 11.0 pH</strong>,
              and restructured into tiny molecules that penetrate deep into
              cells, carrying essential minerals and supporting overall health.
              It also produces acidic water, mainly of{" "}
              <strong>4.0, 5.0 and 6.0 pH</strong> to enhance skin health and
              several other purposes. This product is the result of thorough
              research, development, and innovation, offering multiple benefits
              at quite a reasonable, most competitive and truly accessible
              price.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 justify-center lg:justify-start w-full sm:w-auto">
              <a
                className="w-full sm:w-auto text-center px-8 py-3.5 font-bold text-sm text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-full shadow-md shadow-sky-500/10 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
                href="#variants"
              >
                Read More
              </a>
              <a
                className="w-full sm:w-auto text-center px-8 py-3.5 font-bold text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-full shadow-sm hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all duration-300"
                href="tel:+919637235195"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

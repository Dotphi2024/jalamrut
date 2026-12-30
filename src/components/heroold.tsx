// "use client";

// import { useEffect, useState } from "react";

// const SLIDES = [
//   {
//     badge: "Restructured Alkaline Ionizer",
//     titlePrefix: "Your Home's",
//     titleHighlight: "Health Guardian",
//     description:
//       "Jal Amrrut is a state-of-the-art Restructured Alkaline Water Ioniser designed to turn regular tap water into antioxidant-rich alkaline water, neutralizing systemic acidity.",
//     image: "/assets/images/dark_water_bg.png",
//     alt: "Restructured Alkaline Ionizer",
//   },
//   {
//     badge: "Active Molecular Hydrogen",
//     titlePrefix: "Pure Antioxidant",
//     titleHighlight: "Cellular Hydration",
//     description:
//       "Micro-clustered water rich in dissolved hydrogen penetrates cells faster, delivering essential alkaline minerals like calcium, magnesium, and potassium every day.",
//     image: "/assets/images/banner-2.webp",
//     alt: "Active Molecular Hydrogen",
//   },
//   {
//     badge: "Proudly Crafted In India",
//     titlePrefix: "Premium Wellness",
//     titleHighlight: "Made Accessible",
//     description:
//       "Engineered with medical-grade platinum-coated titanium plates to bring hospital-grade ionized alkaline and acidic water to every family at an affordable price.",
//     image: "/assets/images/alkaline_cleaning_bg.png",
//     alt: "Proudly Crafted In India",
//   },
// ];

// export default function HeroSection() {
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     if (isPaused) return;
//     const interval = setInterval(() => {
//       setProgress((prev) => {
//         if (prev >= 100) {
//           setActiveSlide((s) => (s + 1) % SLIDES.length);
//           return 0;
//         }
//         return prev + 2;
//       });
//     }, 100);

//     return () => clearInterval(interval);
//   }, [isPaused]);

//   const goToSlide = (index: number) => {
//     setActiveSlide(index);
//     setProgress(0);
//   };

//   const prevSlide = () => {
//     goToSlide((activeSlide - 1 + SLIDES.length) % SLIDES.length);
//   };

//   const nextSlide = () => {
//     goToSlide((activeSlide + 1) % SLIDES.length);
//   };

//   const current = SLIDES[activeSlide];

//   return (
//     <section
//       id="hero"
//       className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 text-white"
//     >
//       <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
//         {SLIDES.map((slide, idx) => (
//           <div
//             key={slide.badge}
//             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
//               idx === activeSlide
//                 ? "opacity-100 z-10"
//                 : "opacity-0 z-0 pointer-events-none"
//             }`}
//           >
//             <img
//               src={slide.image}
//               alt={slide.alt}
//               className={`absolute inset-0 w-full h-full object-cover filter brightness-[0.3] select-none pointer-events-none ${
//                 idx === activeSlide ? "animate-ken-burns" : ""
//               }`}
//             />
//             <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-900/50 to-slate-950/60 z-10" />
//             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.15),transparent_55%)] z-10" />
//           </div>
//         ))}
//       </div>

//       <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[60vh]">
//           <div
//             key={activeSlide}
//             className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-6"
//           >
//             <div
//               className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 backdrop-blur-md animate-fade-up-blur opacity-0"
//               style={{ animationDelay: "100ms" }}
//             >
//               <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
//               <span className="text-sm font-black tracking-widest text-sky-300 uppercase">
//                 {current.badge}
//               </span>
//             </div>

//             <div
//               className="flex flex-col gap-4 animate-fade-up-blur opacity-0"
//               style={{ animationDelay: "250ms" }}
//             >
//               <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-sky-100 drop-shadow-sm">
//                 {current.titlePrefix} <br />
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-400">
//                   {current.titleHighlight}
//                 </span>
//               </h1>
//               <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full mx-auto lg:mx-0" />
//             </div>

//             <p
//               className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl animate-fade-up-blur opacity-0"
//               style={{ animationDelay: "400ms" }}
//             >
//               {current.description}
//             </p>

//             <div
//               className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto animate-fade-up-blur opacity-0"
//               style={{ animationDelay: "550ms" }}
//             >
//               <a
//                 className="w-full sm:w-auto text-center px-8 py-4 font-black tracking-wide text-sm text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-full shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
//                 href="#about"
//               >
//                 Learn More
//               </a>
//               <a
//                 className="w-full sm:w-auto text-center px-8 py-4 font-black tracking-wide text-sm text-slate-200 bg-white/5 border border-white/10 backdrop-blur-md rounded-full hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
//                 href="#contact"
//               >
//                 Contact Us
//               </a>
//             </div>
//           </div>

//           <div
//             className="lg:col-span-5 flex justify-center w-full animate-fade-up-blur opacity-0"
//             style={{ animationDelay: "700ms" }}
//           >
//             <div className="relative w-full max-w-md aspect-square flex items-center justify-center select-none group">
//               <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 to-blue-600/10 rounded-full blur-3xl scale-95 group-hover:scale-105 transition-transform duration-700 pointer-events-none" />
//               <div className="absolute -bottom-6 w-3/4 h-6 bg-black/40 rounded-full blur-md opacity-75" />
//               <img
//                 src="/assets/images/new-product-images/New-Product-1.png"
//                 alt="Restructured Alkaline Ionizer Product Image"
//                 className="w-auto h-[360px] md:h-[430px] object-contain drop-shadow-[0_20px_50px_rgba(14,165,233,0.25)] transition-transform duration-700 hover:scale-105 animate-float"
//               />
//               <div className="absolute bottom-4 -right-2 md:right-4 bg-slate-900/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 group-hover:border-sky-500/40 transition-colors">
//                 <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
//                 <span className="text-[10px] font-black text-slate-200 tracking-wider uppercase">
//                   Jal Amrrut® Ionizer
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 pointer-events-none hidden md:flex justify-between px-6 lg:px-4">
//         <button
//           type="button"
//           onClick={prevSlide}
//           className="w-10 h-10 rounded-full border border-white/10 bg-black/25 backdrop-blur-md text-white hover:bg-sky-500 hover:border-sky-500 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto cursor-pointer group"
//           aria-label="Previous Slide"
//         >
//           <svg
//             className="w-5 h-5 fill-none stroke-current transform group-hover:-translate-x-0.5 transition-transform"
//             viewBox="0 0 24 24"
//             strokeWidth={2.5}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M15 19l-7-7 7-7"
//             />
//           </svg>
//         </button>
//         <button
//           type="button"
//           onClick={nextSlide}
//           className="w-10 h-10 rounded-full border border-white/10 bg-black/25 backdrop-blur-md text-white hover:bg-sky-500 hover:border-sky-500 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto cursor-pointer group"
//           aria-label="Next Slide"
//         >
//           <svg
//             className="w-5 h-5 fill-none stroke-current transform group-hover:translate-x-0.5 transition-transform"
//             viewBox="0 0 24 24"
//             strokeWidth={2.5}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M9 5l7 7-7 7"
//             />
//           </svg>
//         </button>
//       </div>

//       <div className="absolute bottom-10 inset-x-0 z-30 flex justify-center items-center gap-4">
//         <button
//           type="button"
//           onClick={() => setIsPaused((p) => !p)}
//           className="w-8 h-8 rounded-full border border-white/10 bg-black/20 backdrop-blur-md text-slate-400 hover:text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus:outline-none cursor-pointer"
//           aria-label={isPaused ? "Resume autoplay" : "Pause autoplay"}
//         >
//           {isPaused ? (
//             <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
//               <path d="M8 5v14l11-7z" />
//             </svg>
//           ) : (
//             <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
//               <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
//             </svg>
//           )}
//         </button>

//         <div className="flex gap-2.5">
//           {SLIDES.map((slide, idx) => (
//             <button
//               key={slide.badge}
//               type="button"
//               onClick={() => goToSlide(idx)}
//               className="relative h-2 rounded-full bg-white/20 overflow-hidden cursor-pointer transition-all duration-500 ease-out"
//               style={{ width: idx === activeSlide ? "3.5rem" : "0.5rem" }}
//               aria-label={`Go to slide ${idx + 1}`}
//             >
//               {idx === activeSlide && (
//                 <div
//                   className="absolute inset-y-0 left-0 bg-gradient-to-r from-sky-400 to-blue-500 transition-all ease-linear"
//                   style={{ width: `${progress}%`, transitionDuration: "100ms" }}
//                 />
//               )}
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

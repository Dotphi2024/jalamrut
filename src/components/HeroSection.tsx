"use client";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full h-[100dvh] overflow-hidden bg-slate-950"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover object-top block"
        src="/assets/videos/banner-Videos-1.mp4"
        poster="/assets/images/dark_water_bg.png"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
    </section>
  );
}

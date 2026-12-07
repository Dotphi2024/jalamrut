"use client";

import { useState } from "react";

interface VideoItem {
  category: string;
  title: string;
  duration: string;
  thumbnail: string;
}

const VIDEOS: VideoItem[] = [
  {
    category: "Setup",
    title: "Jal Amrrut Setup & Installation",
    duration: "8:02",
    thumbnail: "/assets/images/vedio-banner-1.png",
  },
  {
    category: "Testing",
    title: "pH & ORP Level Demonstration",
    duration: "12:20",
    thumbnail: "/assets/images/footer-logo.png",
  },
  {
    category: "Technology",
    title: "Alkaline Ionization Technology",
    duration: "8:02",
    thumbnail: "/assets/images/three-vedio-banner.png",
  },
  {
    category: "Operation",
    title: "Device Operation & Maintenance",
    duration: "40:11",
    thumbnail: "/assets/images/four-vedio-banner.png",
  },
];

export default function VideoGallerySection() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  return (
    <section
      id="videos"
      className="py-24 bg-slate-50 relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-sky-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-black tracking-widest text-sky-600 bg-sky-50 rounded-full uppercase border border-sky-100/50">
            Video Gallery
          </span>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-light text-sm sm:text-base mt-4 leading-relaxed">
            Watch our product setup, water tests, technology guides, and device
            operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {VIDEOS.map((video) => (
            <button
              key={video.title}
              type="button"
              onClick={() => setSelectedVideo(video)}
              className="relative aspect-video w-full bg-slate-900 border border-slate-100 rounded-[2.5rem] overflow-hidden group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer text-left"
            >
              <img
                src={video.thumbnail}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt={video.title}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent group-hover:bg-slate-950/60 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-sky-500/90 text-white flex items-center justify-center shadow-lg group-hover:bg-sky-600 group-hover:scale-110 transition-all duration-300 relative">
                  <span className="absolute inset-0 rounded-full bg-sky-500 opacity-20 animate-ping group-hover:opacity-40" />
                  <svg
                    className="w-6 h-6 fill-current translate-x-0.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[9px] font-black text-sky-400 uppercase tracking-widest mb-2 self-start bg-slate-950/80 px-2.5 py-1 rounded-md border border-sky-400/20">
                  {video.category}
                </span>
                <h3 className="font-black text-white text-lg sm:text-xl leading-tight">
                  {video.title}
                </h3>
                <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] text-slate-300 font-medium">
                    Duration: {video.duration}
                  </span>
                  <span className="text-slate-500 text-[10px]">•</span>
                  <span className="text-[10px] text-sky-400 font-extrabold uppercase tracking-wider">
                    Click to Play Now
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="bg-slate-900 border border-white/10 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl text-white relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-sky-400">
                  {selectedVideo.category} • {selectedVideo.duration}
                </span>
                <h4 className="text-xl font-black mt-1">
                  {selectedVideo.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Close video modal"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-white/10 flex flex-col items-center justify-center text-center p-6">
              <img
                src={selectedVideo.thumbnail}
                alt={selectedVideo.title}
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <p className="text-sm text-slate-200 max-w-md">
                  Contact our team for a live product demonstration or full
                  walkthrough video of <strong>{selectedVideo.title}</strong>.
                </p>
                <a
                  href="#contact"
                  onClick={() => setSelectedVideo(null)}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:scale-105 transition-transform"
                >
                  Request Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

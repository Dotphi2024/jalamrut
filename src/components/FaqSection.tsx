"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "What is the Average Lifespan of Jal Amrrut?",
    answer:
      "A well-maintained Jal Amrrut water ionizer typically lasts 10–15 years or even longer, thanks to its high-quality titanium–platinum plates and robust internal components. Regular cleaning and timely servicing further extend lifespan.",
  },
  {
    question: "What is pH?",
    answer:
      "pH stands for 'potential of hydrogen' and measures the acidity or alkalinity of a water solution on a scale of 0 to 14. A pH of 7.0 is neutral, below 7.0 is acidic, and above 7.0 is alkaline. Drinking water with an alkaline pH around 8.5 to 9.5 is considered ideal to support the body's natural acid-alkaline balance.",
  },
  {
    question: "What is ORP (Oxidation Reduction Potential)?",
    answer:
      "ORP measures a solution's capacity to oxidize or reduce oxidation in other substances, measured in millivolts (mV). Positive ORP indicates oxidizing agents (which promote cellular aging), while a negative ORP (ranging from –300 to –700 mV in Jal Amrrut) signifies strong antioxidant potential that neutralizes harmful free radicals.",
  },
  {
    question: "What is Micro-Clustering?",
    answer:
      "Traditional tap water molecules form large clusters of 15 to 20 molecules. Scientific ionization restructures this water into micro-clusters of only 5 to 6 molecules. These smaller molecular groups penetrate cellular membranes much faster, providing superior hydration, detoxification, and absorption.",
  },
  {
    question: "What is Active Hydrogen (Hydrogen-Rich Water)?",
    answer:
      "Active Hydrogen refers to dissolved diatomic hydrogen gas (H2) produced during the electrolysis process in a water ionizer. Hydrogen acts as a powerful, selective antioxidant that enters cells instantly to neutralize cytotoxic free radicals and support cell repair.",
  },
  {
    question: "What are Antioxidants?",
    answer:
      "Antioxidants are substances that inhibit cellular oxidation and tissue damage. They neutralize unstable molecules called free radicals, helping to slow down biological aging, reduce bodily inflammation, and boost overall stamina.",
  },
  {
    question:
      "Why are Platinum-Coated Titanium Plates Used in a Water Ionizer?",
    answer:
      "Platinum is an excellent catalyst and completely rust-free, while Titanium is highly durable and biocompatible. Coating solid Titanium plates with Medical-Grade Platinum ensures highly efficient electrolysis and long-lasting safety without plate degradation.",
  },
  {
    question: "What is a Catalyst?",
    answer:
      "A catalyst is a substance that speeds up a chemical reaction without undergoing any permanent change itself. In water ionizers, platinum acts as the catalyst during electrolysis, accelerating the separation of alkaline and acidic mineral ions.",
  },
  {
    question: "Does a Water Ionizer Waste Water?",
    answer:
      "No. Unlike RO filters that reject and discard waste water, an ionizer splits incoming water into two useful streams: alkaline water for drinking and cooking, and acidic water which is perfect for beauty face-washing, watering indoor plants, or sanitizing floors and kitchen surfaces.",
  },
  {
    question: "What Should I Look for in a Good Water Ionizer?",
    answer:
      "Look for high-quality solid Titanium plates with medical-grade Platinum coating, robust internal filtration, a wide pH range (like 3.0 to 11.5), strong negative ORP capability, robust sheet metal casing, and reliable local post-sales service.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-sky-50 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-8 text-center lg:text-left lg:sticky lg:top-28">
            <div className="flex flex-col gap-3">
              <span className="text-sky-500 font-extrabold text-sm tracking-widest uppercase mx-auto lg:mx-0">
                Water Science FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Do You Have Questions About Pure Water?
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mt-2 mx-auto lg:mx-0 rounded-full" />
            </div>

            <p className="text-sm sm:text-base text-slate-500 font-light leading-relaxed">
              Explore the scientific principles behind restructured alkaline
              water, oxidation-reduction levels, and electrolysis technology
              parameters.
            </p>

            <div className="p-8 bg-slate-50/50 border border-slate-100 rounded-[2rem] flex flex-col gap-5 items-center lg:items-start group">
              <div className="w-12 h-12 rounded-xl bg-white text-sky-500 flex items-center justify-center border border-slate-100 shadow-md group-hover:bg-sky-500 group-hover:text-white transition-colors duration-500 shrink-0">
                <svg
                  className="w-5 h-5 fill-none stroke-current"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div className="text-center lg:text-left flex flex-col gap-1">
                <h4 className="text-sm font-black text-slate-800">
                  Still have a question?
                </h4>
                <p className="text-sm text-slate-400 leading-normal font-light">
                  Our tech experts and service staff will answer all your
                  specific mineral queries.
                </p>
              </div>
              <a
                className="text-sm font-black tracking-widest text-white uppercase bg-sky-500 hover:bg-sky-600 px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
                href="#contact"
              >
                Ask Mr. Rajeev Sarode
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`border rounded-2xl transition-all duration-300 bg-white shadow-sm ${
                    isOpen
                      ? "border-sky-200 shadow-md"
                      : "border-slate-100 hover:border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-6 flex justify-between text-slate-500 items-center gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold tracking-tight leading-snug text-slate-800">
                      {item.question}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0 ${
                        isOpen
                          ? "bg-sky-500 text-white border-sky-500 rotate-180"
                          : "bg-slate-50 text-slate-400 border-slate-100"
                      }`}
                    >
                      <svg
                        className="w-4 h-4 fill-none stroke-current"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="px-6 pb-6 text-sm text-slate-600 leading-relaxed font-light border-t border-slate-100 pt-4">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { FormEvent, useState } from "react";
import EcosystemSection from "./EcosystemSection";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-sky-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-black tracking-widest text-sky-600 bg-sky-50 rounded-full uppercase border border-sky-100/50">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-4 leading-tight">
            Bring Home Your Perfect Water Purifier
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-light text-sm sm:text-base mt-4 leading-relaxed">
            Start Drinking Jal Amrrut &amp; Enjoy healthy, pure, safe, and
            great-tasting drinking water everyday. Our experts will guide you to
            the ideal model that fits your lifestyle and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 flex flex-col gap-8 w-full">
            <div className="bg-slate-50/40 border border-slate-100/80 p-8 md:p-10 rounded-[2.5rem] shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-colors" />
              <h3 className="text-lg font-black text-slate-900 mb-8 border-b border-slate-100 pb-3">
                Office Coordinates
              </h3>
              <ul className="flex flex-col gap-6 text-sm text-slate-600">
                <li className="flex gap-4 items-start group/item">
                  <div className="p-3 rounded-2xl bg-white text-sky-500 shadow-md border border-slate-100 group-hover/item:bg-sky-500 group-hover/item:text-white transition-colors duration-500 shrink-0">
                    <svg
                      className="w-5 h-5 fill-none stroke-current"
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
                  <div>
                    <h4 className="font-black text-slate-800 text-sm tracking-wider uppercase mb-1">
                      Our Location
                    </h4>
                    <span className="leading-relaxed text-slate-600 font-light">
                      6, Vidyavihar Society, Near Bankar Chouk, Kathe Lane, Off
                      Pune Road, Nashik 422 011
                    </span>
                  </div>
                </li>

                <li className="flex gap-4 items-start group/item">
                  <div className="p-3 rounded-2xl bg-white text-sky-500 shadow-md border border-slate-100 group-hover/item:bg-sky-500 group-hover/item:text-white transition-colors duration-500 shrink-0">
                    <svg
                      className="w-5 h-5 fill-none stroke-current"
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
                  <div>
                    <h4 className="font-black text-slate-800 text-sm tracking-wider uppercase mb-1">
                      Hotlines
                    </h4>
                    <div className="flex flex-col gap-1 font-bold">
                      <a
                        href="tel:+919225328848"
                        className="text-slate-600 hover:text-sky-600 transition-colors"
                      >
                        +91 922 5328 848
                      </a>
                      <a
                        href="tel:+919637235195"
                        className="text-slate-600 hover:text-sky-600 transition-colors"
                      >
                        +91 963 7235 195
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex gap-4 items-start group/item">
                  <div className="p-3 rounded-2xl bg-white text-sky-500 shadow-md border border-slate-100 group-hover/item:bg-sky-500 group-hover/item:text-white transition-colors duration-500 shrink-0">
                    <svg
                      className="w-5 h-5 fill-none stroke-current"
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
                  <div>
                    <h4 className="font-black text-slate-800 text-sm tracking-wider uppercase mb-1">
                      Landline Office
                    </h4>
                    <a
                      href="tel:02534069984"
                      className="font-bold text-slate-900 hover:text-sky-600 transition-colors"
                    >
                      0253 4069984
                    </a>
                  </div>
                </li>

                <li className="flex gap-4 items-start group/item">
                  <div className="p-3 rounded-2xl bg-white text-sky-500 shadow-md border border-slate-100 group-hover/item:bg-sky-500 group-hover/item:text-white transition-colors duration-500 shrink-0">
                    <svg
                      className="w-5 h-5 fill-none stroke-current"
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
                  <div>
                    <h4 className="font-black text-slate-800 text-sm tracking-wider uppercase mb-1">
                      Emails
                    </h4>
                    <div className="flex flex-col gap-1 font-semibold">
                      <a
                        href="mailto:enquiry@jalamrrut.com"
                        className="hover:text-sky-600 text-slate-600 transition-colors break-all"
                      >
                        enquiry@jalamrrut.com
                      </a>
                      <a
                        href="mailto:rajeev@zodiaclearning.com"
                        className="hover:text-sky-600 text-slate-600 transition-colors break-all"
                      >
                        rajeev@zodiaclearning.com
                      </a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-950 to-blue-950 text-white p-8 md:p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-500/20 transition-all duration-700" />
              <div className="flex flex-col gap-2.5 mb-6">
                <span className="text-[9px] font-black text-sky-400 uppercase tracking-widest bg-sky-500/10 px-2.5 py-1 rounded-md self-start border border-sky-400/20">
                  Product Catalog
                </span>
                <h4 className="text-lg font-black mt-1">Download Brochure</h4>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  Your product is just one click away. Read details on mineral
                  standards and water science parameters offline.
                </p>
              </div>
              <a
                href="mailto:enquiry@jalamrrut.com?subject=Request%20for%20Jal%20Amrrut%20Product%20Brochure"
                className="w-full py-4 px-6 font-black tracking-wide text-sm uppercase text-white bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 rounded-2xl shadow-lg shadow-sky-500/15 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
              >
                <svg
                  className="w-5 h-5 fill-current shrink-0 animate-bounce"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z" />
                </svg>
                <span>Download Brochure</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50/40 border border-slate-100/80 p-8 md:p-12 rounded-[2.5rem] shadow-sm relative group hover:shadow-xl transition-all duration-500">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
              Send Your Enquiry Now
            </h3>
            <p className="text-sm text-slate-400 font-light mb-8">
              Fill out the form below and Mr. Rajeev Sarode or our team experts
              will contact you shortly.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold">
                Thank you for your enquiry! Our team will contact you shortly.
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2 group/field">
                  <label
                    htmlFor="name"
                    className="text-sm font-black uppercase tracking-wider text-slate-500 group-focus-within/field:text-sky-500 transition-colors"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/35 transition-all font-semibold shadow-inner"
                  />
                </div>
                <div className="flex flex-col gap-2 group/field">
                  <label
                    htmlFor="phone"
                    className="text-sm font-black uppercase tracking-wider text-slate-500 group-focus-within/field:text-sky-500 transition-colors"
                  >
                    Phone number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Enter your phone number"
                    className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/35 transition-all font-semibold shadow-inner"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 group/field">
                <label
                  htmlFor="email"
                  className="text-sm font-black uppercase tracking-wider text-slate-500 group-focus-within/field:text-sky-500 transition-colors"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Enter your email address"
                  className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/35 transition-all font-semibold shadow-inner"
                />
              </div>

              <div className="flex flex-col gap-2 group/field">
                <label
                  htmlFor="subject"
                  className="text-sm font-black uppercase tracking-wider text-slate-500 group-focus-within/field:text-sky-500 transition-colors"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="What is your enquiry about?"
                  className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/35 transition-all font-semibold shadow-inner"
                />
              </div>

              <div className="flex flex-col gap-2 group/field">
                <label
                  htmlFor="message"
                  className="text-sm font-black uppercase tracking-wider text-slate-500 group-focus-within/field:text-sky-500 transition-colors"
                >
                  Message...
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Enter your message details..."
                  className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/35 transition-all font-semibold shadow-inner resize-none"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-4 text-center font-black tracking-wide text-sm uppercase bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white rounded-2xl shadow-lg shadow-sky-500/15 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>Submit Now</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        <EcosystemSection />
      </div>
    </section>
  );
}

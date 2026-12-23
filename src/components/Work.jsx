"use client";

import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Sparkles, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: 1,
    title1: "Merge",
    title2: "Agency M&A",
    tags: ["WordPress", "Corporate", "Lead Generation"],
    desc: "A bold, conversion-focused website for an M&A advisory firm helping ambitious agency owners buy and sell businesses.",
    bgImage: "url('/work/gomerge.jpg')",
    link: "https://gomerge.com/"
  },
  {
    id: 2,
    title1: "TvisTech",
    title2: "Digital Agency",
    tags: ["Web Development", "UI/UX", "Technology"],
    desc: "A modern technology agency experience built around immersive visuals, clear services, and an energetic digital identity.",
    bgImage: "url('/work/tvistech.jpg')",
    link: "https://www.tvistech.com/"
  },
  {
    id: 3,
    title1: "BobaTbot",
    title2: "Restaurant",
    tags: ["Food & Beverage", "Branding", "Ordering"],
    desc: "A playful boba and restaurant website that combines a distinctive visual identity with a simple menu and ordering journey.",
    bgImage: "url('/work/bobatbot.jpg')",
    link: "https://bobatbot.com/"
  },
  {
    id: 4,
    title1: "Brantley",
    title2: "Marketing Agency",
    tags: ["B2B", "Marketing", "Architecture"],
    desc: "A polished agency website showcasing full-service marketing expertise for architecture, engineering, and construction businesses.",
    bgImage: "url('/work/brantleyagency.jpg')",
    link: "https://brantleyagency.com/"
  },
  {
    id: 5,
    title1: "One2Ten",
    title2: "Data Solutions",
    tags: ["SaaS", "Research", "Data"],
    desc: "A clean B2B data and research platform designed to communicate insights, software solutions, and customer value.",
    bgImage: "url('/work/one2ten.jpg')",
    link: "https://one2ten.com/"
  },
  {
    id: 6,
    title1: "Tabulate",
    title2: "Business Valuation",
    tags: ["Fintech", "SaaS", "Lead Generation"],
    desc: "A friendly, confident valuation platform that turns complex financial analysis into a clear and accessible experience.",
    bgImage: "url('/work/teamtabulate.jpg')",
    link: "https://teamtabulate.com/"
  },
  {
    id: 7,
    title1: "Aisle 3",
    title2: "Vietnamese Bar",
    tags: ["Hospitality", "Branding", "Reservations"],
    desc: "An atmospheric restaurant and cocktail bar experience with strong cultural character and a welcoming hospitality focus.",
    bgImage: "url('/work/aisle3bar.jpg')",
    link: "https://aisle3bar.ca/"
  },
  {
    id: 8,
    title1: "The Lice",
    title2: "Solution",
    tags: ["Healthcare", "Local Service", "Booking"],
    desc: "A compassionate local service website focused on education, trust, and an easy path to professional lice removal help.",
    bgImage: "url('/work/thelicesolutions.jpg')",
    link: "https://thelicesolutions.com/"
  },
  {
    id: 9,
    title1: "Texan",
    title2: "Roof Works",
    tags: ["Construction", "Local SEO", "Lead Generation"],
    desc: "A high-impact roofing website built for local credibility, detailed service discovery, and qualified inspection requests.",
    bgImage: "url('/work/texanroofworks.jpg')",
    link: "https://texanroofworks.com/"
  },
  {
    id: 10,
    title1: "United Swift",
    title2: "Group",
    tags: ["Corporate", "Infrastructure", "Industry"],
    desc: "A global, corporate digital presence for an integrated industrial group spanning infrastructure, energy, and development.",
    bgImage: "url('/work/unitedswiftgroup.jpg')",
    link: "https://www.unitedswiftgroup.com/"
  }
];

export default function Work() {
  const containerRef = useRef(null);

  return (
    <section ref={containerRef} id="work" className="work-section relative w-full pt-20 pb-6 px-4 md:px-12 bg-black">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-12 px-4">
          <p className="font-sans text-[clamp(0.75rem,2vw,0.875rem)] tracking-[0.2em] uppercase text-red-fire font-bold flex items-center gap-4 mb-4">
            <span className="w-8 h-[2px] bg-red-fire inline-block" />
            Selected Work
          </p>
          <h2 className="font-head text-[clamp(2.5rem,6vw,4.5rem)] font-bold text-white mb-2">Featured Projects</h2>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-red-fire">
            I built these websites while working at tviStech.
          </p>
        </div>

        <div className="relative w-full flex flex-col items-center pb-10">
          {projects.map((project, index) => {
            return (
              <div
                key={project.id}
                className="project-card sticky top-0 w-full rounded-[40px] overflow-hidden flex flex-col justify-end shadow-2xl border border-white/10"
                style={{
                  height: "72vh",
                  top: `calc(8vh + ${index * 24}px)`,
                  // Overlay gradient to make text readable over the background image
                  backgroundImage: `linear-gradient(to top, rgba(10,10,10,0.98) 0%, rgba(10,10,10,0.86) 45%, rgba(10,10,10,0.62) 100%), ${project.bgImage}`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  zIndex: index,
                }}
              >
                <div className="p-6 md:p-16 w-full flex items-end justify-between gap-8 h-full">
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-head text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.9] tracking-tighter text-white mb-8">
                      {project.title1}
                      <br />
                      <span className="text-gray-400">{project.title2}</span>
                    </h3>

                    <div className="flex flex-wrap gap-3 mb-8">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/5 text-sm font-semibold text-white tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 items-start">
                      <Sparkles className="w-8 h-8 text-white opacity-80 flex-shrink-0 mt-1" />
                      <p className="text-white text-[clamp(1rem,2vw,1.25rem)] leading-relaxed max-w-2xl">
                        {project.desc}
                      </p>
                    </div>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 group relative inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-red-fire/30 to-transparent border border-red-fire/50 hover:border-red-fire hover:from-red-fire/50 transition-all duration-300 ease-out"
                  >
                    <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 text-red-fire group-hover:scale-110 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

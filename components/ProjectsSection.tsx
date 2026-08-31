
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Zap,
} from "lucide-react";

import { projectsData } from "../data/ProjectsData";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden bg-[#080909] py-16 text-white sm:py-32"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,102,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,102,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        <div className="absolute left-1/2 top-[10%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#00ff66]/[0.035] blur-[150px]" />

        <div className="absolute right-[-200px] top-[35%] h-[500px] w-[500px] rounded-full bg-[#00ff66]/[0.025] blur-[150px]" />

        <div className="absolute left-[-200px] top-[60%] h-[400px] w-[400px] rounded-full bg-[#00ff66]/[0.02] blur-[130px]" />

        <div className="absolute left-[5%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[#00ff66]/10 to-transparent lg:block" />

        <div className="absolute right-[5%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[#00ff66]/10 to-transparent lg:block" />
      </div>

      {/* RIGHT INDICATORS */}
      <div className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">

        <div className="h-16 w-px bg-gradient-to-b from-transparent via-[#00ff66] to-transparent" />

        {projectsData.map((project, index) => (
          <div
            key={project.number}
            className={`h-2 w-2 rounded-full border ${
              index === 0
                ? "border-[#00ff66] bg-[#00ff66] shadow-[0_0_12px_#00ff66]"
                : "border-white/20 bg-white/5"
            }`}
          />
        ))}

        <div className="h-16 w-px bg-gradient-to-b from-[#00ff66] via-transparent to-transparent" />

      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 sm:mb-28"
        >

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#00ff66]/25 bg-[#00ff66]/5 px-4 py-2 backdrop-blur-xl">

            <span className="h-1.5 w-1.5 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />

            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#00ff66]">
              {"// OUR WORK"}
            </span>

          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_380px]">

            <h2 className="text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-8xl">
              FEATURED{" "}
              <span className="text-[#00ff66] drop-shadow-[0_0_25px_rgba(0,255,102,0.25)]">
                PROJECTS.
              </span>
            </h2>

            <div className="border-l border-[#00ff66]/30 pl-5">

              <p className="text-sm leading-7 text-white/45 sm:text-base">
                {"Here are some of the selected projects I've built with"}{" "}
                {"passion, clean code and great attention to detail."}
              </p>

            </div>

          </div>
        </motion.div>

        {/* PROJECTS */}
        <div className="space-y-32 sm:space-y-40">

          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-36 overflow-hidden rounded-[28px] border border-[#00ff66]/25 bg-[#0c100e]/80 p-6 shadow-[0_0_80px_rgba(0,255,102,0.04)] backdrop-blur-xl sm:p-8 lg:p-10"
        >

          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#00ff66]/10 blur-[110px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div className="flex items-center gap-5">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#00ff66]/50 bg-[#00ff66]/10 shadow-[0_0_25px_rgba(0,255,102,0.1)]">

                <Zap
                  size={23}
                  className="text-[#00ff66]"
                  fill="currentColor"
                />

              </div>

              <div>

                <h3 className="text-xl font-bold sm:text-2xl">
                  Have an idea in mind?
                </h3>

                <p className="mt-1 text-sm text-white/45">
                  {"Let's build something amazing together."}
                </p>

              </div>

            </div>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#00ff66] px-6 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,102,0.35)]"
            >

              Get In Touch

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />

            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

/* =============================================================
   PROJECT CARD
============================================================= */

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projectsData)[number];
  index: number;
}) {
  const reversed = index % 2 !== 0;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-100px",
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className={`grid grid-cols-[1fr_1fr] items-center gap-5 sm:gap-8 lg:grid-cols-2 lg:gap-20 ${
        reversed ? "[&>*:first-child]:order-2" : ""
      }`}
    >

      {/* =======================================================
          PROJECT IMAGE
      ======================================================== */}

      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live demo`}
        className="group relative block cursor-pointer"
      >

        {/* Glow */}

        <div className="absolute -inset-3 rounded-[32px] bg-[#00ff66]/5 opacity-0 blur-2xl transition duration-700 group-hover:opacity-100" />

        {/* Frame */}

        <div className="relative overflow-hidden rounded-[27px] border border-[#00ff66]/20 bg-[#0b0e0c] p-2 shadow-[0_20px_80px_rgba(0,0,0,0.45)] transition-all duration-500 group-hover:border-[#00ff66]/60 group-hover:shadow-[0_0_50px_rgba(0,255,102,0.12)]">

          {/* Browser Bar */}

          <div className="flex h-10 items-center justify-between rounded-t-[20px] border-b border-white/[0.06] bg-[#101311] px-4">

            <div className="flex gap-1.5">

              <span className="h-2 w-2 rounded-full bg-red-400/50" />
              <span className="h-2 w-2 rounded-full bg-yellow-400/50" />
              <span className="h-2 w-2 rounded-full bg-[#00ff66]/60" />

            </div>

            <div className="hidden h-5 w-40 items-center justify-center rounded-full border border-white/[0.04] bg-white/[0.025] sm:flex">

              <span className="text-[8px] tracking-wider text-white/20">
                LIVE PROJECT
              </span>

            </div>

            <Sparkles
              size={13}
              className="text-[#00ff66]/40"
            />

          </div>

          {/* IMAGE */}

          <div className="relative aspect-[16/10] overflow-hidden rounded-b-[21px] bg-black">

            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
            />

            {/* Dark overlay */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

            {/* Neon border */}

            <div className="pointer-events-none absolute inset-0 rounded-b-[21px] ring-1 ring-inset ring-[#00ff66]/10 transition group-hover:ring-[#00ff66]/40" />

            {/* Click indicator */}

            <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-[#00ff66]/30 bg-black/70 px-4 py-2 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">

              <span className="text-[10px] font-semibold tracking-[0.15em] text-[#00ff66]">
                OPEN DEMO
              </span>

              <ArrowUpRight
                size={14}
                className="text-[#00ff66]"
              />

            </div>

          </div>

        </div>

      </a>

      {/* =======================================================
          PROJECT DETAILS
      ======================================================== */}

      <div className="relative">

        {/* Number */}

        <div className="mb-4 flex items-center gap-4 sm:mb-7 sm:gap-5">

          <span className="font-mono text-3xl font-bold tracking-[-0.06em] text-[#00ff66]/80 sm:text-6xl">
            {project.number}
          </span>

          <div className="h-px max-w-[60px] flex-1 bg-gradient-to-r from-[#00ff66]/40 to-transparent sm:max-w-[140px]" />

        </div>

        {/* Category */}

        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00ff66]/20 bg-[#00ff66]/5 px-2.5 py-1 sm:mb-5 sm:px-3.5 sm:py-1.5">

          <span className="h-1.5 w-1.5 rounded-full bg-[#00ff66] shadow-[0_0_8px_#00ff66]" />

          <span className="text-[10px] font-semibold tracking-[0.16em] text-[#00ff66]">
            {project.category}
          </span>

        </div>

        {/* Title */}

        <h3 className="max-w-xl text-lg font-black leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
          {project.title}
        </h3>

        {/* Description */}

        <p className="mt-4 max-w-xl text-[11px] leading-5 text-white/45 sm:mt-6 sm:text-base sm:leading-7">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="mt-4 flex max-w-xl flex-wrap gap-1.5 sm:mt-7 sm:gap-2">

          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2 py-1 font-mono text-[9px] text-white/55 transition-all duration-300 hover:border-[#00ff66]/30 hover:bg-[#00ff66]/5 hover:text-[#00ff66] sm:px-3 sm:py-1.5 sm:text-[10px]"
            >
              {technology}
            </span>
          ))}

        </div>

        {/* VIEW PROJECT */}

        <div className="mt-5 sm:mt-9">

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 text-xs font-semibold text-[#00ff66] sm:text-sm"
          >

            View Project

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
            />

          </a>

        </div>

      </div>

    </motion.article>
  );
}

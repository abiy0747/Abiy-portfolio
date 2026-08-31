"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  FolderGit,
  Home,
  Layers,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#050505] text-white md:min-h-screen">
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,255,100,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,100,0.035)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* Atmospheric green glow */}
      <div className="pointer-events-none absolute right-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-[#00ff66]/[0.04] blur-[140px]" />

      {/* Animated background lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-[35%] top-[25%] h-px w-[260px] bg-[#00ff66]/50 shadow-[0_0_15px_#00ff66]"
          animate={{
            x: [0, 180, 0],
            opacity: [0.15, 0.8, 0.15],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute right-[5%] top-[30%] h-px w-[300px] bg-[#00ff66]/40"
          animate={{
            x: [100, -150, 100],
            opacity: [0.1, 0.7, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute right-[12%] top-[55%] h-px w-[220px] bg-[#00ff66]/40"
          animate={{
            x: [-100, 100, -100],
            opacity: [0.1, 0.7, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute right-[18%] top-[72%] h-px w-[280px] bg-[#00ff66]/30"
          animate={{
            x: [80, -120, 80],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Navbar */}
      <nav className="absolute left-0 right-0 top-0 z-30 border-b border-white/[0.06]">
        <div className="mx-auto flex h-[54px] max-w-[1500px] items-center justify-between pl-12 pr-3 sm:h-[82px] sm:pl-16 sm:pr-6 lg:px-12">
          <Link
            href="/"
            className="text-base font-bold tracking-tight sm:text-xl"
          >
            Abi<span className="text-[#00ff66]">y</span>
            <span className="text-[#00ff66]/60">.</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-6 lg:gap-9">
            <Link
              href="/"
              className="relative text-[10px] text-[#00ff66] sm:text-sm"
            >
              Home

              <span className="absolute -bottom-3 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />
            </Link>

            <Link
              href="#projects"
              className="text-[10px] text-white/50 transition-colors hover:text-white sm:text-sm"
            >
              Projects
            </Link>

            <Link
              href="#tech-stack"
              className="text-[10px] text-white/50 transition-colors hover:text-white sm:text-sm"
            >
              Tech Stack
            </Link>

            <Link
              href="#contact"
              className="text-[10px] text-white/50 transition-colors hover:text-white sm:text-sm"
            >
              Contact
            </Link>
          </div>

          <Link
            href="#contact"
            className="group hidden items-center gap-3 rounded-md bg-[#00ff66] px-5 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(0,255,102,0.2)] transition-all hover:shadow-[0_0_40px_rgba(0,255,102,0.4)] sm:flex"
          >
            {"Let's Connect"}

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </nav>

      {/* Left navigation */}
      <aside className="fixed bottom-0 left-0 top-0 z-40 flex w-10 flex-col items-center justify-between border-r border-white/[0.06] sm:w-14 lg:w-[84px]">
        <div className="flex flex-col items-center gap-5 pt-16 sm:gap-8 sm:pt-32">
          <Link
            href="/"
            className="text-[#00ff66] transition-transform hover:scale-110"
          >
            <Home size={15} className="sm:hidden" />
            <Home size={19} className="hidden sm:block" />
          </Link>

          <Link
            href="#projects"
            className="text-white/40 transition-colors hover:text-white"
          >
            <FolderGit size={15} className="sm:hidden" />
            <FolderGit size={19} className="hidden sm:block" />
          </Link>

          <Link
            href="#tech-stack"
            className="text-white/40 transition-colors hover:text-white"
          >
            <Layers size={15} className="sm:hidden" />
            <Layers size={19} className="hidden sm:block" />
          </Link>

          <Link
            href="#contact"
            className="text-white/40 transition-colors hover:text-white"
          >
            <Mail size={15} className="sm:hidden" />
            <Mail size={19} className="hidden sm:block" />
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="mb-5 hidden flex-col items-center gap-3 sm:mb-12 sm:flex">
          <span className="text-[9px] tracking-[0.25em] text-white/30 [writing-mode:vertical-rl]">
            SCROLL DOWN
          </span>

          <div className="flex h-10 w-5 items-center justify-center rounded-full border border-[#00ff66]/40">
            <motion.div
              className="h-1.5 w-1.5 rounded-full bg-[#00ff66]"
              animate={{ y: [5, -5, 5] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
              }}
            />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex max-w-[1500px] items-center pb-0 pl-12 pr-4 pt-[56px] sm:pb-10 sm:pl-16 sm:pr-6 sm:pt-[110px] md:min-h-screen lg:pl-[140px] lg:pr-12 lg:pb-20 lg:pt-[120px]">
        <div className="grid w-full grid-cols-[5fr_4fr] items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-0">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-20"
          >
            {/* Availability */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00ff66]/20 bg-[#00ff66]/[0.03] px-3 py-1.5 sm:gap-3 sm:px-5 sm:py-2.5 lg:mb-8">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ff66] shadow-[0_0_12px_#00ff66]" />

              <span className="text-[8px] font-medium tracking-[0.2em] text-[#00ff66] sm:text-[10px] sm:tracking-[0.3em]">
                AVAILABLE FOR PROJECTS
              </span>
            </div>

            {/* Heading */}
            <div className="mb-5 sm:mb-7">
              <p className="mb-2 text-sm tracking-[0.4em] text-white/80 sm:mb-3 sm:text-2xl sm:tracking-[0.45em]">
                {"HELLO, I'M"}
              </p>

              <h1 className="font-black uppercase leading-[0.85] tracking-[-0.055em]">
                <span className="block text-[clamp(1.5rem,8vw,7.5rem)] sm:text-[clamp(4rem,8vw,7.5rem)]">
                  ABIY
                </span>

                <span className="block text-[clamp(1.2rem,6.8vw,6.5rem)] text-[#00ff66] [text-shadow:0_0_30px_rgba(0,255,102,0.2)] sm:text-[clamp(3.3rem,7vw,6.5rem)]">
                  SOFTWARE
                </span>

                <span className="block text-[clamp(1.2rem,6.8vw,6.5rem)] text-[#00ff66] [text-shadow:0_0_30px_rgba(0,255,102,0.2)] sm:text-[clamp(3.3rem,7vw,6.5rem)]">
                  DEVELOPER<span className="text-white">.</span>
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="mb-5 max-w-xl text-xs leading-5 text-white/50 sm:mb-9 sm:text-lg sm:leading-7">
              I design & build modern digital experiences and scalable
              web applications with clean code and great performance.
            </p>

            {/* Buttons */}
            <div className="mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href="#work"
                className="group flex items-center gap-3 bg-[#00ff66] px-4 py-2.5 text-xs font-bold text-black shadow-[0_0_25px_rgba(0,255,102,0.15)] transition-all hover:shadow-[0_0_45px_rgba(0,255,102,0.35)] sm:gap-4 sm:px-7 sm:py-4 sm:text-sm"
              >
                VIEW MY WORK

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="#contact"
                className="group flex items-center gap-3 border border-white/20 px-4 py-2.5 text-xs text-white/80 transition-all hover:border-[#00ff66]/50 hover:text-white sm:gap-4 sm:px-7 sm:py-4 sm:text-sm"
              >
                {"LET'S TALK"}

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* Statistics */}
            <div className="grid max-w-[580px] grid-cols-3 border border-[#00ff66]/20 bg-black/30">
              <div className="px-2 py-3 sm:px-8 sm:py-5">
                <div className="text-xl font-bold text-[#00ff66] sm:text-3xl">
                  3+
                </div>

                <div className="mt-1 text-[8px] tracking-[0.1em] text-white/40 sm:mt-2 sm:text-[10px] sm:tracking-[0.15em]">
                  YEARS
                  <br />
                  LEARNING
                </div>
              </div>

              <div className="border-l border-[#00ff66]/20 px-2 py-3 sm:px-8 sm:py-5">
                <div className="text-xl font-bold text-[#00ff66] sm:text-3xl">
                  10+
                </div>

                <div className="mt-1 text-[8px] tracking-[0.1em] text-white/40 sm:mt-2 sm:text-[10px] sm:tracking-[0.15em]">
                  PROJECTS
                  <br />
                  BUILT
                </div>
              </div>

              <div className="border-l border-[#00ff66]/20 px-2 py-3 sm:px-8 sm:py-5">
                <div className="text-xl font-bold text-[#00ff66] sm:text-3xl">
                  100%
                </div>

                <div className="mt-1 text-[8px] tracking-[0.1em] text-white/40 sm:mt-2 sm:text-[10px] sm:tracking-[0.15em]">
                  PASSION
                  <br />
                  FOR CODE
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative min-h-[380px] lg:min-h-[760px]"
          >
            {/* Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,102,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,102,0.06)_1px,transparent_1px)] bg-[size:45px_45px] opacity-40" />

            {/* Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/profile.jpg"
                alt="Abiy"
                fill
                priority
                className="object-cover object-center opacity-90 mix-blend-lighten"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

              <div className="absolute inset-0 bg-[#00ff66]/[0.05] mix-blend-color" />
            </div>

            {/* Scanning beam */}
            <motion.div
              className="absolute left-0 right-0 top-[35%] h-px bg-[#00ff66]/60 shadow-[0_0_18px_#00ff66]"
              animate={{
                y: [-250, 400, -250],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* HUD text */}
            <div className="absolute right-[4%] top-[43%] hidden space-y-5 lg:block">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#00ff66]/60">
                  {"// FULL STACK"}
                </p>

                <p className="text-[10px] tracking-[0.2em] text-[#00ff66]/60">
                  DEVELOPER
                </p>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#00ff66]/60">
                  {"// UI / UX"}
                </p>

                <p className="text-[10px] tracking-[0.2em] text-[#00ff66]/60">
                  ENTHUSIAST
                </p>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#00ff66]/60">
                  // PROBLEM
                </p>

                <p className="text-[10px] tracking-[0.2em] text-[#00ff66]/60">
                  SOLVER
                </p>
              </div>
            </div>

            {/* HUD target */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute right-[5%] top-[52%] hidden h-9 w-9 items-center justify-center rounded border border-[#00ff66]/50 lg:flex"
            >
              <div className="h-2 w-2 rounded-full bg-[#00ff66] shadow-[0_0_12px_#00ff66]" />
            </motion.div>

            {/* Current project */}
            <div className="absolute bottom-[4%] right-[3%] hidden border border-[#00ff66]/30 bg-black/70 px-6 py-5 backdrop-blur-xl sm:block lg:min-w-[320px]">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-[#00ff66]">
                  Currently working on
                </span>

                <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />
              </div>

              <p className="text-sm text-white">
                Business Management Platform
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Social links */}
      <div className="absolute bottom-0 left-0 z-30 hidden border-r border-t border-white/[0.06] bg-black/30 px-10 py-6 lg:block">
        <div className="flex items-center gap-8">

          {/* GitHub */}
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 text-[9px] font-bold text-white/50 transition-all hover:border-[#00ff66] hover:text-[#00ff66]"
          >
            GH
          </Link>

          {/* LinkedIn */}
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-6 w-6 items-center justify-center rounded-sm border border-white/30 text-[9px] font-bold text-white/50 transition-all hover:border-[#00ff66] hover:text-[#00ff66]"
          >
            in
          </Link>

          {/* Email */}
          <Link
            href="#contact"
            aria-label="Email"
            className="text-white/40 transition-colors hover:text-[#00ff66]"
          >
            <Mail size={20} />
          </Link>

        </div>
      </div>

      {/* Corner decoration */}
      <div className="absolute bottom-0 right-0 hidden h-20 w-20 border-l border-t border-[#00ff66]/20 lg:block">
        <div className="absolute right-3 top-3 h-2 w-2 bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />
      </div>
    </section>
  );
}
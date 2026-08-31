
"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Check,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers3,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";

/* =========================================================
   TECH STACK DATA
========================================================= */

const techCategories = [
  {
    title: "Frontend",
    icon: Globe,
    description: "Interfaces that feel fast, modern and intuitive.",
    technologies: [
      {
        name: "Next.js",
        level: 92,
        label: "Advanced",
        symbol: "N",
      },
      {
        name: "React",
        level: 94,
        label: "Advanced",
        symbol: "R",
      },
      {
        name: "TypeScript",
        level: 88,
        label: "Advanced",
        symbol: "TS",
      },
      {
        name: "Tailwind CSS",
        level: 93,
        label: "Advanced",
        symbol: "TW",
      },
    ],
  },

  {
    title: "Backend",
    icon: Server,
    description: "Reliable APIs and scalable application logic.",
    technologies: [
      {
        name: "Node.js",
        level: 90,
        label: "Advanced",
        symbol: "JS",
      },
      {
        name: "Express",
        level: 88,
        label: "Advanced",
        symbol: "EX",
      },
      {
        name: "REST APIs",
        level: 91,
        label: "Advanced",
        symbol: "API",
      },
      {
        name: "Socket.io",
        level: 78,
        label: "Intermediate",
        symbol: "SO",
      },
    ],
  },

  {
    title: "Database",
    icon: Database,
    description: "Structured data designed for performance and scale.",
    technologies: [
      {
        name: "PostgreSQL",
        level: 88,
        label: "Advanced",
        symbol: "PG",
      },
      {
        name: "Prisma",
        level: 91,
        label: "Advanced",
        symbol: "PR",
      },
      {
        name: "MongoDB",
        level: 84,
        label: "Advanced",
        symbol: "MG",
      },
      {
        name: "Neon",
        level: 82,
        label: "Advanced",
        symbol: "NE",
      },
    ],
  },

  {
    title: "Tools & Cloud",
    icon: Cloud,
    description: "Tools that turn ideas into production-ready products.",
    technologies: [
      {
        name: "Git",
        level: 92,
        label: "Advanced",
        symbol: "GIT",
      },
      {
        name: "GitHub",
        level: 91,
        label: "Advanced",
        symbol: "GH",
      },
      {
        name: "Vercel",
        level: 90,
        label: "Advanced",
        symbol: "VC",
      },
      {
        name: "Postman",
        level: 86,
        label: "Advanced",
        symbol: "PM",
      },
    ],
  },
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden bg-[#080909] py-28 text-white sm:py-36"
    >
      {/* =====================================================
          AMBIENT BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.028]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,102,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,102,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />

        {/* Central glow */}

        <div className="absolute left-1/2 top-[20%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#00ff66]/[0.025] blur-[160px]" />

        {/* Left glow */}

        <div className="absolute left-[-250px] top-[45%] h-[500px] w-[500px] rounded-full bg-[#00ff66]/[0.025] blur-[150px]" />

        {/* Right glow */}

        <div className="absolute right-[-250px] top-[65%] h-[500px] w-[500px] rounded-full bg-[#00ff66]/[0.02] blur-[150px]" />

        {/* Vertical lines */}

        <div className="absolute left-[5%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[#00ff66]/10 to-transparent lg:block" />

        <div className="absolute right-[5%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[#00ff66]/10 to-transparent lg:block" />

      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">

        {/* ===================================================
            HEADER
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 sm:mb-28"
        >

          {/* Label */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#00ff66]/25 bg-[#00ff66]/5 px-4 py-2 backdrop-blur-xl">

            <span className="h-1.5 w-1.5 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />

            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#00ff66]">
              // TECH STACK
            </span>

          </div>

          {/* Header */}

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_390px]">

            <h2 className="text-4xl font-black leading-[0.9] tracking-[-0.06em] sm:text-6xl md:text-7xl lg:text-8xl">

              TECHNOLOGIES{" "}

              <span className="text-[#00ff66] drop-shadow-[0_0_30px_rgba(0,255,102,0.25)]">
                I USE.
              </span>

            </h2>

            <div className="border-l border-[#00ff66]/30 pl-5">

              <p className="text-sm leading-7 text-white/45 sm:text-base">
                A carefully selected toolkit for building fast,
                scalable and beautiful digital experiences.
              </p>

            </div>

          </div>

        </motion.div>

        {/* ===================================================
            HERO TECH PANEL
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-20 overflow-hidden rounded-[32px] border border-[#00ff66]/20 bg-[#0b0e0c]/80 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8 lg:p-10"
        >

          {/* Glow */}

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00ff66]/10 blur-[120px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">

            {/* Left */}

            <div>

              <div className="mb-4 flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00ff66]/20 bg-[#00ff66]/5">

                  <Terminal
                    size={18}
                    className="text-[#00ff66]"
                  />

                </div>

                <span className="font-mono text-xs tracking-[0.18em] text-[#00ff66]">
                  CURRENT FOCUS
                </span>

              </div>

              <h3 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Full-Stack
                <br />
                <span className="text-white/35">
                  Development.
                </span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/40">
                I combine modern frontend technologies with powerful
                backend systems to build complete digital products
                from idea to deployment.
              </p>

            </div>

            {/* Center */}

            <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">

              {/* Rings */}

              <div className="absolute inset-0 rounded-full border border-[#00ff66]/10" />

              <div className="absolute inset-3 rounded-full border border-dashed border-[#00ff66]/20" />

              <div className="absolute inset-7 rounded-full border border-[#00ff66]/30 shadow-[0_0_50px_rgba(0,255,102,0.08)]" />

              {/* Core */}

              <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-[#00ff66]/40 bg-[#00ff66]/10 shadow-[0_0_40px_rgba(0,255,102,0.15)]">

                <Code2
                  size={34}
                  className="text-[#00ff66]"
                />

              </div>

              {/* Floating dots */}

              <span className="absolute left-2 top-10 h-2 w-2 rounded-full bg-[#00ff66] shadow-[0_0_12px_#00ff66]" />

              <span className="absolute right-4 top-5 h-1.5 w-1.5 rounded-full bg-[#00ff66]/60" />

              <span className="absolute bottom-6 left-8 h-1.5 w-1.5 rounded-full bg-[#00ff66]/60" />

              <span className="absolute bottom-2 right-12 h-2 w-2 rounded-full bg-[#00ff66] shadow-[0_0_12px_#00ff66]" />

            </div>

            {/* Right */}

            <div className="lg:text-right">

              <div className="mb-4 flex items-center gap-3 lg:justify-end">

                <span className="font-mono text-xs tracking-[0.18em] text-white/30">
                  BUILD STATUS
                </span>

                <span className="h-2 w-2 rounded-full bg-[#00ff66] shadow-[0_0_12px_#00ff66]" />

              </div>

              <div className="text-5xl font-black tracking-[-0.06em]">
                24+
              </div>

              <p className="mt-2 text-sm text-white/40">
                Technologies explored
              </p>

              <div className="mt-5 flex gap-2 lg:justify-end">

                <span className="rounded-full border border-[#00ff66]/20 bg-[#00ff66]/5 px-3 py-1.5 font-mono text-[10px] text-[#00ff66]">
                  BUILD
                </span>

                <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 font-mono text-[10px] text-white/40">
                  DEPLOY
                </span>

                <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 font-mono text-[10px] text-white/40">
                  SCALE
                </span>

              </div>

            </div>

          </div>

        </motion.div>

        {/* ===================================================
            CATEGORY GRID
        ==================================================== */}

        <div className="grid grid-cols-2 gap-3 sm:gap-5">

          {techCategories.map((category, categoryIndex) => {

            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: categoryIndex * 0.08,
                }}
                className="group relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b0e0c]/70 p-6 backdrop-blur-xl transition-all duration-500 hover:border-[#00ff66]/30 hover:shadow-[0_0_50px_rgba(0,255,102,0.05)] sm:p-7"
              >

                {/* Hover glow */}

                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#00ff66]/5 opacity-0 blur-[70px] transition duration-500 group-hover:opacity-100" />

                {/* Header */}

                <div className="relative mb-7 flex items-start justify-between">

                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00ff66]/15 bg-[#00ff66]/5 transition group-hover:border-[#00ff66]/30">

                      <Icon
                        size={19}
                        className="text-[#00ff66]"
                      />

                    </div>

                    <div>

                      <h3 className="text-lg font-bold">
                        {category.title}
                      </h3>

                      <p className="mt-1 text-xs text-white/30">
                        {category.description}
                      </p>

                    </div>

                  </div>

                  <span className="font-mono text-[10px] text-white/20">
                    0{categoryIndex + 1}
                  </span>

                </div>

                {/* Technologies */}

                <div className="relative space-y-4">

                  {category.technologies.map((technology) => (

                    <TechItem
                      key={technology.name}
                      name={technology.name}
                      level={technology.level}
                      label={technology.label}
                      symbol={technology.symbol}
                    />

                  ))}

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* ===================================================
            ADDITIONAL TOOLS
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-5 rounded-[26px] border border-white/[0.07] bg-[#0b0e0c]/60 p-6 backdrop-blur-xl sm:p-7"
        >

          <div className="mb-6 flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00ff66]/15 bg-[#00ff66]/5">

              <Wrench
                size={18}
                className="text-[#00ff66]"
              />

            </div>

            <div>

              <h3 className="font-bold">
                Additional Tools
              </h3>

              <p className="text-xs text-white/30">
                Tools I use throughout the development process.
              </p>

            </div>

          </div>

          <div className="flex flex-wrap gap-2.5">

            {[
              "VS Code",
              "Figma",
              "Postman",
              "npm",
              "ESLint",
              "Prettier",
              "Vercel",
              "GitHub",
              "Chrome DevTools",
              "Cloudinary",
            ].map((tool) => (

              <div
                key={tool}
                className="group/tool flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-4 py-2.5 transition-all duration-300 hover:border-[#00ff66]/30 hover:bg-[#00ff66]/5"
              >

                <Check
                  size={12}
                  className="text-[#00ff66]/60 transition group-hover/tool:text-[#00ff66]"
                />

                <span className="font-mono text-[10px] text-white/45 transition group-hover/tool:text-[#00ff66]">
                  {tool}
                </span>

              </div>

            ))}

          </div>

        </motion.div>

        {/* ===================================================
            BOTTOM STATEMENT
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-24 text-center"
        >

          <div className="mb-5 flex items-center justify-center gap-3">

            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00ff66]/40" />

            <Sparkles
              size={15}
              className="text-[#00ff66]"
            />

            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00ff66]/40" />

          </div>

          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/25">
            Always learning. Always building.
          </p>

          <p className="mt-3 text-lg font-semibold text-white/70 sm:text-xl">
            Turning{" "}
            <span className="text-[#00ff66]">
              ideas
            </span>{" "}
            into digital experiences.
          </p>

        </motion.div>

      </div>
    </section>
  );
}

/* =========================================================
   TECHNOLOGY ITEM
========================================================= */

function TechItem({
  name,
  level,
  label,
  symbol,
}: {
  name: string;
  level: number;
  label: string;
  symbol: string;
}) {
  return (
    <div className="group/item">

      <div className="mb-2.5 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="flex h-8 min-w-8 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.025] px-1.5">

            <span className="font-mono text-[9px] font-bold text-[#00ff66]/70">
              {symbol}
            </span>

          </div>

          <span className="text-sm font-medium text-white/70 transition group-hover/item:text-white">
            {name}
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="hidden font-mono text-[9px] text-white/20 sm:block">
            {label}
          </span>

          <span className="font-mono text-[10px] text-[#00ff66]/60">
            {level}%
          </span>

        </div>

      </div>

      {/* Progress */}

      <div className="h-[3px] overflow-hidden rounded-full bg-white/[0.05]">

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="relative h-full rounded-full bg-[#00ff66]"
        >

          <div className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />

        </motion.div>

      </div>

    </div>
  );
}

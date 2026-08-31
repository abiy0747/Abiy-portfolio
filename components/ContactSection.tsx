"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Zap,
} from "lucide-react";

/* =========================================================
   CONTACT DATA
========================================================= */

const contactItems = [
  {
    label: "Phone",
    value: "0980520800",
    href: "tel:0980520800",
    type: "phone",
  },
  {
    label: "Telegram",
    value: "@Abiy0747",
    href: "https://t.me/Abiy0747",
    type: "telegram",
  },
  {
    label: "Instagram",
    value: "@abiy_abena",
    href: "https://instagram.com/abiy_abena",
    type: "instagram",
  },
  {
    label: "GitHub",
    value: "abiy0747",
    href: "https://github.com/abiy0747",
    type: "github",
  },
  {
    label: "LinkedIn",
    value: "Abiy Tilahun",
    href: "https://www.linkedin.com/in/abiy-tilahun-15b237354/",
    type: "linkedin",
  },
];

/* =========================================================
   MAIN CONTACT SECTION
========================================================= */

export default function ContactSection() {
  return (
    <section
      id="contact"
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

        {/* Main center glow */}

        <div className="absolute left-1/2 top-[35%] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-[#00ff66]/[0.035] blur-[170px]" />

        {/* Left glow */}

        <div className="absolute left-[-250px] top-[50%] h-[500px] w-[500px] rounded-full bg-[#00ff66]/[0.025] blur-[150px]" />

        {/* Right glow */}

        <div className="absolute right-[-250px] top-[20%] h-[500px] w-[500px] rounded-full bg-[#00ff66]/[0.025] blur-[150px]" />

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
          className="mb-16 sm:mb-20"
        >
          {/* Contact label */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#00ff66]/25 bg-[#00ff66]/5 px-4 py-2 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />

            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#00ff66]">
              // CONTACT
            </span>
          </div>

          {/* Heading */}

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_390px]">
            <h2 className="text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl md:text-7xl lg:text-8xl">
              LET&apos;S{" "}
              <span className="text-[#00ff66] drop-shadow-[0_0_30px_rgba(0,255,102,0.25)]">
                TALK.
              </span>
            </h2>

            <div className="border-l border-[#00ff66]/30 pl-5">
              <p className="text-sm leading-7 text-white/45 sm:text-base">
                Have an idea, a project, or just want to connect? I&apos;d
                love to hear from you and turn your idea into something
                meaningful.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ===================================================
            MAIN CONTACT CARD
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[34px] border border-[#00ff66]/20 bg-[#0b0e0c]/80 shadow-[0_30px_120px_rgba(0,0,0,0.5)] backdrop-blur-xl"
        >
          {/* =================================================
              TOP WINDOW BAR
          ================================================== */}

          <div className="flex h-11 items-center justify-between border-b border-white/[0.06] bg-white/[0.015] px-5 sm:px-7">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-400/40" />

              <span className="h-2 w-2 rounded-full bg-yellow-400/40" />

              <span className="h-2 w-2 rounded-full bg-[#00ff66]/70 shadow-[0_0_8px_#00ff66]" />
            </div>

            <span className="font-mono text-[9px] tracking-[0.25em] text-white/20">
              LET&apos;S BUILD SOMETHING
            </span>

            <Sparkles size={14} className="text-[#00ff66]/40" />
          </div>

          {/* =================================================
              MAIN CONTENT
          ================================================== */}

          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-0">
            {/* =================================================
                LEFT SIDE
            ================================================== */}

            <div className="relative p-4 sm:p-10 lg:p-14">
              {/* Glow */}

              <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#00ff66]/5 blur-[110px]" />

              <div className="relative">
                {/* Available badge */}

                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00ff66]/20 bg-[#00ff66]/5 px-3.5 py-2 sm:mb-8">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00ff66] opacity-50" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66]" />
                  </span>

                  <span className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#00ff66]">
                    AVAILABLE FOR WORK
                  </span>
                </div>

                {/* Main heading */}

                <h3 className="max-w-2xl text-2xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                  LET&apos;S BUILD
                  <br />
                  <span className="text-white/30">SOMETHING</span>{" "}
                  <span className="text-[#00ff66]">GREAT.</span>
                </h3>

                {/* Description */}

                <p className="mt-4 max-w-lg text-xs leading-6 text-white/40 sm:mt-7 sm:text-base sm:leading-7">
                  Whether you&apos;re looking for a developer to build your
                  next product or simply want to discuss an idea, my inbox is
                  always open.
                </p>

                {/* CTA */}

                <a
                  href="tel:0980520800"
                  className="group mt-4 inline-flex items-center gap-3 rounded-full bg-[#00ff66] px-5 py-2.5 text-xs font-bold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(0,255,102,0.35)] sm:mt-9 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  Start a Conversation

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>

            {/* =================================================
                RIGHT SIDE CONTACT DETAILS
            ================================================== */}

            <div className="border-l border-white/[0.06] bg-white/[0.015] p-4 sm:p-10 lg:p-12">
              {/* Header */}

              <div className="mb-3 sm:mb-7">
                <div className="mb-2 flex items-center gap-2">
                  <MessageCircle size={16} className="text-[#00ff66]" />

                  <span className="font-mono text-[9px] tracking-[0.2em] text-[#00ff66] sm:text-[10px]">
                    CONTACT DETAILS
                  </span>
                </div>

                <p className="hidden text-xs leading-6 text-white/30 sm:block">
                  Choose your preferred way to reach me.
                </p>
              </div>

              {/* Contact list */}

              <div className="space-y-3">
                {contactItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={
                      item.type === "phone" ? undefined : "_blank"
                    }
                    rel={
                      item.type === "phone"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group flex items-center justify-between rounded-2xl border border-white/[0.06] bg-black/20 p-2 transition-all duration-300 hover:border-[#00ff66]/30 hover:bg-[#00ff66]/[0.035] sm:p-4"
                  >
                    {/* Left */}

                    <div className="flex items-center gap-2 sm:gap-4">
                      {/* ICON BOX */}

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] transition-all duration-300 group-hover:border-[#00ff66]/30 group-hover:bg-[#00ff66]/5 sm:h-11 sm:w-11">
                        <ContactIcon type={item.type} />
                      </div>

                      {/* Text */}

                      <div>
                        <p className="font-mono text-[7px] uppercase tracking-[0.15em] text-white/25 sm:text-[9px]">
                          {item.label}
                        </p>

                        <p className="mt-1 text-[9px] font-medium text-white/65 transition-colors group-hover:text-white sm:text-sm">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    {/* Arrow */}

                    <ArrowUpRight
                      size={15}
                      className="hidden text-white/15 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00ff66] sm:block"
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ===================================================
            MINI INFO CARDS
        ==================================================== */}

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <InfoCard
            icon={<MapPin size={17} />}
            title="Based In"
            value="Bahir Dar, Ethiopia"
          />

          <InfoCard
            icon={<Zap size={17} />}
            title="Response"
            value="Usually within 24h"
          />

          <InfoCard
            icon={<Code2 size={17} />}
            title="Open To"
            value="Freelance & Projects"
          />
        </div>

        {/* ===================================================
            SOCIAL STRIP
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 sm:flex-row"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/20">
            Find me around the web
          </p>

          <div className="flex items-center gap-2">
            <SocialLink
              href="https://github.com/abiy0747"
              label="GitHub"
              type="github"
            />

            <SocialLink
              href="https://www.linkedin.com/in/abiy-tilahun-15b237354/"
              label="LinkedIn"
              type="linkedin"
            />

            <SocialLink
              href="https://instagram.com/abiy_abena"
              label="Instagram"
              type="instagram"
            />

            <SocialLink
              href="https://t.me/Abiy0747"
              label="Telegram"
              type="telegram"
            />
          </div>
        </motion.div>

        {/* ===================================================
            FOOTER STATEMENT
        ==================================================== */}

        <div className="mt-16 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00ff66]/40" />

            <Sparkles size={14} className="text-[#00ff66]" />

            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00ff66]/40" />
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/20">
            Thanks for stopping by
          </p>

          <p className="mt-3 text-sm text-white/30">
            Designed &amp; built with{" "}
            <span className="text-[#00ff66]">passion</span>.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT ICON
   Uses inline SVG for brand icons.
   This avoids lucide-react brand icon errors.
========================================================= */

function ContactIcon({
  type,
}: {
  type: string;
}) {
  /* PHONE */

  if (type === "phone") {
    return (
      <Phone
        strokeWidth={1.8}
        className="h-4 w-4 text-white/75 transition-colors duration-300 group-hover:text-[#00ff66] sm:h-[19px] sm:w-[19px]"
      />
    );
  }

  /* GITHUB */

  if (type === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-white/80 transition-all duration-300 group-hover:fill-[#00ff66] sm:h-[22px] sm:w-[22px]"
        aria-hidden="true"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.11c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.73 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.77 1.04.77 2.1v3.1c0 .3.21.66.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }

  /* LINKEDIN */

  if (type === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-white/80 transition-all duration-300 group-hover:fill-[#00ff66] sm:h-[22px] sm:w-[22px]"
        aria-hidden="true"
      >
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.54 20.45H7.1V8.99H3.54v11.46ZM22.22 0H1.78C.8 0 0 .8 0 1.78v20.44C0 23.2.8 24 1.78 24h20.44c.98 0 1.78-.8 1.78-1.78V1.78C24 .8 23.2 0 22.22 0Z" />
      </svg>
    );
  }

  /* TELEGRAM */

  if (type === "telegram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-none stroke-white/80 transition-all duration-300 group-hover:stroke-[#00ff66] sm:h-[22px] sm:w-[22px]"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.4 0 1.7l4.8 1.8 1.8 5.4c.2.7 1.1.9 1.6.4l2.7-2.7 4.9 3.6c.7.5 1.7.1 1.9-.8l3.1-15.2c.2-1-.8-1.8-1.7-1.4Z" />

        <path d="m7.6 14.2 10.1-7.1-6.5 8.4" />
      </svg>
    );
  }

  /* INSTAGRAM */

  if (type === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-none stroke-white/80 transition-all duration-300 group-hover:stroke-[#00ff66] sm:h-[22px] sm:w-[22px]"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
        />

        <circle
          cx="12"
          cy="12"
          r="4"
        />

        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  return null;
}

/* =========================================================
   INFO CARD
========================================================= */

function InfoCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="group rounded-2xl border border-white/[0.06] bg-[#0b0e0c]/70 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#00ff66]/20 hover:bg-[#0b0e0c]/90">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#00ff66]/15 bg-[#00ff66]/5 text-[#00ff66]">
        {icon}
      </div>

      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/20">
        {title}
      </p>

      <p className="mt-1 text-sm font-medium text-white/60 transition-colors group-hover:text-white/80">
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   SOCIAL LINK
========================================================= */

function SocialLink({
  href,
  type,
  label,
}: {
  href: string;
  type: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group flex h-12 w-12 items-center justify-center rounded-[15px] border border-white/[0.08] bg-white/[0.025] text-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00ff66]/40 hover:bg-[#00ff66]/5 hover:text-[#00ff66] hover:shadow-[0_10px_30px_rgba(0,255,102,0.08)]"
    >
      <ContactIcon type={type} />
    </a>
  );
}
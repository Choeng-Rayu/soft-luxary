"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="w-full py-24 md:py-32 px-4 sm:px-6 lg:px-8 xl:px-12"
      style={{ backgroundColor: "#FAF7F2" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Card Container */}
        <div
          className="rounded-2xl border p-8 md:p-12 lg:p-16"
          style={{
            backgroundColor: "#F2EDE5",
            borderColor: "rgba(124, 158, 138, 0.15)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6"
            >
              {/* Section Label */}
              <span
                className="text-xs tracking-[0.2em] uppercase font-medium"
                style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
              >
                01 — ABOUT US
              </span>

              {/* Headline */}
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-medium"
                style={{
                  color: "#1C1C1A",
                  fontFamily: "var(--font-cormorant)",
                }}
              >
                A startup born in Cambodia, built for Cambodia.
              </h2>

              {/* Description */}
              <p
                className="text-base sm:text-lg leading-relaxed max-w-xl"
                style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
              >
                TomNerb Digital Solutions is a startup technology team focused on
                providing digital solutions for local businesses in Cambodia. Our
                goal is to help small and medium businesses transform from manual
                operations to modern digital systems through software,
                automation, and digital tools.
              </p>

              {/* Founded Badge */}
              <div className="mt-2">
                <span
                  className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: "rgba(124, 158, 138, 0.12)",
                    color: "#7C9E8A",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  Founded 2026
                </span>
              </div>
            </motion.div>

            {/* Right Column - Visual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.15,
              }}
              className="flex items-center justify-center lg:justify-end"
            >
              {/* Cambodia Map Visual */}
              <div className="relative">
                {/* Map Container */}
                <div
                  className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl flex items-center justify-center overflow-hidden"
                  style={{
                    backgroundColor: "rgba(124, 158, 138, 0.08)",
                    border: "1px solid rgba(124, 158, 138, 0.15)",
                  }}
                >
                  {/* Decorative Circles */}
                  <div
                    className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full opacity-30"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(124, 158, 138, 0.3) 0%, transparent 70%)",
                    }}
                  />

                  {/* Cambodia Map SVG */}
                  <svg
                    viewBox="0 0 200 180"
                    className="w-48 h-44 sm:w-56 sm:h-52 relative z-10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Cambodia Map Outline - Simplified */}
                    <path
                      d="M60 20 L100 15 L130 25 L145 40 L150 70 L140 100 L145 130 L135 150 L110 160 L80 155 L55 140 L45 110 L40 80 L45 50 L60 20 Z"
                      fill="rgba(124, 158, 138, 0.25)"
                      stroke="#7C9E8A"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Phnom Penh Location Indicator */}
                    <circle cx="100" cy="95" r="6" fill="#7C9E8A" />
                    <circle
                      cx="100"
                      cy="95"
                      r="10"
                      fill="none"
                      stroke="#7C9E8A"
                      strokeWidth="1.5"
                      opacity="0.5"
                    />
                    <circle
                      cx="100"
                      cy="95"
                      r="14"
                      fill="none"
                      stroke="#7C9E8A"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                  </svg>

                  {/* Phnom Penh Label */}
                  <div
                    className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full"
                    style={{
                      backgroundColor: "#F2EDE5",
                      border: "1px solid rgba(124, 158, 138, 0.25)",
                    }}
                  >
                    <span
                      className="text-xs sm:text-sm font-medium whitespace-nowrap"
                      style={{
                        color: "#1C1C1A",
                        fontFamily: "var(--font-dm-sans)",
                      }}
                    >
                      Phnom Penh
                    </span>
                  </div>
                </div>

                {/* Decorative Element */}
                <div
                  className="absolute -top-3 -right-3 w-6 h-6 rounded-full"
                  style={{ backgroundColor: "rgba(124, 158, 138, 0.3)" }}
                />
                <div
                  className="absolute -bottom-4 -left-4 w-8 h-8 rounded-full"
                  style={{ backgroundColor: "rgba(124, 158, 138, 0.15)" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

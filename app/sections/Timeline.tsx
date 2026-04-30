"use client";

import { motion } from "framer-motion";

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const milestones: Milestone[] = [
  {
    year: "2026",
    title: "Planning & Team Formation",
    description: "Prepare infrastructure. Launch first portfolio projects.",
  },
  {
    year: "2027",
    title: "First SaaS Product",
    description: "Partner with Ministry of Interior.",
  },
  {
    year: "2028",
    title: "Expand Team",
    description: "Build strong portfolio. Multiple industry solutions.",
  },
  {
    year: "2029",
    title: "First in Cambodia",
    description: "Become market leader.",
  },
  {
    year: "2030",
    title: "Go Overseas",
    description: "Regional expansion.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="w-full py-24 md:py-32 px-4 sm:px-6 lg:px-8 xl:px-12"
      style={{ backgroundColor: "#FAF7F2" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-24"
        >
          {/* Section Label */}
          <span
            className="inline-block text-xs tracking-[0.2em] uppercase font-medium mb-6"
            style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
          >
            05 — TIMELINE
          </span>

          {/* Title */}
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-medium mb-4"
            style={{
              color: "#1C1C1A",
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
            }}
          >
            Our Journey
          </h2>

          {/* Subtitle */}
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto"
            style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
          >
            Building Cambodia&apos;s digital future, one milestone at a time.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* Vertical Line - Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <motion.div
              variants={lineVariants}
              style={{ backgroundColor: "#7C9E8A", originY: 0 }}
              className="w-full h-full"
            />
          </div>

          {/* Vertical Line - Mobile */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-px">
            <motion.div
              variants={lineVariants}
              style={{ backgroundColor: "#7C9E8A", originY: 0 }}
              className="w-full h-full"
            />
          </div>

          {/* Milestones */}
          <div className="space-y-12 md:space-y-0">
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={milestone.year}
                  variants={itemVariants}
                  className={`relative md:grid md:grid-cols-2 md:gap-8 ${
                    index !== milestones.length - 1 ? "md:mb-16" : ""
                  }`}
                >
                  {/* Desktop: Left Side Content */}
                  <div
                    className={`hidden md:flex ${
                      isLeft ? "justify-end pr-12" : "justify-start pl-12"
                    } ${!isLeft ? "md:col-start-2" : ""}`}
                  >
                    <div
                      className="max-w-sm p-6 rounded-xl border"
                      style={{
                        backgroundColor: "#F2EDE5",
                        borderColor: "rgba(124, 158, 138, 0.2)",
                      }}
                    >
                      {/* Year Badge */}
                      <span
                        className="inline-block text-xs tracking-wider px-3 py-1 rounded-full mb-3"
                        style={{
                          backgroundColor: "rgba(124, 158, 138, 0.15)",
                          color: "#7C9E8A",
                          fontFamily: "var(--font-dm-sans)",
                        }}
                      >
                        {milestone.year}
                      </span>

                      {/* Title */}
                      <h3
                        className="text-xl font-medium mb-2"
                        style={{
                          color: "#1C1C1A",
                          fontFamily:
                            "var(--font-cormorant), 'Cormorant Garamond', serif",
                        }}
                      >
                        {milestone.title}
                      </h3>

                      {/* Description */}
                      <p
                        className="text-sm leading-relaxed"
                        style={{
                          color: "#6B6860",
                          fontFamily: "var(--font-dm-sans)",
                        }}
                      >
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Desktop: Right Side (spacer for alternating) */}
                  <div
                    className={`hidden md:block ${
                      isLeft ? "" : "md:col-start-1 md:row-start-1"
                    }`}
                  />

                  {/* Timeline Node - Desktop */}
                  <div className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2 + index * 0.1,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-4 h-4 rounded-full border-4"
                      style={{
                        backgroundColor: "#FAF7F2",
                        borderColor: "#7C9E8A",
                      }}
                    />
                  </div>

                  {/* Mobile Layout */}
                  <div className="md:hidden pl-16">
                    <div
                      className="p-6 rounded-xl border"
                      style={{
                        backgroundColor: "#F2EDE5",
                        borderColor: "rgba(124, 158, 138, 0.2)",
                      }}
                    >
                      {/* Year Badge */}
                      <span
                        className="inline-block text-xs tracking-wider px-3 py-1 rounded-full mb-3"
                        style={{
                          backgroundColor: "rgba(124, 158, 138, 0.15)",
                          color: "#7C9E8A",
                          fontFamily: "var(--font-dm-sans)",
                        }}
                      >
                        {milestone.year}
                      </span>

                      {/* Title */}
                      <h3
                        className="text-xl font-medium mb-2"
                        style={{
                          color: "#1C1C1A",
                          fontFamily:
                            "var(--font-cormorant), 'Cormorant Garamond', serif",
                        }}
                      >
                        {milestone.title}
                      </h3>

                      {/* Description */}
                      <p
                        className="text-sm leading-relaxed"
                        style={{
                          color: "#6B6860",
                          fontFamily: "var(--font-dm-sans)",
                        }}
                      >
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Node - Mobile */}
                  <div className="md:hidden absolute left-6 top-6 -translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2 + index * 0.1,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-3 h-3 rounded-full border-2"
                      style={{
                        backgroundColor: "#FAF7F2",
                        borderColor: "#7C9E8A",
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

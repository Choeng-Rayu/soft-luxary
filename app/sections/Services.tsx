"use client";

import { motion } from "framer-motion";
import { Code, TrendingUp, Building2, Zap, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "We build tailor-made systems designed for your exact workflow.",
    href: "#contact",
  },
  {
    icon: TrendingUp,
    title: "Digital Transformation for SMEs",
    description: "Transform your manual operations into modern digital systems.",
    href: "#contact",
  },
  {
    icon: Building2,
    title: "Business Management Systems",
    description: "Integrated platforms for managing your entire business.",
    href: "#contact",
  },
  {
    icon: Zap,
    title: "Automation Tools",
    description: "Streamline repetitive tasks with intelligent automation.",
    href: "#contact",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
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

export default function Services() {
  return (
    <section
      id="services"
      className="w-full py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12"
      style={{ backgroundColor: "var(--bg, #FAF7F2)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 sm:mb-20 lg:mb-24"
        >
          {/* Section Label */}
          <span
            className="inline-block text-xs sm:text-sm tracking-[0.2em] uppercase mb-4 sm:mb-6"
            style={{ color: "var(--muted, #6B6860)" }}
          >
            06 — SERVICES
          </span>

          {/* Title */}
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-tight mb-4 sm:mb-6"
            style={{
              color: "var(--text, #1C1C1A)",
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            What We Offer
          </h2>

          {/* Subtitle */}
          <p
            className="text-base sm:text-lg lg:text-xl max-w-2xl mx-auto"
            style={{ color: "var(--muted, #6B6860)" }}
          >
            Tailored digital solutions for your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              <a
                href={service.href}
                className="block h-full transition-all duration-500 ease-out"
              >
                <div
                  className="h-full p-8 sm:p-10 rounded-sm border transition-all duration-500 ease-out group-hover:-translate-y-2"
                  style={{
                    backgroundColor: "var(--surface, #F2EDE5)",
                    borderColor: "rgba(124, 158, 138, 0.15)",
                  }}
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-sm flex items-center justify-center mb-6 transition-all duration-500 ease-out group-hover:scale-110"
                    style={{ backgroundColor: "rgba(124, 158, 138, 0.1)" }}
                  >
                    <service.icon
                      className="w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-300"
                      style={{ color: "var(--primary, #7C9E8A)" }}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className="font-serif text-xl sm:text-2xl lg:text-2xl mb-3 sm:mb-4 transition-colors duration-300"
                    style={{
                      color: "var(--text, #1C1C1A)",
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed"
                    style={{ color: "var(--muted, #6B6860)" }}
                  >
                    {service.description}
                  </p>

                  {/* Link */}
                  <div className="flex items-center gap-2">
                    <span
                      className="text-sm font-medium transition-all duration-300 group-hover:translate-x-1"
                      style={{ color: "var(--primary, #7C9E8A)" }}
                    >
                      Learn More
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1"
                      style={{ color: "var(--primary, #7C9E8A)" }}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Hover Border Accent */}
                  <div
                    className="absolute inset-0 rounded-sm border-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
                    style={{ borderColor: "rgba(124, 158, 138, 0.3)" }}
                  />
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

interface StatProps {
  value: string;
  label: string;
}

function Stat({ value, label }: StatProps) {
  return (
    <div className="flex flex-col items-center px-4 sm:px-8">
      <span className="text-2xl sm:text-3xl font-medium text-[#1C1C1A]" style={{ fontFamily: "var(--font-cormorant)" }}>
        {value}
      </span>
      <span className="text-xs sm:text-sm text-[#1C1C1A]/60 mt-1 tracking-wide">
        {label}
      </span>
    </div>
  );
}

interface CTAProps {
  href: string;
  variant: "primary" | "ghost";
  children: React.ReactNode;
}

function CTA({ href, variant, children }: CTAProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide transition-all duration-300 ease-out rounded-full";

  const variants = {
    primary:
      "bg-[#7C9E8A] text-white hover:bg-[#6a8a78] hover:shadow-lg hover:shadow-[#7C9E8A]/20",
    ghost:
      "border border-[#1C1C1A]/20 text-[#1C1C1A] hover:border-[#7C9E8A] hover:text-[#7C9E8A]",
  };

  return (
    <a href={href} className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </a>
  );
}

export default function Hero() {
  const stats: StatProps[] = [
    { value: "50+", label: "Projects" },
    { value: "10+", label: "Clients" },
    { value: "3", label: "Industries" },
    { value: "100%", label: "Local-First" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAF7F2]">
      {/* Decorative background element */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft gradient blob */}
        <div
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(124, 158, 138, 0.15) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(124, 158, 138, 0.12) 0%, transparent 70%)",
          }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231C1C1A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="flex flex-col items-center text-center">
          {/* Section label */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs tracking-[0.2em] text-[#1C1C1A]/50 uppercase mb-8"
          >
            00 — HOME
          </motion.span>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#1C1C1A] leading-[1.1] tracking-tight max-w-5xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            We Turn Your Challenges Into Digital Solutions.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 text-base sm:text-lg text-[#1C1C1A]/70 max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Cambodia&apos;s startup tech team helping SMEs go digital —
            affordably.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6"
          >
            <CTA href="#contact" variant="primary">
              Get Started
            </CTA>
            <CTA href="#work" variant="ghost">
              View Our Work
            </CTA>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 pt-12 border-t border-[#1C1C1A]/10 w-full max-w-3xl"
          >
            <div className="flex flex-wrap justify-center gap-y-8">
              {stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center">
                  <Stat value={stat.value} label={stat.label} />
                  {index < stats.length - 1 && (
                    <div className="hidden sm:block w-px h-12 bg-[#1C1C1A]/10 mx-4 sm:mx-8" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1C1C1A]/10 to-transparent" />
    </section>
  );
}

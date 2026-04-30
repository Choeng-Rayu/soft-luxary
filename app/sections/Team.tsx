"use client";

import { motion } from "framer-motion";


interface TeamMember {
  name: string;
  role: string;
  initials: string;
  linkedIn: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Choeng Rayu",
    role: "CEO",
    initials: "CR",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Yen Mara",
    role: "CMO",
    initials: "YM",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Rithi Reach",
    role: "CTO",
    initials: "RR",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Tep Somnang",
    role: "COO",
    initials: "TS",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Povpanha Ngovseng",
    role: "CFO",
    initials: "PN",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Prak Dararith",
    role: "Project Management",
    initials: "PD",
    linkedIn: "https://linkedin.com",
  },
];

function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export default function Team() {
  return (
    <section
      id="team"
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
          className="text-center mb-16 md:mb-20"
        >
          {/* Section Label */}
          <span
            className="text-xs tracking-[0.2em] uppercase font-medium block mb-4"
            style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
          >
            07 — TEAM
          </span>

          {/* Title */}
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-medium mb-4"
            style={{
              color: "#1C1C1A",
              fontFamily: "var(--font-cormorant)",
            }}
          >
            Meet Our Team
          </h2>

          {/* Subtitle */}
          <p
            className="text-base sm:text-lg max-w-md mx-auto"
            style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
          >
            The passionate minds behind TomNerb
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: index * 0.08,
              }}
            >
              <motion.div
                className="rounded-2xl p-6 md:p-8 text-center transition-all duration-300"
                style={{
                  backgroundColor: "#F2EDE5",
                  border: "1px solid rgba(124, 158, 138, 0.15)",
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 30px rgba(124, 158, 138, 0.12)",
                }}
              >
                {/* Avatar */}
                <div
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full mx-auto mb-4 md:mb-5 flex items-center justify-center"
                  style={{ backgroundColor: "#7C9E8A" }}
                >
                  <span
                    className="text-xl md:text-2xl font-semibold"
                    style={{
                      color: "#FFFFFF",
                      fontFamily: "var(--font-cormorant)",
                    }}
                  >
                    {member.initials}
                  </span>
                </div>

                {/* Name */}
                <h3
                  className="text-lg md:text-xl font-medium mb-1"
                  style={{
                    color: "#1C1C1A",
                    fontFamily: "var(--font-cormorant)",
                  }}
                >
                  {member.name}
                </h3>

                {/* Role */}
                <p
                  className="text-sm mb-4"
                  style={{
                    color: "#6B6860",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  {member.role}
                </p>

                {/* LinkedIn Link */}
                <a
                  href={member.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200"
                  style={{
                    backgroundColor: "rgba(124, 158, 138, 0.1)",
                    color: "#7C9E8A",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(124, 158, 138, 0.2)";
                    e.currentTarget.style.color = "#6B8E79";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(124, 158, 138, 0.1)";
                    e.currentTarget.style.color = "#7C9E8A";
                  }}
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
                </a>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

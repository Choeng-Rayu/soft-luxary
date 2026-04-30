"use client";

import { Eye, Rocket, Target } from "lucide-react";

interface CardData {
  number: string;
  icon: React.ReactNode;
  title: string;
  bullets: string[];
}

const cards: CardData[] = [
  {
    number: "02",
    icon: <Eye className="w-6 h-6" />,
    title: "Our Vision",
    bullets: [
      "Become a trusted digital solution provider in Cambodia",
      "Help local businesses adopt modern technology",
      "Support Cambodia's digital economy",
    ],
  },
  {
    number: "03",
    icon: <Rocket className="w-6 h-6" />,
    title: "Our Mission",
    bullets: [
      "Develop affordable and scalable digital solutions",
      "Help SMEs improve efficiency",
      "Build reliable software platforms",
    ],
  },
  {
    number: "04",
    icon: <Target className="w-6 h-6" />,
    title: "Our Goal",
    bullets: [
      "Launch first digital product",
      "Build a strong portfolio",
      "Develop SaaS platforms for Cambodian SMEs",
      "Expand across industries",
    ],
  },
];

export default function VisionMissionGoal() {
  return (
    <section className="w-full py-24 px-6 lg:px-12" style={{ backgroundColor: "#FAF7F2" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Label */}
        <p
          className="text-sm tracking-widest mb-12"
          style={{ color: "#7C9E8A" }}
        >
          02 — VISION
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border transition-all duration-300 hover:shadow-lg"
              style={{
                backgroundColor: "#F2EDE5",
                borderColor: "rgba(124, 158, 138, 0.2)",
              }}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(124, 158, 138, 0.15)",
                    color: "#7C9E8A",
                  }}
                >
                  {card.icon}
                </div>

                {/* Number Badge */}
                <span
                  className="text-xs tracking-wider px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: "rgba(124, 158, 138, 0.1)",
                    color: "#7C9E8A",
                  }}
                >
                  {card.number}
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-2xl mb-4"
                style={{
                  color: "#1C1C1A",
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                {card.title}
              </h3>

              {/* Bullet List */}
              <ul className="space-y-3">
                {card.bullets.map((bullet, bulletIndex) => (
                  <li
                    key={bulletIndex}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                    style={{ color: "#1C1C1A", opacity: 0.85 }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: "#7C9E8A" }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

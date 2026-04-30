"use client";

import { motion, AnimatePresence } from "framer-motion";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";
import Hero from "./sections/Hero";
import About from "./sections/About";
import VisionMissionGoal from "./sections/VisionMissionGoal";
import Timeline from "./sections/Timeline";
import Services from "./sections/Services";
import Team from "./sections/Team";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen bg-[#FAF7F2]"
      >
        {/* Global smooth scroll behavior */}
        <style jsx global>{`
          html {
            scroll-behavior: smooth;
          }
          
          /* Custom scrollbar styling to match design system */
          ::-webkit-scrollbar {
            width: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: #FAF7F2;
          }
          
          ::-webkit-scrollbar-thumb {
            background: rgba(124, 158, 138, 0.3);
            border-radius: 4px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: rgba(124, 158, 138, 0.5);
          }
        `}</style>

        {/* Fixed Navigation */}
        <Navigation />

        {/* Main Content */}
        <main className="relative">
          {/* Hero Section - No ID needed (top of page) */}
          <Hero />

          {/* About Section - #about anchor */}
          <About />

          {/* Vision, Mission, Goal Section */}
          <VisionMissionGoal />

          {/* Timeline Section - #timeline anchor */}
          <Timeline />

          {/* Services Section - #services anchor */}
          <Services />

          {/* Team Section - #team anchor */}
          <Team />

          {/* Contact Section - #contact anchor */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Chat Widget */}
        <ChatWidget />
      </motion.div>
    </AnimatePresence>
  );
}

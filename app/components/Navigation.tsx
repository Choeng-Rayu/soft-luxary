"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface NavLink {
  label: string;
  href: string;
}

interface CTA {
  label: string;
  href: string;
}

interface NavigationData {
  links: NavLink[];
  cta: CTA;
}

const navigationData: NavigationData = {
  links: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Team", href: "#team" },
    { label: "Timeline", href: "#timeline" },
  ],
  cta: {
    label: "Contact Us",
    href: "#contact",
  },
};

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  // Handle scroll for header background and active section
  useEffect(() => {
    const handleScroll = () => {
      // Update header background
      setIsScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = navigationData.links.map((link) => link.href.replace("#", ""));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setIsMobileMenuOpen(false);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? "bg-[#FAF7F2]/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(28,28,26,0.05)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="font-serif text-2xl font-medium tracking-tight text-[#1C1C1A] transition-colors duration-300 hover:text-[#7C9E8A]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              TomNerb
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:gap-10">
              <ul className="flex items-center gap-8">
                {navigationData.links.map((link) => {
                  const sectionId = link.href.replace("#", "");
                  const isActive = activeSection === sectionId;

                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`relative font-sans text-sm font-medium tracking-wide transition-all duration-300 ${
                          isActive
                            ? "text-[#1C1C1A]"
                            : "text-[#6B6860] hover:text-[#1C1C1A]"
                        }`}
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {link.label}
                        {isActive && (
                          <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-100 rounded-full bg-[#7C9E8A] transition-transform duration-300" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* CTA Button */}
              <a
                href={navigationData.cta.href}
                onClick={(e) => handleNavClick(e, navigationData.cta.href)}
                className="relative overflow-hidden rounded-[999px] bg-[#7C9E8A] px-6 py-3 font-sans text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-[#6B8E7A] hover:shadow-md active:scale-95"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <span className="relative z-10">{navigationData.cta.label}</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={`h-[2px] w-6 rounded-full bg-[#1C1C1A] transition-all duration-300 ${
                  isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-6 rounded-full bg-[#1C1C1A] transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-6 rounded-full bg-[#1C1C1A] transition-all duration-300 ${
                  isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#1C1C1A]/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={`fixed right-0 top-0 z-40 h-full w-[280px] transform bg-[#FAF7F2] shadow-2xl transition-transform duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-end px-6">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex h-10 w-10 items-center justify-center"
            aria-label="Close menu"
          >
            <svg
              className="h-6 w-6 text-[#1C1C1A]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="px-6 py-8">
          <ul className="flex flex-col gap-6">
            {navigationData.links.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`block font-sans text-lg font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-[#1C1C1A]"
                        : "text-[#6B6860] hover:text-[#1C1C1A]"
                    }`}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-10">
            <a
              href={navigationData.cta.href}
              onClick={(e) => handleNavClick(e, navigationData.cta.href)}
              className="block w-full rounded-[999px] bg-[#7C9E8A] px-6 py-4 text-center font-sans text-sm font-medium text-white transition-all duration-300 hover:bg-[#6B8E7A] active:scale-95"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {navigationData.cta.label}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

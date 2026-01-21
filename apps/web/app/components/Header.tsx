"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@repo/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";
import MotionFade from "./animations/MotionFade";

interface NavItem {
  key: string;
  href: string;
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { t } = useLanguage();

  const navItems = useMemo(
    (): NavItem[] => [
      { key: "nav.home", href: "#home" },
      { key: "nav.about", href: "#about" },
      { key: "nav.projects", href: "#projects" },
      { key: "nav.skills", href: "#skills" },
      { key: "nav.contact", href: "#contact" },
    ],
    [],
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.href.substring(1));
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  const scrollToSection = (href: string) => {
    const sectionId = href.substring(1);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Saltar al contenido principal
      </a>

      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-ring/20 shadow-lg glass-light"
            : "bg-transparent"
        }`}
      >
        <nav className="container-max px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <MotionFade>
              <a
                href="#home"
                className="flex items-center space-x-2 text-foreground hover:text-violet-400 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#home");
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-violet-500 to-teal-500 flex items-center justify-center border-glow">
                  <span className="text-white font-bold text-sm">RC</span>
                </div>
                <span className="font-semibold text-lg">Robert Claros</span>
              </a>
            </MotionFade>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <MotionFade delay={0.1}>
                <ul className="flex space-x-8">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.href);
                        }}
                        className={`text-sm font-medium transition-colors ${
                          activeSection === item.href.substring(1)
                            ? "text-violet-600 dark:text-violet-400"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {t(item.key)}
                      </a>
                    </li>
                  ))}
                </ul>
              </MotionFade>

              <div className="flex items-center justify-center gap-4">
                <MotionFade delay={0.2}>
                  <ThemeToggle />
                </MotionFade>
                <MotionFade delay={0.2}>
                  <LanguageToggle />
                </MotionFade>
                <MotionFade delay={0.2}>
                  <Button size="sm" onClick={() => scrollToSection("#contact")}>
                    {t("nav.contactar")}
                  </Button>
                </MotionFade>
              </div>
            </div>

            {/* Mobile menu button */}
            <MotionFade delay={0.3} className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-muted-foreground hover:text-foreground"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </Button>
            </MotionFade>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <MotionFade className="md:hidden mt-4">
              <div className="glass-effect rounded-lg p-4 space-y-3">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === item.href.substring(1)
                        ? "bg-violet-600/20 text-violet-600 dark:text-violet-400"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    }`}
                  >
                    {t(item.key)}
                  </a>
                ))}
                <div className="flex items-center justify-between pt-2">
                  <LanguageToggle />
                  <ThemeToggle />
                  <Button
                    className="flex-1 ml-4"
                    size="sm"
                    onClick={() => scrollToSection("#contact")}
                  >
                    {t("nav.contactar")}
                  </Button>
                </div>
              </div>
            </MotionFade>
          )}
        </nav>
      </header>
    </>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@repo/ui/button";
import { useLanguage } from "./LanguageProvider";
import MotionFade from "./animations/MotionFade";

export default function HeroSection() {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/20 via-background to-background"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-600/10 rounded-full filter blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container-max relative z-10">
        <div className="text-center space-y-8 max-w-5xl">
          <MotionFade>
            <div className="space-y-4">
              <p className="text-lg md:text-xl text-violet-400 font-medium tracking-wider uppercase">
                {t("hero.greeting")}
              </p>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
                <span className="gradient-text">Robert Claros</span>
              </h1>
              <p className="text-2xl md:text-3xl text-slate-300 font-light">
                {t("hero.title")}
              </p>
            </div>
          </MotionFade>

          <MotionFade delay={0.2}>
            <p className="text-lg md:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed">
              {t("hero.description")}
            </p>
          </MotionFade>

          <MotionFade delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div
                className="group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <Button
                  size="lg"
                  className="group"
                  onClick={() => scrollToSection("projects")}
                >
                  {t("hero.viewProjects")}
                  <motion.svg
                    className="w-5 h-5 ml-2"
                    initial={{ x: 0 }}
                    animate={{ x: isHovered ? 5 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </motion.svg>
                </Button>
              </div>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("contact")}
              >
                {t("hero.contactMe")}
              </Button>
            </div>
          </MotionFade>

          <MotionFade delay={0.6}>
            <div className="flex justify-center gap-6 text-slate-700 flex-wrap max-w-2xl mx-auto">
              {[
                "React",
                "Next.js",
                "NestJS",
                "Node.js",
                "TypeScript",
                "n8n",
                "Docker",
                "AWS",
              ].map((tech) => (
                <div key={tech} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
                  <span className="text-sm font-medium">{tech}</span>
                </div>
              ))}
            </div>
          </MotionFade>

          <MotionFade delay={0.8}>
            <div className="flex justify-center">
              <motion.div
                className="text-slate-800 cursor-pointer"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                onClick={() => scrollToSection("about")}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </motion.div>
            </div>
          </MotionFade>
        </div>
      </div>
    </section>
  );
}

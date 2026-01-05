"use client";

import { Button } from "@repo/ui/button";
import { useLanguage } from "./LanguageProvider";
import MotionFade from "./animations/MotionFade";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/robertclaros",
    icon: "🐙",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/robertclaros",
    icon: "💼",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/robertclaros",
    icon: "🐦",
  },
  {
    name: "Email",
    href: "mailto:robert.isaias.claros@gmail.com",
    icon: "📧",
  },
];

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container-max px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About */}
          <MotionFade>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">RC</span>
                </div>
                <span className="font-semibold text-lg text-foreground">
                  Robert Claros
                </span>
              </div>
              <p className="text-slate-700 text-sm">
                Software Engineer passionate about building exceptional web
                experiences with modern technologies.
              </p>
            </div>
          </MotionFade>

          {/* Quick Links */}
          <MotionFade delay={0.1}>
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">
                {t("footer.quickLinks")}
              </h3>
              <ul className="space-y-2">
                {[
                  {
                    label: t("nav.about"),
                    href: "#about",
                  },
                  {
                    label: t("nav.projects"),
                    href: "#projects",
                  },
                  {
                    label: t("nav.skills"),
                    href: "#skills",
                  },
                  {
                    label: t("nav.contact"),
                    href: "#contact",
                  },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(
                          link.href.substring(1),
                        );
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="text-gray-900 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </MotionFade>

          {/* Connect */}
          <MotionFade delay={0.2}>
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Connect</h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-700 hover:text-foreground text-sm transition-colors group"
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform">
                      {link.icon}
                    </span>
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </MotionFade>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <MotionFade delay={0.3}>
              <p className="text-slate-700 text-sm">
                © {currentYear} Robert Claros. {t("footer.builtWith")} Next.js,
                TypeScript,
                {t("footer.and")} Tailwind CSS.
              </p>
            </MotionFade>

            <MotionFade delay={0.4}>
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={scrollToTop}
                  className="text-gray-900 hover:text-white"
                >
                  Back to Top ↑
                </Button>
              </div>
            </MotionFade>
          </div>
        </div>
      </div>
    </footer>
  );
}

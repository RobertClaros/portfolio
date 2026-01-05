"use client";

import { motion } from "framer-motion";
import { Badge } from "@repo/ui/badge";
import { useLanguage } from "./LanguageProvider";
import MotionFade from "./animations/MotionFade";

interface Skill {
  name: string;
  level: number;
  category: "frontend" | "backend" | "ai" | "tools" | "other";
  color: string;
}

const skills: Skill[] = [
  // Frontend
  {
    name: "React",
    level: 90,
    category: "frontend",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Next.js",
    level: 88,
    category: "frontend",
    color: "from-gray-700 to-gray-900",
  },
  {
    name: "TypeScript",
    level: 85,
    category: "frontend",
    color: "from-blue-600 to-indigo-600",
  },
  {
    name: "Tailwind CSS",
    level: 87,
    category: "frontend",
    color: "from-teal-500 to-cyan-600",
  },
  {
    name: "Redux Toolkit",
    level: 80,
    category: "frontend",
    color: "from-purple-500 to-pink-500",
  },

  // Backend
  {
    name: "Node.js",
    level: 85,
    category: "backend",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "NestJS",
    level: 82,
    category: "backend",
    color: "from-red-600 to-pink-700",
  },
  {
    name: "Express.js",
    level: 80,
    category: "backend",
    color: "from-gray-600 to-gray-800",
  },
  {
    name: "PostgreSQL",
    level: 78,
    category: "backend",
    color: "from-blue-600 to-blue-800",
  },
  {
    name: "MongoDB",
    level: 75,
    category: "backend",
    color: "from-green-600 to-emerald-700",
  },

  // AI & Automation
  {
    name: "n8n",
    level: 85,
    category: "ai",
    color: "from-red-500 to-orange-500",
  },
  {
    name: "AI Agents",
    level: 75,
    category: "ai",
    color: "from-purple-500 to-indigo-500",
  },
  {
    name: "WhatsApp API",
    level: 70,
    category: "ai",
    color: "from-green-500 to-teal-500",
  },

  // Tools & DevOps
  {
    name: "Docker",
    level: 75,
    category: "tools",
    color: "from-blue-400 to-cyan-500",
  },
  {
    name: "Git/GitHub/GitLab",
    level: 88,
    category: "tools",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "AWS",
    level: 70,
    category: "tools",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "Linux (Ubuntu)",
    level: 80,
    category: "tools",
    color: "from-gray-600 to-orange-600",
  },

  // Other Languages
  {
    name: "Java",
    level: 75,
    category: "other",
    color: "from-red-500 to-orange-500",
  },
  {
    name: "Spring Boot",
    level: 70,
    category: "other",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "JavaScript",
    level: 90,
    category: "other",
    color: "from-yellow-500 to-orange-500",
  },
];

export default function SkillsSection() {
  const { t } = useLanguage();

  const categories: Record<string, string> = {
    frontend: t("skills.frontend"),
    backend: t("skills.backend"),
    ai: t("skills.ai"),
    tools: t("skills.devops"),
    other: t("skills.other"),
  };
  const groupedSkills = Object.entries(
    skills.reduce(
      (acc, skill) => {
        if (!acc[skill.category]) {
          acc[skill.category] = [];
        }
        acc[skill.category]!.push(skill);
        return acc;
      },
      {} as Record<string, Skill[]>,
    ),
  );

  return (
    <section id="skills" className="section-padding bg-gray-900/30">
      <div className="container-max">
        <MotionFade>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              {t("skills.title")}
            </h2>
            <p className="text-lg text-gray-900 max-w-2xl mx-auto">
              {t("skills.subtitle")}
            </p>
          </div>
        </MotionFade>

        <div className="grid lg:grid-cols-2 gap-12">
          {groupedSkills.map(([category, categorySkills], categoryIndex) => (
            <MotionFade key={category} delay={categoryIndex * 0.1}>
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-2xl font-semibold text-white">
                    {categories[category as keyof typeof categories]}
                  </h3>
                  <Badge variant="primary">
                    {categorySkills.length} technologies
                  </Badge>
                </div>

                <div className="space-y-4">
                  {categorySkills.map((skill, index) => (
                    <MotionFade
                      key={skill.name}
                      delay={categoryIndex * 0.1 + index * 0.05}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-white">
                            {skill.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-900">
                              {skill.level}%
                            </span>
                            <div
                              className="w-2 h-2 rounded-full bg-gradient-to-r opacity-60"
                              style={{
                                backgroundImage: `linear-gradient(to right, ${skill.color.split(" ").join(", ")})`,
                              }}
                            />
                          </div>
                        </div>

                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${skill.color} relative`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                              duration: 1,
                              delay: categoryIndex * 0.1 + index * 0.05,
                              ease: "easeOut",
                            }}
                          >
                            <div className="absolute inset-0 bg-white/20 animate-pulse" />
                          </motion.div>
                        </div>
                      </div>
                    </MotionFade>
                  ))}
                </div>
              </div>
            </MotionFade>
          ))}
        </div>

        <MotionFade delay={0.5}>
          <div className="text-center mt-12">
            <p className="text-gray-900 mb-6">
              Always learning and exploring new technologies
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {["FastAPI", "GraphQL", "Redis", "Kubernetes", "Rust"].map(
                (tech) => (
                  <Badge key={tech} variant="secondary" className="opacity-60">
                    {tech}
                  </Badge>
                ),
              )}
            </div>
          </div>
        </MotionFade>
      </div>
    </section>
  );
}

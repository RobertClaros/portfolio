"use client";

import Image from "next/image";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { useLanguage } from "./LanguageProvider";
import MotionFade from "./animations/MotionFade";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

const getProjects = (language: "es" | "en"): Project[] => [
  {
    title:
      language === "es"
        ? "VENUS - Ecosistema IA Autohospedado"
        : "VENUS - Self-Hosted AI Ecosystem",
    description:
      language === "es"
        ? "Infraestructura Multitenant autohospedada de última generación con Ubuntu Server, Docker y CasaOS. Sistema centralizado que automatiza procesos empresariales mediante n8n, Agentes de IA inteligentes y túneles seguros Cloudflare. Alimenta aplicaciones críticas como Audio Pro (https://audiopro.robertclaros.com/) con arquitectura escalable y despliegue modular garantizando alta disponibilidad y gestión centralizada de múltiples servicios."
        : "Next-generation self-hosted Multitenant infrastructure with Ubuntu Server, Docker and CasaOS. Centralized system that automates business processes through n8n, intelligent AI Agents and secure Cloudflare tunnels. Powers critical applications like Audio Pro (https://audiopro.robertclaros.com/) with scalable architecture and modular deployment ensuring high availability and centralized management of multiple services.",
    image: "/agent-no-bg.png",
    technologies: [
      "Ubuntu Server",
      "Docker",
      "CasaOS",
      "n8n",
      "AI Agents",
      "Cloudflare",
      "Node.js",
      "Multitenant",
    ],
    featured: true,
  },
  {
    title:
      language === "es"
        ? "Audio Pro - Gestión de Servicios de Audio"
        : "Audio Pro - Audio Services Management",
    description:
      language === "es"
        ? "Plataforma integral para la gestión de servicios de audio car e instalaciones profesionales. Tenant desplegado sobre infraestructura VENUS, demostrando capacidad de implementación modular con sistema completo para administración de clientes y agendamiento de servicios."
        : "Comprehensive platform for car audio services management and professional installations. Tenant deployed on VENUS infrastructure, demonstrating modular deployment capability with complete system for client administration and service scheduling.",
    image: "/unnamed.jpg",
    demoUrl: "https://audiopro.robertclaros.com/",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Docker",
      "Express.js",
      "JWT",
    ],
  },
  {
    title:
      language === "es"
        ? "JalaSoft - Plataforma de Mantenimiento y Alquiler"
        : "JalaSoft - Maintenance & Rental Platform",
    description:
      language === "es"
        ? "Plataforma modular basada en microservicios para gestionar órdenes de trabajo de mantenimiento, inventario y alquileres de venues. Features gestión de estado Redux Toolkit y despliegue AWS con PostgreSQL."
        : "Modular, microservices-based platform for managing maintenance work orders, inventory, and venue rentals. Features Redux Toolkit state management and AWS deployment with PostgreSQL.",
    image: "/agent.jpg",
    technologies: [
      "Next.js",
      "React",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "AWS",
      "Redux Toolkit",
    ],
  },
];

export default function ProjectGrid() {
  const { t, language } = useLanguage();

  const projects = getProjects(language);

  const openChat = () => {
    if (typeof window !== "undefined" && window.n8nChatInstance) {
      window.n8nChatInstance.open();
    }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <MotionFade>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text text-title">
              {t("projects.title")}
            </h2>
            <p className="text-lg max-w-2xl mx-auto text-description">
              {t("projects.subtitle")}
            </p>
          </div>
        </MotionFade>

        <div className="space-y-16 mb-16">
          {projects.map((project, index) => (
            <MotionFade key={project.title} delay={index * 0.15}>
              <div
                className={`max-w-4xl mx-auto p-8 project-card ${
                  project.title.includes("VENUS") ? "project-venus" : ""
                }`}
              >
                <div className="text-center mb-8">
                  {project.featured && (
                    <Badge variant="primary" className="mb-4 bg-violet-600/90">
                      ⭐{" "}
                      {language === "es"
                        ? "Proyecto Destacado"
                        : "Featured Project"}
                    </Badge>
                  )}
                  <h3
                    className={`text-3xl md:text-4xl font-semibold mb-6 transition-all duration-300 ${
                      project.title.includes("VENUS")
                        ? "text-zinc-100 hover:text-cyan-300"
                        : "text-zinc-200 hover:text-cyan-400"
                    } tracking-tight`}
                  >
                    {project.title}
                  </h3>
                </div>

                <p
                  className={`text-lg leading-relaxed text-center mb-8 ${
                    project.title.includes("VENUS")
                      ? "text-zinc-300"
                      : "text-zinc-400"
                  } text-description`}
                >
                  {project.description}
                </p>

                <div className="space-y-6">
                  <div className="text-center">
                    <p className="text-sm mb-4 text-subtitle">
                      {t("projects.technologies")}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="badge-tech"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {project.title.includes("VENUS") ? (
                      <>
                        <Button
                          size="lg"
                          onClick={openChat}
                          className="flex-1 sm:flex-initial btn-venus"
                        >
                          🚀{" "}
                          {language === "es"
                            ? "Explorar VENUS"
                            : "Explore VENUS"}
                        </Button>
                        <Button
                          size="lg"
                          onClick={() =>
                            window.open(
                              "https://audiopro.robertclaros.com/",
                              "_blank",
                            )
                          }
                          className="flex-1 sm:flex-initial btn-glass"
                        >
                          🔗{" "}
                          {language === "es"
                            ? "Ver Tenant Activo"
                            : "View Live Tenant"}
                        </Button>
                      </>
                    ) : project.demoUrl ? (
                      <Button
                        size="lg"
                        onClick={() => window.open(project.demoUrl, "_blank")}
                        className="flex-1 sm:flex-initial btn-glass"
                      >
                        🔗 {language === "es" ? "Ver Tenant" : "View Tenant"}
                      </Button>
                    ) : (
                      <Button
                        size="lg"
                        onClick={openChat}
                        className="flex-1 sm:flex-initial btn-glass"
                      >
                        🏗️ {language === "es" ? "Arquitectura" : "Architecture"}
                      </Button>
                    )}
                    <Button
                      size="lg"
                      variant="ghost"
                      onClick={openChat}
                      className="flex-1 sm:flex-initial"
                    >
                      🤖 {language === "es" ? "Asistente IA" : "AI Assistant"}
                    </Button>
                  </div>
                </div>

                {/* Divider between projects */}
                {index < projects.length - 1 && (
                  <div className="mt-16 flex justify-center">
                    <div className="w-24 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
                  </div>
                )}
              </div>
            </MotionFade>
          ))}
        </div>

        <MotionFade delay={0.5}>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-violet-900/30 via-purple-900/20 to-teal-900/30 backdrop-blur-sm border border-violet-600/20">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-teal-600/10"></div>
            <div className="relative p-12">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="text-left max-w-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-violet-600/20 rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-violet-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        />
                      </svg>
                    </div>
                    <Badge
                      variant="primary"
                      className="bg-violet-600/90 text-white border-violet-500"
                    >
                      {language === "es" ? "Potenciado por IA" : "AI Powered"}
                    </Badge>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                    {language === "es"
                      ? "Conoce tu Asistente IA"
                      : "Meet Your AI Assistant"}
                  </h3>
                  <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                    {language === "es"
                      ? "¿Tienes preguntas sobre mis proyectos, quieres discutir colaboraciones potenciales o necesitas conocimientos técnicos? Mi asistente IA está entrenado con todo mi portafolio y puede proporcionar información detallada sobre mi trabajo, tecnologías y experiencia."
                      : "Have questions about my projects, want to discuss potential collaborations, or need technical insights? My AI assistant is trained on my entire portfolio and can provide detailed information about my work, technologies, and experience."}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      onClick={openChat}
                      size="lg"
                      className="group bg-violet-600 hover:bg-violet-700 text-white border-violet-600"
                    >
                      <span>
                        {language === "es"
                          ? "Iniciar Conversación"
                          : "Start Conversation"}
                      </span>
                      <svg
                        className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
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
                      </svg>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={openChat}
                      className="border-violet-400/30 text-violet-400 hover:bg-violet-400/10"
                    >
                      {language === "es" ? "Más Información" : "Learn More"}
                    </Button>
                  </div>
                </div>
                <div className="lg:w-96">
                  <Image
                    src="/agent.jpg"
                    alt={
                      language === "es"
                        ? "Asistente IA virtual"
                        : "Virtual AI assistant"
                    }
                    width={384}
                    height={256}
                    className="rounded-2xl shadow-2xl"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </MotionFade>
      </div>
    </section>
  );
}

"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type Language = "es" | "en";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre Mí",
      projects: "Proyectos",
      skills: "Habilidades",
      contact: "Contacto",
      contactar: "Contactar",
    },
    hero: {
      greeting: "¡Hola! Soy",
      title: "Desarrollador Full Stack | Entusiasta de IA y Automatización",
      description:
        "Desarrollador Full Stack con sólida experiencia en construcción de aplicaciones web modulares, escalables y de alto rendimiento usando React, Next.js, NestJS y Node.js. Especializado en integración de IA y automatización de flujos de trabajo con experiencia práctica en despliegue de infraestructura autohospedada.",
      viewProjects: "Ver Proyectos",
      contactMe: "Contactar",
    },
    about: {
      title: "Sobre Mí",
      subtitle: "Desarrollador con Pasión por la Innovación",
      description1:
        "Soy un desarrollador Full Stack especializado en crear aplicaciones web modernas y escalables. Mi experiencia abarca desde el frontend interactivo con React y Next.js hasta el backend robusto con Node.js y NestJS.",
      description2:
        "Mi enfoque se centra en escribir código limpio, mantenible y eficiente. Me apasiona implementar las mejores prácticas de desarrollo y mantenerme actualizado con las últimas tecnologías y tendencias de la industria.",
      storyTitle: "Mi Historia",
      storyPara1:
        "Soy un ingeniero de software apasionado especializado en desarrollo frontend con una sólida base en tecnologías full-stack. Mi viaje en tecnología comenzó con curiosidad sobre cómo funcionan las cosas en la web, lo que evolucionó en una carrera enfocada en crear experiencias de usuario excepcionales.",
      storyPara2:
        "Me encanta trabajar con frameworks JavaScript modernos, particularmente React y Next.js, y siempre estoy explorando nuevas tecnologías para mejorar mi oficio. Mi enfoque se centra en escribir código limpio y mantenible.",
      experience: "Años de Experiencia",
      projects: "Proyectos Completados",
      technologies: "Tecnologías Dominadas",
      workExperience: "Experiencia Laboral",
    },
    skills: {
      title: "Habilidades",
      subtitle: "Tecnologías que Domino",
      frontend: "Frontend",
      backend: "Backend",
      database: "Base de Datos",
      devops: "DevOps y Herramientas",
      ai: "IA y Automatización",
    },
    projects: {
      title: "Proyectos",
      subtitle: "Mis Trabajos Recientes",
      featured: "Proyecto Destacado",
      viewProject: "Ver Proyecto",
      viewDemo: "Ver Demo",
      aiAssistant: "Asistente IA",
      technologies: "Tecnologías",
      aiPowered: "Potenciado por IA",
      venus: {
        title: "VENUS - Ecosistema IA Autohospedado",
        description:
          "Infraestructura autohospedada completa con Ubuntu Server, CasaOS, flujos n8n con Agentes IA, y Túneles Cloudflare para acceso externo seguro. Automatiza consultas profesionales y programación de reuniones.",
      },
      jalasoft: {
        title: "JalaSoft - Plataforma de Mantenimiento y Alquiler",
        description:
          "Plataforma modular basada en microservicios para gestionar órdenes de trabajo de mantenimiento, inventario y alquileres de venues. Features gestión de estado Redux Toolkit y despliegue AWS con PostgreSQL.",
      },
    },
    contact: {
      title: "Contacto",
      subtitle: "Conectemos",
      description:
        "¿Interesado en desarrollo full-stack, automatización con IA o soluciones web innovadoras? Hablemos de cómo puedo ayudar a dar vida a tus ideas con tecnologías modernas y mejores prácticas.",
      responseTime: "Tiempo de Respuesta",
      form: {
        title: "Envíame un Mensaje",
        name: "Nombre",
        email: "Email",
        subject: "Asunto",
        message: "Mensaje",
        send: "Enviar Mensaje",
        namePlaceholder: "Tu nombre",
        emailPlaceholder: "Tu email",
        subjectPlaceholder: "Asunto del mensaje",
        messagePlaceholder: "Tu mensaje...",
        sending: "Enviando...",
        sent: "Mensaje enviado con exito!",
        error: "Error al enviar el mensaje. Intentalo de nuevo.",
      },
      responseTimes: {
        email: "Dentro de 24 horas",
        linkedin: "Dentro de 48 horas",
        projects: "Dentro de 3 días",
      },
      methods: {
        email: "Email",
        linkedin: "LinkedIn",
        github: "GitHub",
      },
      social: "Redes Sociales",
      emailMe: "Envíame un email",
    },
    footer: {
      rights: "Todos los derechos reservados",
      builtWith: "Construido con",
      and: "y",
      quickLinks: "Enlaces Rápidos",
    },
    common: {
      loading: "Cargando...",
      changeLanguage: "Cambiar idioma",
      changeTheme: "Cambiar tema",
      years: "años",
      learnMore: "Saber más",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      contactar: "Contact Me",
    },
    hero: {
      greeting: "Hi! I'm",
      title: "Full Stack Developer | AI & Automation Enthusiast",
      description:
        "Full Stack Developer with solid experience in building modular, scalable, and high-performance web applications using React, Next.js, NestJS, and Node.js. Specialized in AI integration and workflow automation with hands-on experience deploying self-hosted infrastructure.",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
    },
    about: {
      title: "About Me",
      subtitle: "Developer with a Passion for Innovation",
      description1:
        "I'm a Full Stack Developer specializing in creating modern and scalable web applications. My experience spans from interactive frontend with React and Next.js to robust backend with Node.js and NestJS.",
      description2:
        "My focus is on writing clean, maintainable, and efficient code. I'm passionate about implementing development best practices and staying updated with latest technologies and industry trends.",
      storyTitle: "My Story",
      storyPara1:
        "I'm a passionate software engineer specializing in frontend development with a strong foundation in full-stack technologies. My journey in tech began with a curiosity about how things work on web, which evolved into a career focused on creating exceptional user experiences.",
      storyPara2:
        "I love working with modern JavaScript frameworks, particularly React and Next.js, and I'm always exploring new technologies to improve my craft. My approach focuses on writing clean and maintainable code.",
      experience: "Years of Experience",
      projects: "Completed Projects",
      technologies: "Mastered Technologies",
      workExperience: "Work Experience",
    },
    skills: {
      title: "Skills",
      subtitle: "Technologies I Master",
      frontend: "Frontend",
      backend: "Backend",
      database: "Database",
      devops: "DevOps & Tools",
      ai: "AI & Automation",
    },
    projects: {
      title: "Projects",
      subtitle: "My Recent Work",
      featured: "Featured Project",
      viewProject: "View Project",
      viewDemo: "View Demo",
      aiAssistant: "AI Assistant",
      technologies: "Technologies",
      aiPowered: "AI Powered",
      venus: {
        title: "VENUS - Self-Hosted AI Ecosystem",
        description:
          "Complete self-hosted infrastructure with Ubuntu Server, CasaOS, n8n workflows with AI Agents, and Cloudflare Tunnels for secure external access. Automates professional inquiries and meeting scheduling.",
      },
      jalasoft: {
        title: "JalaSoft - Maintenance & Rental Platform",
        description:
          "Modular, microservices-based platform for managing maintenance work orders, inventory, and venue rentals. Features Redux Toolkit state management and AWS deployment with PostgreSQL.",
      },
    },
    contact: {
      title: "Contact",
      subtitle: "Let's Connect",
      description:
        "Interested in full-stack development, AI automation, or innovative web solutions? Let's discuss how I can help bring your ideas to life with modern technologies and best practices.",
      responseTime: "Response Time",
      form: {
        title: "Send Me a Message",
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        send: "Send Message",
        namePlaceholder: "Your name",
        emailPlaceholder: "Your email",
        subjectPlaceholder: "Message subject",
        messagePlaceholder: "Your message...",
        sending: "Sending...",
        sent: "Message sent successfully!",
        error: "Error sending message. Please try again.",
      },
      responseTimes: {
        email: "Within 24 hours",
        linkedin: "Within 48 hours",
        projects: "Within 3 days",
      },
      methods: {
        email: "Email",
        linkedin: "LinkedIn",
        github: "GitHub",
      },
      social: "Social Media",
      emailMe: "Email me",
    },
    footer: {
      rights: "All rights reserved",
      builtWith: "Built with",
      and: "and",
      quickLinks: "Quick Links",
    },
    common: {
      loading: "Loading...",
      changeLanguage: "Change language",
      changeTheme: "Change theme",
      years: "years",
      learnMore: "Learn more",
    },
  },
};

type LanguageProviderProps = {
  children: ReactNode;
};

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>("es");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-language");
    if (saved === "es" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("portfolio-language", lang);
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: unknown = translations[language];

    for (const k of keys) {
      value = (value as Record<string, unknown>)?.[k];
    }

    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

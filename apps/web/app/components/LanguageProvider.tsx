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
        "Desarrollador Full Stack Developer e Ingeniero con sólida experiencia construyendo aplicaciones modulares, escalables y de alto rendimiento usando React 19, Next.js 15 y Node.js. Especializado en arquitecturas Monorepo (Turbo) modernas, integración de Agentes de IA y automatización avanzada de flujos de trabajo con n8n.",
      viewProjects: "Ver Proyectos",
      contactMe: "Contactar",
    },
    about: {
      title: "Sobre Mí",
      subtitle: "Desarrollador con Pasión por la Innovación",
      description1:
        "Soy un Desarrollador Full Stack Developer e Ingeniero con sólida experiencia construyendo aplicaciones modulares, escalables y de alto rendimiento usando React 19, Next.js 15 y Node.js.",
      description2:
        "Me especializo en arquitecturas Monorepo (Turbo) modernas, integración de Agentes de IA y automatización avanzada de flujos de trabajo con n8n. Soy experto en el despliegue de infraestructura autohospedada (Linux/CasaOS), diseño de APIs robustas y gestión de estados complejos con Zustand y Redux Toolkit.",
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
        "Full Stack Developer and Engineer with solid experience building modular, scalable, and high-performance applications using React 19, Next.js 15, and Node.js. Specialized in modern Monorepo (Turbo) architectures, AI Agent integration, and advanced workflow automation with n8n.",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
    },
    about: {
      title: "About Me",
      subtitle: "Developer with a Passion for Innovation",
      description1:
        "I am a Full Stack Developer and Engineer with solid experience building modular, scalable, and high-performance applications using React 19, Next.js 15, and Node.js.",
      description2:
        "I specialize in modern Monorepo (Turbo) architectures, AI Agent integration, and advanced workflow automation with n8n. Expert in deploying self-hosted infrastructure (Linux/CasaOS), designing robust APIs, and managing complex states with Zustand and Redux Toolkit.",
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

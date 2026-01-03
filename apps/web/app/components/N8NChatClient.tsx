"use client";

import { useEffect, useRef } from "react";
import "@n8n/chat/style.css";
import { createChat } from "@n8n/chat";

export default function N8NChatClient() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    createChat({
      webhookUrl:
        "https://agent.robertclaros.com/webhook/0027b89c-c6b6-4471-a0be-78535daf5142/chat",
      mode: "window",
      showWelcomeScreen: false,
      loadPreviousSession: true,
      defaultLanguage: "en",
      initialMessages: [
        "👋 ¡Hola! Soy Robert Claros.",
        "Bienvenido a mi portafolio. ¿Te gustaría conocer mis proyectos o agendar una reunión conmigo?",
      ],
      i18n: {
        en: {
          title: "Asistente de Portafolio",
          subtitle:
            "Consulta sobre experiencia, proyectos y habilidades de Robert Claros.",
          footer: "",
          getStarted: "Iniciar conversación",
          inputPlaceholder: "Escribe tu consulta técnica o profesional...",
          closeButtonTooltip: "Cerrar chat",
        },
      },
      theme: {
        colorPrimary: "#3b82f6",
        colorText: "#ffffff",
        colorBackground: "#000000",
        borderRadius: "12px",
        fontFamily: "Inter, sans-serif",
      },
    });
  }, []);

  return null;
}

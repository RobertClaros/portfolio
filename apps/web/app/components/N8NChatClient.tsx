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
        "👋 Hi! I'm Robert Claros.",
        "Welcome to my portfolio. Would you like to know about my projects or schedule a meeting with me?",
      ],
      i18n: {
        en: {
          title: "Portfolio Assistant",
          subtitle:
            "Ask about Robert Claros' experience, projects, and skills.",
          footer: "",
          getStarted: "Start Conversation",
          inputPlaceholder: "Type your technical or professional query...",
          closeButtonTooltip: "Close chat",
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

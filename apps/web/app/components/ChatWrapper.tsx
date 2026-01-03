// components/ChatWrapper.tsx
"use client";

import dynamic from "next/dynamic";

// Importamos el chat dinámicamente solo en cliente
const N8NChatClient = dynamic(() => import("./N8NChatClient"), { ssr: false });

export default function ChatWrapper() {
  return <N8NChatClient />;
}

"use client";

import Image from "next/image";

export default function ProjectGrid() {
  const openChat = () => {
    if (typeof window !== "undefined" && window.n8nChatInstance) {
      window.n8nChatInstance.open();
    }
  };

  return (
    <div className="flex justify-center mt-12 w-full">
      <button
        onClick={openChat}
        className="group flex flex-col items-center p-4 rounded-lg bg-gray-900 hover:bg-gray-800 transition duration-300"
      >
        <Image src="/agent-no-bg.png" width={128} height={128} alt="AI" />
        <h2 className="mb-1 text-2xl font-semibold text-blue-400 group-hover:text-blue-300">
          AI Agent →
        </h2>
        <p className="text-sm text-gray-400 group-hover:text-gray-300">
          Interact with my smart assistant.
        </p>
      </button>
    </div>
  );
}

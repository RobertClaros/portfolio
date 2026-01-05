declare global {
  interface Window {
    n8nChatInstance?: {
      open: () => void;
      close: () => void;
      isOpen: () => boolean;
    };
    n8nChatLoaded?: boolean;
    WebChat?: {
      create: (options: Record<string, unknown>) => Promise<void>;
    };
  }
}

export {};

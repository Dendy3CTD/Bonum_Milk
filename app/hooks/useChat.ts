"use client";

import { useState, useEffect, useCallback } from "react";
import { DEFAULT_CHAT_MESSAGES, type ChatMessage } from "../lib/chatTypes";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(DEFAULT_CHAT_MESSAGES);

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/chat", { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as ChatMessage[];
        if (Array.isArray(data)) setMessages(data);
      } catch { /* keep default messages */ }
    })();

    const eventSource = new EventSource("/api/chat/stream");
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as ChatMessage[];
        if (Array.isArray(data)) setMessages(data);
      } catch { /* ignore malformed */ }
    };

    return () => eventSource.close();
  }, []);

  const sendMessage = useCallback(async (from: string, text: string) => {
    if (!text.trim()) return;
    try {
      await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, text }),
      });
    } catch { /* ignore send errors */ }
  }, []);

  const clearChat = useCallback(async () => {
    setMessages([]);
    try {
      await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "clear" }),
      });
    } catch { /* ignore */ }
  }, []);

  return { messages, sendMessage, clearChat };
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { DEFAULT_FEEDBACK, type FeedbackMessage } from "../lib/feedbackTypes";

export function useFeedback() {
  const [messages, setMessages] = useState<FeedbackMessage[]>(DEFAULT_FEEDBACK);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/feedback", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as FeedbackMessage[];
          if (Array.isArray(data)) setMessages(data);
        }
      } catch { /* keep default */ }
    })();

    const es = new EventSource("/api/feedback/stream");
    es.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data) as FeedbackMessage[];
        if (Array.isArray(data)) setMessages(data);
      } catch { /* ignore */ }
    };
    return () => es.close();
  }, []);

  const send = useCallback(async (name: string, text: string) => {
    if (!text.trim()) return;
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, text }),
      });
    } catch { /* ignore */ }
  }, []);

  const clear = useCallback(async () => {
    setMessages([]);
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "clear" }),
      });
    } catch { /* ignore */ }
  }, []);

  return { messages, send, clear };
}

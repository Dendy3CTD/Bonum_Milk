"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "../hooks/useChat";
import type { ChatMessage } from "../lib/chatTypes";

// Цвет и метка для каждого отправителя
function senderMeta(from: string): { label: string; bg: string; textColor: string; namColor: string } {
  switch (from) {
    case "driver":
      return { label: "Водитель", bg: "#111111", textColor: "#ffffff", namColor: "rgba(255,255,255,0.45)" };
    case "dispatcher":
      return { label: "Диспетчер", bg: "#1d4ed8", textColor: "#ffffff", namColor: "rgba(255,255,255,0.5)" };
    case "sim":
      return { label: "Пульт", bg: "#7c3aed", textColor: "#ffffff", namColor: "rgba(255,255,255,0.5)" };
    default:
      return { label: from, bg: "#374151", textColor: "#ffffff", namColor: "rgba(255,255,255,0.45)" };
  }
}

// ─── Вариант для светлых страниц (водитель / диспетчер) ───────────────────────
export function SharedChatLight({
  selfFrom,
  placeholder,
  onSend,
}: {
  selfFrom: string;
  placeholder: string;
  onSend?: (text: string) => void;
}) {
  const [input, setInput] = useState("");
  const { messages, sendMessage, clearChat } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    void sendMessage(selfFrom, text);
    onSend?.(text);
    setInput("");
  }

  return (
    <div>
      {/* Заголовок */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-bold text-sm" style={{ color: "#111111" }}>Общий чат</p>
          <p className="text-xs mt-0.5" style={{ color: "#999" }}>Все участники видят сообщения в реальном времени</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full pulse-slow" style={{ background: "#16a34a" }} />
            <span className="text-xs font-medium" style={{ color: "#555555" }}>Live</span>
          </div>
          <button onClick={clearChat} className="text-xs px-2.5 py-1.5 rounded font-medium" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#999999" }}>
            Очистить
          </button>
        </div>
      </div>

      {/* Сообщения */}
      <div className="rounded-lg p-3 overflow-y-auto flex flex-col gap-2 mb-3" style={{ background: "#f5f5f5", height: "280px" }}>
        {messages.length === 0 && (
          <p className="text-xs text-center m-auto" style={{ color: "#bbbbbb" }}>Сообщений нет</p>
        )}
        {messages.map((m) => {
          const meta = senderMeta(m.from);
          const isSelf = m.from === selfFrom;
          return (
            <div key={m.id} className={`flex ${isSelf ? "justify-end" : "justify-start"}`}>
              <div className="rounded-xl px-3 py-2 text-sm" style={{ maxWidth: "80%", background: meta.bg, color: meta.textColor }}>
                <p className="text-xs font-semibold mb-0.5" style={{ color: meta.namColor }}>{isSelf ? "Вы" : meta.label}</p>
                <p style={{ wordBreak: "break-word" }}>{m.text}</p>
                <p className="text-right text-xs mt-1" style={{ color: meta.namColor }}>{m.time}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Поле ввода */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={placeholder}
          className="flex-1 rounded-lg px-3 py-2.5 text-sm outline-none"
          style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#111111", minWidth: 0 }}
        />
        <button onClick={handleSend} className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm text-white" style={{ background: "#111111" }}>
          Отправить
        </button>
        <button onClick={handleSend} className="sm:hidden flex items-center justify-center w-11 h-11 rounded-lg shrink-0" style={{ background: "#111111" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

// ─── Вариант для тёмного пульта (/sim) ────────────────────────────────────────
export function SharedChatDark({ selfFrom = "sim" }: { selfFrom?: string }) {
  const [input, setInput] = useState("");
  const { messages, sendMessage, clearChat } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    void sendMessage(selfFrom, text);
    setInput("");
  }

  const bgByFrom = (from: string) => {
    if (from === selfFrom) return "#1e1e1e";
    if (from === "driver") return "#171717";
    if (from === "dispatcher") return "#1e3a5f";
    if (from === "sim") return "#2d1f4e";
    return "#1a1a1a";
  };

  const borderByFrom = (from: string) => {
    if (from === "driver") return "#333";
    if (from === "dispatcher") return "#1d4ed8";
    if (from === "sim") return "#7c3aed";
    return "#2a2a2a";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Заголовок */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "13px", color: "#ccc", margin: 0 }}>Общий чат</p>
          <p style={{ fontSize: "10px", color: "#444", margin: "2px 0 0" }}>все участники · реальное время</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "10px", color: "#16a34a", fontWeight: 700 }}>● LIVE</span>
          <button onClick={clearChat} style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "6px", padding: "4px 10px", color: "#555", fontSize: "11px", cursor: "pointer", fontWeight: 700 }}>
            Очистить
          </button>
        </div>
      </div>

      {/* Легенда */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "10px", flexWrap: "wrap" }}>
        {[
          { from: "driver", label: "Водитель", color: "#555" },
          { from: "dispatcher", label: "Диспетчер", color: "#1d4ed8" },
          { from: "sim", label: "Пульт", color: "#7c3aed" },
        ].map((s) => (
          <span key={s.from} style={{ fontSize: "10px", fontWeight: 700, padding: "2px 8px", borderRadius: "100px", background: "#1a1a1a", color: s.color, border: `1px solid ${s.color}40` }}>
            {s.label}
          </span>
        ))}
      </div>

      {/* Сообщения */}
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px", minHeight: "200px", maxHeight: "340px", padding: "2px 0" }}>
        {messages.length === 0 && (
          <p style={{ color: "#333", fontSize: "12px", textAlign: "center", margin: "auto" }}>Сообщений нет</p>
        )}
        {messages.map((m: ChatMessage) => {
          const meta = senderMeta(m.from);
          const isSelf = m.from === selfFrom;
          return (
            <div key={m.id} style={{ display: "flex", justifyContent: isSelf ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth: "80%", background: bgByFrom(m.from), border: `1px solid ${borderByFrom(m.from)}`, borderRadius: "10px", padding: "8px 12px" }}>
                <p style={{ fontSize: "10px", fontWeight: 700, color: isSelf ? "#666" : meta.namColor, margin: "0 0 3px" }}>
                  {isSelf ? "Вы (Пульт)" : meta.label}
                </p>
                <p style={{ fontSize: "13px", color: "#ddd", margin: 0, wordBreak: "break-word" }}>{m.text}</p>
                <p style={{ fontSize: "9px", color: "#444", margin: "4px 0 0", textAlign: "right" }}>{m.time}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Поле ввода */}
      <div style={{ display: "flex", gap: "6px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Написать в чат (от Пульта)..."
          style={{ flex: 1, background: "#141414", border: "1px solid #2a2a2a", borderRadius: "8px", padding: "9px 12px", color: "white", fontSize: "13px", outline: "none", minWidth: 0 }}
        />
        <button onClick={handleSend} style={{ background: "#7c3aed", border: "none", borderRadius: "8px", padding: "9px 16px", color: "white", fontWeight: 700, fontSize: "13px", cursor: "pointer", whiteSpace: "nowrap" }}>
          Отправить
        </button>
      </div>
    </div>
  );
}

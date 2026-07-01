"use client";

import { useState, useRef, useEffect } from "react";
import { useFeedback } from "../hooks/useFeedback";

// Для страницы /about — посетитель отправляет сообщение
export function FeedbackChatPublic() {
  const { messages, send } = useFeedback();
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend() {
    const t = text.trim();
    if (!t) return;
    await send(name || "Аноним", t);
    setText("");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-bold text-sm" style={{ color: "#111111" }}>Обратная связь</p>
          <p className="text-xs mt-0.5" style={{ color: "#999" }}>Напишите нам — ответим в ближайшее время</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full pulse-slow" style={{ background: "#16a34a" }} />
          <span className="text-xs font-medium" style={{ color: "#555" }}>Live</span>
        </div>
      </div>

      {sent && (
        <div className="rounded-lg px-3 py-2 mb-3 flex items-center gap-2" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
          <p className="text-xs" style={{ color: "#16a34a" }}>Сообщение отправлено!</p>
        </div>
      )}

      <div className="flex flex-col gap-2 mb-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ваше имя (необязательно)"
          className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
          style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#111" }}
        />
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Ваш вопрос или предложение..."
            className="flex-1 rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#111", minWidth: 0 }}
          />
          <button
            onClick={handleSend}
            className="flex items-center justify-center w-11 h-11 rounded-lg shrink-0"
            style={{ background: "#111111" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="rounded-lg p-3 overflow-y-auto flex flex-col gap-2" style={{ background: "#f5f5f5", height: "160px" }}>
        {messages.length === 0 && (
          <p className="text-xs text-center m-auto" style={{ color: "#bbb" }}>Сообщений пока нет</p>
        )}
        {messages.map((m) => (
          <div key={m.id} className="rounded-xl px-3 py-2 text-sm" style={{ background: "#111", color: "#fff", maxWidth: "85%" }}>
            <p className="text-xs font-semibold mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{m.name}</p>
            <p style={{ wordBreak: "break-word" }}>{m.text}</p>
            <p className="text-right text-xs mt-1" style={{ color: "rgba(255,255,255,0.3)" }}>{m.time}</p>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

// Для /sim — оператор видит все сообщения (входящие заявки)
export function FeedbackChatOperator() {
  const { messages, clear } = useFeedback();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const unread = messages.length;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-bold text-sm flex items-center gap-2" style={{ color: "#111111" }}>
            📬 Обратная связь
            {unread > 0 && (
              <span className="text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: "#dc2626", color: "#fff" }}>{unread}</span>
            )}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#999" }}>Сообщения со страницы «О нас»</p>
        </div>
        <button onClick={clear} className="text-xs px-2.5 py-1.5 rounded font-medium" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#999" }}>
          Очистить
        </button>
      </div>

      <div className="rounded-lg p-3 overflow-y-auto flex flex-col gap-2" style={{ background: "#f5f5f5", height: "280px" }}>
        {messages.length === 0 && (
          <p className="text-xs text-center m-auto" style={{ color: "#bbb" }}>Нет новых сообщений</p>
        )}
        {messages.map((m) => (
          <div key={m.id} className="rounded-xl px-3 py-2.5" style={{ background: "#fff", border: "1px solid #e0e0e0", maxWidth: "100%" }}>
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-bold" style={{ color: "#111" }}>{m.name}</p>
              <p className="text-xs" style={{ color: "#aaa" }}>{m.time}</p>
            </div>
            <p className="text-sm" style={{ color: "#333", wordBreak: "break-word" }}>{m.text}</p>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

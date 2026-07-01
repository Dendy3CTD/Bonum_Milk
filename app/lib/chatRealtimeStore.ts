import { EventEmitter } from "node:events";
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { DEFAULT_CHAT_MESSAGES, type ChatMessage } from "./chatTypes";

export type { ChatMessage } from "./chatTypes";
export { DEFAULT_CHAT_MESSAGES } from "./chatTypes";

const RUNTIME_DIR = join(process.cwd(), ".demo-runtime");
const CHAT_FILE = join(RUNTIME_DIR, "chat.json");

function ensureDir() {
  try { mkdirSync(RUNTIME_DIR, { recursive: true }); } catch { /* exists */ }
}

function saveMessages(messages: ChatMessage[]): void {
  try {
    ensureDir();
    writeFileSync(CHAT_FILE, JSON.stringify(messages), "utf-8");
  } catch { /* ignore */ }
}

function loadMessages(): ChatMessage[] {
  try {
    const raw = readFileSync(CHAT_FILE, "utf-8");
    const data = JSON.parse(raw) as ChatMessage[];
    if (Array.isArray(data)) return data;
  } catch { /* no file yet */ }
  return [...DEFAULT_CHAT_MESSAGES];
}

class ChatRealtimeStore {
  private readonly events = new EventEmitter();
  private messages: ChatMessage[] = loadMessages();

  constructor() {
    this.events.setMaxListeners(0);
  }

  getMessages(): ChatMessage[] {
    return this.messages;
  }

  appendMessage(message: ChatMessage): void {
    this.messages = [...this.messages, message];
    saveMessages(this.messages);
    this.events.emit("change", this.messages);
  }

  clear(): void {
    this.messages = [];
    saveMessages(this.messages);
    this.events.emit("change", this.messages);
  }

  subscribe(listener: (messages: ChatMessage[]) => void): () => void {
    this.events.on("change", listener);
    return () => this.events.off("change", listener);
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __nemilkChatStore: ChatRealtimeStore | undefined;
}

export const chatRealtimeStore = globalThis.__nemilkChatStore ?? new ChatRealtimeStore();

if (!globalThis.__nemilkChatStore) {
  globalThis.__nemilkChatStore = chatRealtimeStore;
}

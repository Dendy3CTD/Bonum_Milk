import { EventEmitter } from "node:events";
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { DEFAULT_FEEDBACK, type FeedbackMessage } from "./feedbackTypes";

const RUNTIME_DIR = join(process.cwd(), ".demo-runtime");
const FILE = join(RUNTIME_DIR, "feedback.json");

function ensureDir() {
  try { mkdirSync(RUNTIME_DIR, { recursive: true }); } catch { /* exists */ }
}

function save(messages: FeedbackMessage[]): void {
  try { ensureDir(); writeFileSync(FILE, JSON.stringify(messages), "utf-8"); } catch { /* ignore */ }
}

function load(): FeedbackMessage[] {
  try {
    const data = JSON.parse(readFileSync(FILE, "utf-8")) as FeedbackMessage[];
    if (Array.isArray(data)) return data;
  } catch { /* no file */ }
  return [...DEFAULT_FEEDBACK];
}

class FeedbackStore {
  private readonly events = new EventEmitter();
  private messages: FeedbackMessage[] = load();

  constructor() { this.events.setMaxListeners(0); }

  getMessages(): FeedbackMessage[] { return this.messages; }

  append(message: FeedbackMessage): void {
    this.messages = [...this.messages, message];
    save(this.messages);
    this.events.emit("change", this.messages);
  }

  clear(): void {
    this.messages = [];
    save(this.messages);
    this.events.emit("change", this.messages);
  }

  subscribe(listener: (m: FeedbackMessage[]) => void): () => void {
    this.events.on("change", listener);
    return () => this.events.off("change", listener);
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __nemilkFeedbackStore: FeedbackStore | undefined;
}

export const feedbackStore = globalThis.__nemilkFeedbackStore ?? new FeedbackStore();
if (!globalThis.__nemilkFeedbackStore) globalThis.__nemilkFeedbackStore = feedbackStore;

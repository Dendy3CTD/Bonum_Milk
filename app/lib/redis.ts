import { Redis } from "@upstash/redis";
import type { ChatMessage } from "./chatTypes";
import type { SimState } from "./simState";
import type { FeedbackMessage } from "./feedbackTypes";
import { DEFAULT_CHAT_MESSAGES } from "./chatTypes";
import { DEFAULT_STATE } from "./simState";

// Keys
const CHAT_KEY = "nemilk:chat";
const CHAT_VER = "nemilk:chat-ver";
const SIM_KEY = "nemilk:sim";
const SIM_VER = "nemilk:sim-ver";
const FB_KEY = "nemilk:feedback";
const FB_VER = "nemilk:feedback-ver";

let _redis: Redis | null = null;

export function getRedis(): Redis | null {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }
  if (!_redis) {
    _redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
  }
  return _redis;
}

// ─── Chat ─────────────────────────────────────────────────────────────────────

export async function redisGetMessages(): Promise<ChatMessage[] | null> {
  const r = getRedis();
  if (!r) return null;
  try {
    const data = await r.get<ChatMessage[]>(CHAT_KEY);
    return Array.isArray(data) ? data : [...DEFAULT_CHAT_MESSAGES];
  } catch { return null; }
}

export async function redisSetMessages(messages: ChatMessage[]): Promise<void> {
  const r = getRedis();
  if (!r) return;
  try {
    await r.set(CHAT_KEY, messages);
    await r.incr(CHAT_VER);
  } catch { /* ignore write errors */ }
}

export async function redisGetChatVersion(): Promise<number> {
  const r = getRedis();
  if (!r) return 0;
  return (await r.get<number>(CHAT_VER)) ?? 0;
}

// ─── Sim state ────────────────────────────────────────────────────────────────

export async function redisGetSimState(): Promise<SimState | null> {
  const r = getRedis();
  if (!r) return null;
  try {
    const data = await r.get<Partial<SimState>>(SIM_KEY);
    return data ? { ...DEFAULT_STATE, ...data } : null;
  } catch { return null; }
}

export async function redisSetSimState(state: SimState): Promise<void> {
  const r = getRedis();
  if (!r) return;
  try {
    await r.set(SIM_KEY, state);
    await r.incr(SIM_VER);
  } catch { /* ignore write errors */ }
}

export async function redisGetSimVersion(): Promise<number> {
  const r = getRedis();
  if (!r) return 0;
  return (await r.get<number>(SIM_VER)) ?? 0;
}

// ─── Feedback ─────────────────────────────────────────────────────────────────

export async function redisGetFeedback(): Promise<FeedbackMessage[] | null> {
  const r = getRedis();
  if (!r) return null;
  try {
    const data = await r.get<FeedbackMessage[]>(FB_KEY);
    return Array.isArray(data) ? data : [];
  } catch { return null; }
}

export async function redisSetFeedback(messages: FeedbackMessage[]): Promise<void> {
  const r = getRedis();
  if (!r) return;
  try {
    await r.set(FB_KEY, messages);
    await r.incr(FB_VER);
  } catch { /* ignore */ }
}

export async function redisGetFeedbackVersion(): Promise<number> {
  const r = getRedis();
  if (!r) return 0;
  return (await r.get<number>(FB_VER)) ?? 0;
}

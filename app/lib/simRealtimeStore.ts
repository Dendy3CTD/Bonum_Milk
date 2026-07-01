import { EventEmitter } from "node:events";
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { DEFAULT_STATE, type SimState } from "./simState";

const RUNTIME_DIR = join(process.cwd(), ".demo-runtime");
const SIM_FILE = join(RUNTIME_DIR, "sim-state.json");

function ensureDir() {
  try { mkdirSync(RUNTIME_DIR, { recursive: true }); } catch { /* exists */ }
}

function saveState(state: SimState): void {
  try {
    ensureDir();
    writeFileSync(SIM_FILE, JSON.stringify(state), "utf-8");
  } catch { /* ignore */ }
}

function loadState(): SimState {
  try {
    const raw = readFileSync(SIM_FILE, "utf-8");
    const data = JSON.parse(raw) as SimState;
    if (data && typeof data === "object") return { ...DEFAULT_STATE, ...data };
  } catch { /* no file yet */ }
  return { ...DEFAULT_STATE };
}

class SimRealtimeStore {
  private readonly events = new EventEmitter();
  private state: SimState = loadState();
  private heatingTimer: ReturnType<typeof setInterval> | null = null;
  private saveTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.events.setMaxListeners(0);
    // Resume heating if it was running before restart
    if (this.state.temperatureRising) {
      this.startHeatingLoop();
    }
  }

  getState(): SimState {
    return this.state;
  }

  setState(next: SimState): void {
    this.state = { ...DEFAULT_STATE, ...next };
    this.syncHeatingLoop();
    this.scheduleSave();
    this.events.emit("change", this.state);
  }

  patchState(patch: Partial<SimState>): void {
    this.state = { ...this.state, ...patch };
    this.syncHeatingLoop();
    this.scheduleSave();
    this.events.emit("change", this.state);
  }

  subscribe(listener: (state: SimState) => void): () => void {
    this.events.on("change", listener);
    return () => this.events.off("change", listener);
  }

  // Debounce file writes during heating loop (fires every second)
  private scheduleSave(): void {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      saveState(this.state);
      this.saveTimer = null;
    }, 400);
  }

  private syncHeatingLoop(): void {
    if (this.state.temperatureRising) {
      this.startHeatingLoop();
      return;
    }
    this.stopHeatingLoop();
  }

  private startHeatingLoop(): void {
    if (this.heatingTimer) {
      return;
    }

    this.heatingTimer = setInterval(() => {
      if (!this.state.temperatureRising) {
        this.stopHeatingLoop();
        return;
      }

      const temperatureNow = Math.min(+(this.state.temperatureNow + 0.2).toFixed(1), 9.5);
      let alertLevel = this.state.alertLevel;
      let alertMessage = this.state.alertMessage;
      let temperatureRising: boolean = this.state.temperatureRising;

      if (temperatureNow >= 8.0) {
        alertLevel = "alert";
        alertMessage = `🌡 МОЛОКО ИСПОРЧЕНО: ${temperatureNow.toFixed(1)}°C`;
      } else if (temperatureNow >= 4.0 && this.state.alertLevel === "ok") {
        alertLevel = "warn";
        alertMessage = `⚠ Температура выше нормы: ${temperatureNow.toFixed(1)}°C`;
      }

      if (temperatureNow >= 9.5) {
        temperatureRising = false;
      }

      this.state = {
        ...this.state,
        temperatureNow,
        temperatureRising,
        alertLevel,
        alertMessage,
      };

      if (!temperatureRising) {
        this.stopHeatingLoop();
      }

      this.scheduleSave();
      this.events.emit("change", this.state);
    }, 1000);
  }

  private stopHeatingLoop(): void {
    if (!this.heatingTimer) {
      return;
    }

    clearInterval(this.heatingTimer);
    this.heatingTimer = null;
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __nemilkSimStore: SimRealtimeStore | undefined;
}

export const simRealtimeStore = globalThis.__nemilkSimStore ?? new SimRealtimeStore();

if (!globalThis.__nemilkSimStore) {
  globalThis.__nemilkSimStore = simRealtimeStore;
}

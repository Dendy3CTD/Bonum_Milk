"use client";

import { useState, useEffect, useCallback } from "react";
import { DEFAULT_STATE, type SimState } from "../lib/simState";

export type { AlertLevel, SimState, UnsealRequest, UnsealStatus } from "../lib/simState";

async function syncStateToServer(state: Partial<SimState>): Promise<void> {
  try {
    await fetch("/api/sim-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
      keepalive: true,
    });
  } catch {
    // Keep local sync working even if network is unavailable.
  }
}

function nowHHMM(): string {
  return new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
}

export function useSimState() {
  const [state, setState] = useState<SimState>(DEFAULT_STATE);

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/sim-state", { cache: "no-store" });
        if (!response.ok) {
          return;
        }
        const data = (await response.json()) as Partial<SimState>;
        const next: SimState = { ...DEFAULT_STATE, ...data };
        setState(next);
      } catch {
        // Ignore network bootstrap errors.
      }
    })();

    const eventSource = new EventSource("/api/sim-state/stream");
    eventSource.onmessage = (event) => {
      try {
        const next: SimState = { ...DEFAULT_STATE, ...JSON.parse(event.data) };
        setState(next);
      } catch {
        // Ignore malformed updates from network.
      }
    };

    return () => {
      eventSource.close();
    };
  }, []);

  const update = useCallback(
    (patch: Partial<SimState>) => {
      setState((prev) => ({ ...prev, ...patch }));
      void syncStateToServer(patch);

      // Авто-сброс запроса распломбировки через 5 сек после ответа диспетчера
      if (
        patch.unsealRequest?.status === "approved" ||
        patch.unsealRequest?.status === "rejected"
      ) {
        setTimeout(() => {
          const clear: Partial<SimState> = { unsealRequest: null };
          setState((prev) => ({ ...prev, ...clear }));
          void syncStateToServer(clear);
        }, 5000);
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
    void syncStateToServer(DEFAULT_STATE);
  }, []);

  return {
    state,
    update,
    reset,
    currentTime: nowHHMM,
  };
}

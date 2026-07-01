"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSimState } from "../hooks/useSimState";
import type { Seal, TempSensor } from "../lib/simState";
import { DEFAULT_SEALS, DEFAULT_TEMP_SENSORS } from "../lib/simState";
import { SharedChatLight } from "../components/SharedChat";
import { FeedbackChatOperator } from "../components/FeedbackChat";

// ─── Logo ─────────────────────────────────────────────────────────────────────
const BonumLogo = ({ small }: { small?: boolean }) => (
  <svg width={small ? 44 : 60} height={small ? 29 : 40} viewBox="0 0 66 44" fill="none">
    <g clipPath="url(#bl_sim)">
      <path d="M8.921 20.95H2.232v-3.518h6.69v3.519zM66 15.19h-1.839c-.334 0-.668.159-.846.453l-4.011 6.72-4.012-6.72c-.178-.294-.512-.453-.846-.453h-.422a1.39 1.39 0 00-1.402 1.404V28.81h1.787a.46.46 0 00.438-.453V18.89l3.3 5.36c.245.249.511.453.845.453h.623c.334 0 .6-.204.845-.453l3.3-5.36v9.467c0 .249.2.453.445.453h1.335a.45.45 0 00.445-.453C66 23.963 66 19.577 66 15.19zm-15.388 0h-1.787a.46.46 0 00-.437.453v10.894h-6.69V15.643a.45.45 0 00-.444-.453h-1.335a.45.45 0 00-.445.453v13.159h9.766c.78 0 1.38-.611 1.38-1.404-.008-4.07-.008-8.139-.008-12.208zm-13.155 0H35.67a.46.46 0 00-.438.453v9.671l-6.266-9.67c-.2-.34-.556-.454-.846-.454h-.422c-.779 0-1.38.612-1.38 1.404V28.81h1.788a.46.46 0 00.437-.453V18.73l6.244 9.626c.2.34.556.453.846.453h.444c.78 0 1.387-.612 1.387-1.404-.007-4.077-.007-8.147-.007-12.216zm-13.156 0h-9.766c-.779 0-1.38.612-1.38 1.404v12.208h9.76c.778 0 1.379-.611 1.379-1.404.007-4.07.007-8.139.007-12.208zm-2.224 11.347h-6.69v-9.082h6.69v9.082zM0 28.81h8.81c1.29 0 2.343-1.042 2.343-2.318v-2.295c0-1.268-1.045-2.318-2.343-2.318v-.09c1.29 0 2.343-1.042 2.343-2.318v-1.978c0-1.269-1.045-2.318-2.343-2.318H.445a.45.45 0 00-.445.453V28.81zm51.962-17.365C48.292 4.628 41.18 0 33 0S17.709 4.628 14.038 11.445h2.625C20.097 5.95 26.126 2.303 33 2.303c6.874 0 12.903 3.646 16.337 9.142h2.625zM33 44c8.18 0 15.291-4.628 18.962-11.445h-2.625c-3.434 5.496-9.47 9.142-16.337 9.142-6.874 0-12.903-3.646-16.337-9.142h-2.625C17.708 39.372 24.82 44 33 44zM8.921 26.56H2.232v-3.813h6.69v3.813z" fill="white"/>
    </g>
    <defs><clipPath id="bl_sim"><path fill="white" d="M0 0h66v44H0z"/></clipPath></defs>
  </svg>
);

// ─── UI helpers ────────────────────────────────────────────────────────────────
type BtnVariant = "red" | "orange" | "green" | "blue" | "black" | "ghost";

function Btn({ label, variant = "black", onClick, disabled, full }: { label: string; variant?: BtnVariant; onClick: () => void; disabled?: boolean; full?: boolean }) {
  const bg: Record<BtnVariant, string> = {
    red: "#dc2626", orange: "#d97706", green: "#16a34a",
    blue: "#2563eb", black: "#111111", ghost: "transparent",
  };
  const border: Record<BtnVariant, string> = {
    red: "#dc2626", orange: "#d97706", green: "#16a34a",
    blue: "#2563eb", black: "#111111", ghost: "#e0e0e0",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? "#f5f5f5" : bg[variant],
        color: disabled ? "#cccccc" : (variant === "ghost" ? "#555" : "white"),
        border: `1px solid ${disabled ? "#e0e0e0" : border[variant]}`,
        borderRadius: "7px",
        padding: "8px 14px",
        fontWeight: 700,
        fontSize: "12px",
        cursor: disabled ? "not-allowed" : "pointer",
        width: full ? "100%" : undefined,
        textAlign: "left" as const,
        transition: "opacity 0.1s",
        opacity: disabled ? 0.6 : 1,
        whiteSpace: "nowrap" as const,
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {label}
    </button>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>{children}</div>;
}

// ─── Temperature presets ───────────────────────────────────────────────────────
const TEMP_PRESETS = [
  { t: 1.0, label: "1°C", sub: "Переохлаждение", color: "#2563eb" },
  { t: 2.0, label: "2°C", sub: "Мин. нормы", color: "#16a34a" },
  { t: 3.0, label: "3°C", sub: "Норма", color: "#16a34a" },
  { t: 4.0, label: "4°C", sub: "Макс. нормы", color: "#16a34a" },
  { t: 4.5, label: "4.5°C", sub: "Чуть выше", color: "#d97706" },
  { t: 5.5, label: "5.5°C", sub: "Выше нормы", color: "#d97706" },
  { t: 7.0, label: "7°C", sub: "Опасно", color: "#ef4444" },
  { t: 8.0, label: "8°C", sub: "Граница порчи", color: "#dc2626" },
  { t: 9.0, label: "9°C", sub: "Испорчено!", color: "#991b1b" },
];

async function sendCommand(command: "OPEN_SEAL" | "CLOSE_SEAL" | "PING"): Promise<void> {
  try {
    await fetch("/api/commands", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ command }) });
  } catch { /* non-critical */ }
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function SimPage() {
  const { state, update, reset, currentTime } = useSimState();
  const [stmOnline, setStmOnline] = useState<boolean | null>(null);
  const [customTemp, setCustomTemp] = useState("");

  const seals: Seal[] = state.seals?.length === 5 ? state.seals : DEFAULT_SEALS;
  const tempSensors: TempSensor[] = state.tempSensors?.length === 4 ? state.tempSensors : DEFAULT_TEMP_SENSORS;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    async function checkHealth() {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/health", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as { stm_online: boolean };
          setStmOnline(data.stm_online);
        }
      } catch { setStmOnline(false); }
      timer = setTimeout(checkHealth, 2000);
    }
    void checkHealth();
    const onVis = () => document.visibilityState === "visible" ? void checkHealth() : timer && (clearTimeout(timer), (timer = null));
    document.addEventListener("visibilitychange", onVis);
    return () => { document.removeEventListener("visibilitychange", onVis); if (timer) clearTimeout(timer); };
  }, []);

  function setTemp(t: number) {
    const alertLevel = t >= 8 ? "alert" : t >= 4 ? "warn" : "ok";
    const alertMessage = t >= 8 ? `🌡 МОЛОКО ИСПОРЧЕНО: ${t.toFixed(1)}°C` : t >= 4 ? `⚠ Температура выше нормы: ${t.toFixed(1)}°C` : "";
    update({ temperatureNow: t, alertLevel, alertMessage, temperatureRising: false });
  }

  function adjustTemp(delta: number) {
    const next = parseFloat(Math.max(-5, Math.min(12, state.temperatureNow + delta)).toFixed(1));
    setTemp(next);
  }

  function breakSeal(id: number) {
    const t = currentTime();
    const km = state.seals?.find((s) => s.id === id)?.breakKm ?? 1084;
    const newSeals = seals.map((s) => s.id === id ? { ...s, broken: true, breakTime: t, breakKm: km, openedByDispatcher: false } : s);
    update({ seals: newSeals, alertLevel: "alert", alertMessage: `🚨 ПЛОМБА #${id} ВСКРЫТА · ${t} · км ${km}` });
    void sendCommand("OPEN_SEAL");
  }

  function fixSeal(id: number) {
    const newSeals = seals.map((s) => s.id === id ? { ...s, broken: false, breakTime: null, breakKm: null, openedByDispatcher: false } : s);
    const anyBroken = newSeals.some((s) => s.broken && !s.openedByDispatcher);
    update({ seals: newSeals, alertLevel: anyBroken ? "alert" : "ok", alertMessage: anyBroken ? state.alertMessage : "" });
  }

  function setSensorStatus(id: number, status: TempSensor["status"]) {
    const newSensors = tempSensors.map((s) => s.id === id ? { ...s, status } : s);
    update({ tempSensors: newSensors });
  }

  function handleReset() {
    reset();
    void sendCommand("CLOSE_SEAL");
  }

  const alColor = { ok: "#16a34a", warn: "#d97706", alert: "#dc2626" }[state.alertLevel];
  const alLabel = { ok: "✓ НОРМА", warn: "⚠ ВНИМАНИЕ", alert: "🚨 ТРЕВОГА" }[state.alertLevel];
  const tempNorm = state.temperatureNow >= 2 && state.temperatureNow <= 4;
  const tempWarn = state.temperatureNow > 4 && state.temperatureNow < 8;
  const tempCrit = state.temperatureNow >= 8;
  const tempColor = tempCrit ? "#dc2626" : tempWarn ? "#d97706" : tempNorm ? "#111111" : "#2563eb";
  const tempBadgeBg = tempCrit ? "#dc2626" : tempWarn ? "#d97706" : tempNorm ? "#111111" : "#2563eb";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#f0f0f0" }}>

      {/* ── HEADER ── */}
      <header style={{ background: "#111111" }}>
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/"><BonumLogo small /></Link>
            <div className="hidden sm:block w-px h-7" style={{ background: "rgba(255,255,255,0.15)" }} />
            <div className="hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight">Пульт симуляции</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>NeMilk · Тестовый стенд</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {stmOnline !== null && (
              <span className="hidden sm:inline text-xs font-bold px-2.5 py-1.5 rounded" style={{ background: stmOnline ? "rgba(22,163,74,0.15)" : "rgba(255,255,255,0.06)", color: stmOnline ? "#4ade80" : "rgba(255,255,255,0.3)", border: `1px solid ${stmOnline ? "rgba(22,163,74,0.3)" : "rgba(255,255,255,0.1)"}` }}>
                {stmOnline ? "● STM32" : "○ STM32"}
              </span>
            )}
            <a href="/driver" target="_blank" className="text-xs font-medium px-2.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Водитель ↗</a>
            <a href="/dispatcher" target="_blank" className="text-xs font-medium px-2.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Диспетчер ↗</a>
          </div>
        </div>
        <div style={{ background: "#1c1c1c", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="px-4 sm:px-6 py-2 max-w-7xl mx-auto overflow-x-auto">
            <div className="flex gap-4 text-xs whitespace-nowrap" style={{ color: "rgba(255,255,255,0.45)" }}>
              <span>🌡 {state.temperatureNow.toFixed(1)}°C</span>
              <span>🔐 {seals.filter((s) => !s.broken).length}/5 целы</span>
              <span>🥛 {state.milkVolume.toLocaleString("ru-RU")} л</span>
              <span>🔋 {state.batteryLevel}%</span>
              <span className="font-medium" style={{ color: alColor }}>{alLabel}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── ALERT BANNER ── */}
      {state.alertLevel !== "ok" && (
        <div style={{ background: alColor, padding: "10px 24px" }}>
          <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">
            <p className="text-sm font-bold text-white">{alLabel}</p>
            {state.alertMessage && <p className="text-sm text-white" style={{ opacity: 0.85 }}>{state.alertMessage}</p>}
            <button onClick={handleReset} className="ml-auto text-xs px-3 py-1.5 rounded font-bold" style={{ background: "rgba(255,255,255,0.2)", color: "#fff", border: "1px solid rgba(255,255,255,0.4)" }}>Сбросить</button>
          </div>
        </div>
      )}

      {/* ── CONTENT ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 content-start">

        {/* ── ТЕМПЕРАТУРА ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>🌡 Температура молока</p>
            <span className="text-xs px-2.5 py-1 rounded font-bold" style={{ background: tempBadgeBg, color: "#fff" }}>
              {state.temperatureNow.toFixed(1)}°C
            </span>
          </div>

          {/* Thermometer bar */}
          <div className="rounded-lg p-3 mb-3" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0" }}>
            <div className="flex items-center justify-between mb-2">
              <span style={{ color: "#999", fontSize: "11px" }}>−5°C</span>
              <span className="font-black" style={{ fontSize: "22px", color: tempColor, transition: "color 0.3s" }}>{state.temperatureNow.toFixed(1)}°C</span>
              <span style={{ color: "#999", fontSize: "11px" }}>+12°C</span>
            </div>
            <div style={{ position: "relative", height: "10px", borderRadius: "5px", background: "#e0e0e0", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: "12%", width: "15%", height: "100%", background: "rgba(22,163,74,0.4)" }} />
              <div style={{ position: "absolute", left: "27%", width: "24%", height: "100%", background: "rgba(217,119,6,0.3)" }} />
              <div style={{ position: "absolute", left: "51%", width: "49%", height: "100%", background: "rgba(220,38,38,0.25)" }} />
              <div style={{ position: "absolute", top: 0, height: "100%", width: "5px", borderRadius: "3px", background: tempColor, left: `${Math.min(96, Math.max(2, ((state.temperatureNow + 5) / 17) * 100))}%`, transition: "left 0.3s" }} />
            </div>
            <div className="flex justify-between mt-1.5">
              <span style={{ color: "#16a34a", fontSize: "9px", fontWeight: 700 }}>2–4°C норма</span>
              <span style={{ color: "#dc2626", fontSize: "9px" }}>&gt;8°C испорчено</span>
            </div>
          </div>

          {/* ±buttons */}
          <Row>
            <Btn label="−2°C" variant="blue" onClick={() => adjustTemp(-2)} />
            <Btn label="−0.5°C" variant="blue" onClick={() => adjustTemp(-0.5)} />
            <Btn label="−0.1°C" variant="blue" onClick={() => adjustTemp(-0.1)} />
            <Btn label="+0.1°C" variant="orange" onClick={() => adjustTemp(0.1)} />
            <Btn label="+0.5°C" variant="orange" onClick={() => adjustTemp(0.5)} />
            <Btn label="+2°C" variant="red" onClick={() => adjustTemp(2)} />
          </Row>

          {/* Presets */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "5px" }}>
            {TEMP_PRESETS.map((p) => {
              const active = Math.abs(state.temperatureNow - p.t) < 0.05;
              return (
                <button
                  key={p.t}
                  onClick={() => setTemp(p.t)}
                  style={{
                    background: active ? p.color : "#f5f5f5",
                    border: `1px solid ${active ? p.color : "#e0e0e0"}`,
                    borderRadius: "6px",
                    padding: "7px 6px",
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                >
                  <p style={{ color: active ? "white" : "#111", fontWeight: 900, fontSize: "13px", margin: 0 }}>{p.label}</p>
                  <p style={{ color: active ? "rgba(255,255,255,0.7)" : "#999", fontSize: "9px", margin: "2px 0 0" }}>{p.sub}</p>
                </button>
              );
            })}
          </div>

          {/* Custom input */}
          <div style={{ display: "flex", gap: "6px" }}>
            <input
              value={customTemp}
              onChange={(e) => setCustomTemp(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { const v = parseFloat(customTemp); if (!isNaN(v)) { setTemp(v); setCustomTemp(""); } } }}
              placeholder="Любое значение (Enter)"
              style={{ flex: 1, background: "#f5f5f5", border: "1px solid #e0e0e0", borderRadius: "7px", padding: "8px 12px", color: "#111", fontSize: "12px", outline: "none" }}
            />
            <Btn label="Ввести" variant="black" onClick={() => { const v = parseFloat(customTemp); if (!isNaN(v)) { setTemp(v); setCustomTemp(""); } }} />
          </div>

          {/* Heating toggle */}
          <Btn
            label={state.temperatureRising ? "⏸ Остановить нагрев" : "🔥 Запустить нагрев (+0.2°C/сек)"}
            variant={state.temperatureRising ? "orange" : "red"}
            full
            onClick={() => update({ temperatureRising: !state.temperatureRising })}
          />
        </div>

        {/* ── ПЛОМБЫ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>🔐 Пломбы ({seals.filter((s) => !s.broken).length}/5 целы)</p>
            <span className="text-xs px-2 py-0.5 rounded font-bold" style={{ background: seals.every((s) => !s.broken) ? "#111" : "#dc2626", color: "#fff" }}>
              {seals.every((s) => !s.broken) ? "Все целы" : "Нарушение"}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {seals.map((s) => {
              const broken = s.broken && !s.openedByDispatcher;
              const openByDisp = s.openedByDispatcher;
              return (
                <div key={s.id} className="rounded-lg px-3 py-2.5" style={{ background: broken ? "#fef2f2" : openByDisp ? "#f0fdf4" : "#f5f5f5", border: `1px solid ${broken ? "#fecaca" : openByDisp ? "#bbf7d0" : "#e0e0e0"}` }}>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold" style={{ color: broken ? "#dc2626" : openByDisp ? "#16a34a" : "#111" }}>
                        Пломба #{s.id} — {broken ? "ВСКРЫТА" : openByDisp ? "Открыта диспетч." : "Цела"}
                      </p>
                      <p className="text-xs font-mono mt-0.5" style={{ color: "#999" }}>{s.code}</p>
                      {s.broken && s.breakTime && <p className="text-xs mt-0.5" style={{ color: broken ? "#dc2626" : "#16a34a" }}>вскрыта в {s.breakTime} · км {s.breakKm}</p>}
                    </div>
                    <Row>
                      <Btn label="Вскрыть" variant="red" disabled={s.broken} onClick={() => breakSeal(s.id)} />
                      <Btn label="Починить" variant="green" disabled={!s.broken} onClick={() => fixSeal(s.id)} />
                    </Row>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col gap-2 mt-2">
            <Btn label="🔓 Вскрыть все пломбы" variant="red" full onClick={() => {
              const t = currentTime();
              const newSeals = seals.map((s) => ({ ...s, broken: true, breakTime: t, breakKm: 1084, openedByDispatcher: false }));
              update({ seals: newSeals, alertLevel: "alert", alertMessage: `🚨 ВСЕ ПЛОМБЫ ВСКРЫТЫ · ${t}` });
              void sendCommand("OPEN_SEAL");
            }} />
            <Btn label="🔒 Восстановить все" variant="green" full onClick={() => {
              update({ seals: DEFAULT_SEALS, alertLevel: state.alertLevel === "alert" ? "ok" : state.alertLevel, alertMessage: "" });
              void sendCommand("CLOSE_SEAL");
            }} />
          </div>
        </div>

        {/* ── СЦЕНАРИИ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>🎬 Готовые сценарии</p>
          </div>
          <div className="flex flex-col gap-2">
            <Btn label="✅ Сброс в норму" variant="green" full onClick={handleReset} />
            <div style={{ height: "1px", background: "#e0e0e0" }} />
            <Btn label="🥛 Нормальный рейс — 3.1°C, пломбы целы" variant="black" full onClick={() => {
              update({ temperatureNow: 3.1, temperatureRising: false, seals: DEFAULT_SEALS, milkVolume: 5000, milkLeakDetected: false, shockDetected: false, shockG: 0, gpsLost: false, batteryLow: false, batteryLevel: 87, alertLevel: "ok", alertMessage: "", tempSensors: DEFAULT_TEMP_SENSORS, powerOk: true, stmOnline: true });
            }} />
            <Btn label="🌡 Жара — молоко 4.8°C, выше нормы" variant="orange" full onClick={() => {
              update({ temperatureNow: 4.8, temperatureRising: false, alertLevel: "warn", alertMessage: "⚠ Температура выше нормы: 4.8°C" });
            }} />
            <Btn label="🔥 Перегрев — 7.2°C, растёт" variant="orange" full onClick={() => {
              update({ temperatureNow: 7.2, temperatureRising: true, alertLevel: "warn", alertMessage: "⚠ Температура повышена: 7.2°C — продолжает расти" });
            }} />
            <Btn label="💀 Молоко испорчено — 9.1°C" variant="red" full onClick={() => {
              update({ temperatureNow: 9.1, temperatureRising: false, alertLevel: "alert", alertMessage: "🌡 МОЛОКО ИСПОРЧЕНО: 9.1°C" });
            }} />
            <Btn label="🚨 Кража — пломба #1 вскрыта, слив 800л" variant="red" full onClick={() => {
              const t = currentTime();
              const newSeals = seals.map((s) => s.id === 1 ? { ...s, broken: true, breakTime: t, breakKm: 1084, openedByDispatcher: false } : s);
              update({ seals: newSeals, milkVolume: 4200, milkLeakDetected: true, alertLevel: "alert", alertMessage: `🚨 КРАЖА: пломба #1 вскрыта ${t} · слив · осталось 4200 л` });
              void sendCommand("OPEN_SEAL");
            }} />
            <Btn label="💥 ДТП — удар 4.7g, GPS потерян, 18%" variant="red" full onClick={() => {
              update({ shockDetected: true, shockG: 4.7, gpsLost: true, batteryLow: true, batteryLevel: 18, alertLevel: "alert", alertMessage: "💥 ДТП: удар 4.7g · потеря GPS · батарея 18%" });
            }} />
            <Btn label="🔐 Все 5 пломб вскрыты" variant="red" full onClick={() => {
              const t = currentTime();
              const newSeals = seals.map((s) => ({ ...s, broken: true, breakTime: t, breakKm: 1084, openedByDispatcher: false }));
              update({ seals: newSeals, alertLevel: "alert", alertMessage: `🚨 ВСЕ ПЛОМБЫ ВСКРЫТЫ · ${t}` });
              void sendCommand("OPEN_SEAL");
            }} />
            <Btn label="🛑 Полный отказ системы" variant="red" full onClick={() => {
              const t = currentTime();
              const newSeals = seals.map((s) => ({ ...s, broken: true, breakTime: t, breakKm: 1084, openedByDispatcher: false }));
              update({
                temperatureNow: 8.5, temperatureRising: false, seals: newSeals,
                milkVolume: 2800, milkLeakDetected: true, shockDetected: true, shockG: 5.1,
                gpsLost: true, batteryLow: true, batteryLevel: 3, powerOk: false, stmOnline: false,
                tempSensors: tempSensors.map((s) => ({ ...s, status: "offline" as const })),
                alertLevel: "alert", alertMessage: "🛑 ПОЛНЫЙ ОТКАЗ: 8.5°C · все пломбы · слив · ДТП · нет GPS · нет питания",
              });
            }} />
          </div>
        </div>

        {/* ── ДАТЧИКИ ТЕМПЕРАТУРЫ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>📡 Датчики температуры (4 шт.)</p>
          </div>
          <div className="flex flex-col gap-2">
            {tempSensors.map((sensor) => (
              <div key={sensor.id} className="rounded-lg px-3 py-2.5" style={{ background: sensor.status !== "ok" ? "#fef2f2" : "#f5f5f5", border: `1px solid ${sensor.status !== "ok" ? "#fecaca" : "#e0e0e0"}` }}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold" style={{ color: sensor.status === "ok" ? "#111" : sensor.status === "error" ? "#dc2626" : "#d97706" }}>
                      T{sensor.id} — {sensor.label}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "#999" }}>
                      {sensor.status === "ok" ? "Исправен" : sensor.status === "error" ? "ОШИБКА" : "Офлайн"}
                    </p>
                  </div>
                  <Row>
                    <Btn label="✓ OK" variant="green" disabled={sensor.status === "ok"} onClick={() => setSensorStatus(sensor.id, "ok")} />
                    <Btn label="⚠ Офл." variant="orange" disabled={sensor.status === "offline"} onClick={() => setSensorStatus(sensor.id, "offline")} />
                    <Btn label="✗ Ош." variant="red" disabled={sensor.status === "error"} onClick={() => setSensorStatus(sensor.id, "error")} />
                  </Row>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <Btn label="Все исправны" variant="green" full onClick={() => update({ tempSensors: DEFAULT_TEMP_SENSORS })} />
            <Btn label="Все с ошибкой" variant="red" full onClick={() => update({ tempSensors: tempSensors.map((s) => ({ ...s, status: "error" as const })) })} />
          </div>
        </div>

        {/* ── МОЛОКО ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>🥛 Молоко</p>
            <span className="text-xs px-2.5 py-1 rounded font-bold" style={{ background: state.milkLeakDetected ? "#dc2626" : "#111", color: "#fff" }}>
              {state.milkVolume.toLocaleString("ru-RU")} л
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <Row>
              <Btn label="+500 л" variant="green" onClick={() => update({ milkVolume: Math.min(10000, state.milkVolume + 500) })} />
              <Btn label="+1000 л" variant="green" onClick={() => update({ milkVolume: Math.min(10000, state.milkVolume + 1000) })} />
            </Row>
            <Row>
              <Btn label="−100 л" variant="orange" disabled={state.milkVolume <= 0} onClick={() => update({ milkVolume: Math.max(0, state.milkVolume - 100), milkLeakDetected: true, alertLevel: "alert", alertMessage: `🚰 Слив: −100 л → осталось ${Math.max(0, state.milkVolume - 100).toLocaleString("ru-RU")} л` })} />
              <Btn label="−500 л" variant="orange" disabled={state.milkVolume <= 0} onClick={() => update({ milkVolume: Math.max(0, state.milkVolume - 500), milkLeakDetected: true, alertLevel: "alert", alertMessage: `🚰 Слив: −500 л → осталось ${Math.max(0, state.milkVolume - 500).toLocaleString("ru-RU")} л` })} />
              <Btn label="−1000 л" variant="red" disabled={state.milkVolume <= 0} onClick={() => update({ milkVolume: Math.max(0, state.milkVolume - 1000), milkLeakDetected: true, alertLevel: "alert", alertMessage: `🚰 Слив: −1000 л → осталось ${Math.max(0, state.milkVolume - 1000).toLocaleString("ru-RU")} л` })} />
            </Row>
            <Row>
              <Btn label="Утечка вкл" variant="red" disabled={state.milkLeakDetected} onClick={() => update({ milkLeakDetected: true, alertLevel: "alert", alertMessage: "🚰 УТЕЧКА МОЛОКА ЗАФИКСИРОВАНА" })} />
              <Btn label="Утечка выкл" variant="green" disabled={!state.milkLeakDetected} onClick={() => update({ milkLeakDetected: false })} />
            </Row>
            <Btn label="🔄 Восстановить 5000 л (норма)" variant="black" full onClick={() => update({ milkVolume: 5000, milkLeakDetected: false })} />
          </div>
        </div>

        {/* ── СИСТЕМЫ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>⚙️ Система и датчики</p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-lg px-3 py-2.5" style={{ background: state.shockDetected ? "#fef2f2" : "#f5f5f5", border: `1px solid ${state.shockDetected ? "#fecaca" : "#e0e0e0"}` }}>
              <p className="text-xs font-bold mb-2" style={{ color: "#999", fontSize: "10px", letterSpacing: "0.5px" }}>УДАР / АВАРИЯ (порог 3g)</p>
              <Row>
                <Btn label="💥 2.5g" variant="orange" disabled={state.shockDetected} onClick={() => update({ shockDetected: true, shockG: 2.5, alertLevel: "warn", alertMessage: "💥 Удар зафиксирован: 2.5g" })} />
                <Btn label="💥 4.7g" variant="red" disabled={state.shockDetected} onClick={() => update({ shockDetected: true, shockG: 4.7, alertLevel: "alert", alertMessage: "💥 АВАРИЯ: 4.7g — критический удар" })} />
                <Btn label="✓ Сброс" variant="green" disabled={!state.shockDetected} onClick={() => update({ shockDetected: false, shockG: 0 })} />
              </Row>
            </div>
            <div className="rounded-lg px-3 py-2.5" style={{ background: state.gpsLost ? "#fff7ed" : "#f5f5f5", border: `1px solid ${state.gpsLost ? "#fed7aa" : "#e0e0e0"}` }}>
              <p className="text-xs font-bold mb-2" style={{ color: "#999", fontSize: "10px", letterSpacing: "0.5px" }}>GPS СИГНАЛ</p>
              <Row>
                <Btn label="📡 Потерять GPS" variant="orange" disabled={state.gpsLost} onClick={() => update({ gpsLost: true, alertLevel: state.alertLevel === "ok" ? "warn" : state.alertLevel, alertMessage: state.alertMessage || "📡 Потеря GPS-сигнала" })} />
                <Btn label="✓ Восстановить" variant="green" disabled={!state.gpsLost} onClick={() => update({ gpsLost: false })} />
              </Row>
            </div>
            <div className="rounded-lg px-3 py-2.5" style={{ background: state.batteryLow ? "#fff7ed" : "#f5f5f5", border: `1px solid ${state.batteryLow ? "#fed7aa" : "#e0e0e0"}` }}>
              <p className="text-xs font-bold mb-2" style={{ color: "#999", fontSize: "10px", letterSpacing: "0.5px" }}>БАТАРЕЯ ({state.batteryLevel}%)</p>
              <Row>
                <Btn label="🔋 100%" variant="green" onClick={() => update({ batteryLevel: 100, batteryLow: false })} />
                <Btn label="🔋 50%" variant="black" onClick={() => update({ batteryLevel: 50, batteryLow: false })} />
                <Btn label="🪫 18%" variant="orange" onClick={() => update({ batteryLevel: 18, batteryLow: true, alertLevel: state.alertLevel === "ok" ? "warn" : state.alertLevel, alertMessage: state.alertMessage || "🔋 Низкий заряд: 18%" })} />
                <Btn label="🪫 5%" variant="red" onClick={() => update({ batteryLevel: 5, batteryLow: true, alertLevel: "alert", alertMessage: "🔋 КРИТИЧЕСКИЙ ЗАРЯД: 5%" })} />
              </Row>
            </div>
            <div className="rounded-lg px-3 py-2.5" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0" }}>
              <p className="text-xs font-bold mb-2" style={{ color: "#999", fontSize: "10px", letterSpacing: "0.5px" }}>ПИТАНИЕ И КОНТРОЛЛЕР</p>
              <Row>
                <Btn label="⚡ Питание OK" variant="green" disabled={state.powerOk !== false} onClick={() => update({ powerOk: true })} />
                <Btn label="⚡ Питание ОШИБКА" variant="red" disabled={state.powerOk === false} onClick={() => update({ powerOk: false, alertLevel: "alert", alertMessage: "⚡ ОТКАЗ ПИТАНИЯ" })} />
              </Row>
              <Row>
                <Btn label="🖥 STM32 ONLINE" variant="green" disabled={state.stmOnline} onClick={() => update({ stmOnline: true })} />
                <Btn label="🖥 STM32 OFFLINE" variant="orange" disabled={!state.stmOnline} onClick={() => update({ stmOnline: false })} />
              </Row>
            </div>
          </div>
        </div>

        {/* ── ОБЩИЙ ЧАТ ── */}
        <div className="card col-span-1 md:col-span-2 xl:col-span-2">
          <SharedChatLight selfFrom="sim" placeholder="Написать в общий чат (от Пульта)..." />
        </div>

        {/* ── ОБРАТНАЯ СВЯЗЬ ── */}
        <div className="card col-span-1">
          <FeedbackChatOperator />
        </div>

      </main>

      {/* ── ШКАЛА ТЕМПЕРАТУРЫ ── */}
      <div className="max-w-7xl mx-auto w-full px-3 sm:px-6 pb-4">
        <div className="card">
          <p className="text-xs font-bold mb-3" style={{ color: "#999", letterSpacing: "1px", fontSize: "10px" }}>ШКАЛА ТЕМПЕРАТУРЫ МОЛОКА</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { range: "< 2°C", label: "Переохлаждение", color: "#2563eb", desc: "Молоко слишком холодное" },
              { range: "2°C — 4°C", label: "НОРМА ✓", color: "#16a34a", desc: "Оптимальная температура" },
              { range: "4°C — 8°C", label: "Выше нормы ⚠", color: "#d97706", desc: "Риск порчи" },
              { range: "> 8°C", label: "ИСПОРЧЕНО ✗", color: "#dc2626", desc: "Не пригодно к использованию" },
            ].map((z) => (
              <div key={z.range} className="rounded-lg p-3" style={{ background: "#f5f5f5", borderLeft: `3px solid ${z.color}` }}>
                <p style={{ color: z.color, fontWeight: 900, fontSize: "13px", margin: "0 0 2px" }}>{z.range}</p>
                <p style={{ color: "#111", fontWeight: 700, fontSize: "11px", margin: "0 0 2px" }}>{z.label}</p>
                <p style={{ color: "#999", fontSize: "10px", margin: 0 }}>{z.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── DEBUG JSON ── */}
      <div className="max-w-7xl mx-auto w-full px-3 sm:px-6 pb-6">
        <details>
          <summary style={{ color: "#aaa", fontSize: "12px", cursor: "pointer", padding: "4px 0", userSelect: "none" }}>🗂 Raw state (JSON)</summary>
          <pre style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", borderRadius: "8px", padding: "14px", fontSize: "11px", color: "#555", overflowX: "auto", marginTop: "8px", lineHeight: 1.5 }}>
            {JSON.stringify({ ...state, seals: state.seals, tempSensors: state.tempSensors }, null, 2)}
          </pre>
        </details>
      </div>

      {/* Footer */}
      <footer style={{ background: "#111111" }}>
        <div className="px-4 sm:px-6 py-3 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>NeMilk · Пульт симуляции</span>
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>© 2026 BONUM</span>
        </div>
      </footer>
    </div>
  );
}

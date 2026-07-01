"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSimState } from "../hooks/useSimState";
import type { Seal, Incident } from "../lib/simState";
import { SharedChatLight } from "../components/SharedChat";

// ─── Logo ─────────────────────────────────────────────────────────────────────
const BonumLogo = ({ small }: { small?: boolean }) => (
  <svg width={small ? 44 : 60} height={small ? 29 : 40} viewBox="0 0 66 44" fill="none">
    <g clipPath="url(#bl_drv)">
      <path d="M8.921 20.95H2.232v-3.518h6.69v3.519zM66 15.19h-1.839c-.334 0-.668.159-.846.453l-4.011 6.72-4.012-6.72c-.178-.294-.512-.453-.846-.453h-.422a1.39 1.39 0 00-1.402 1.404V28.81h1.787a.46.46 0 00.438-.453V18.89l3.3 5.36c.245.249.511.453.845.453h.623c.334 0 .6-.204.845-.453l3.3-5.36v9.467c0 .249.2.453.445.453h1.335a.45.45 0 00.445-.453C66 23.963 66 19.577 66 15.19zm-15.388 0h-1.787a.46.46 0 00-.437.453v10.894h-6.69V15.643a.45.45 0 00-.444-.453h-1.335a.45.45 0 00-.445.453v13.159h9.766c.78 0 1.38-.611 1.38-1.404-.008-4.07-.008-8.139-.008-12.208zm-13.155 0H35.67a.46.46 0 00-.438.453v9.671l-6.266-9.67c-.2-.34-.556-.454-.846-.454h-.422c-.779 0-1.38.612-1.38 1.404V28.81h1.788a.46.46 0 00.437-.453V18.73l6.244 9.626c.2.34.556.453.846.453h.444c.78 0 1.387-.612 1.387-1.404-.007-4.077-.007-8.147-.007-12.216zm-13.156 0h-9.766c-.779 0-1.38.612-1.38 1.404v12.208h9.76c.778 0 1.379-.611 1.379-1.404.007-4.07.007-8.139.007-12.208zm-2.224 11.347h-6.69v-9.082h6.69v9.082zM0 28.81h8.81c1.29 0 2.343-1.042 2.343-2.318v-2.295c0-1.268-1.045-2.318-2.343-2.318v-.09c1.29 0 2.343-1.042 2.343-2.318v-1.978c0-1.269-1.045-2.318-2.343-2.318H.445a.45.45 0 00-.445.453V28.81zm51.962-17.365C48.292 4.628 41.18 0 33 0S17.709 4.628 14.038 11.445h2.625C20.097 5.95 26.126 2.303 33 2.303c6.874 0 12.903 3.646 16.337 9.142h2.625zM33 44c8.18 0 15.291-4.628 18.962-11.445h-2.625c-3.434 5.496-9.47 9.142-16.337 9.142-6.874 0-12.903-3.646-16.337-9.142h-2.625C17.708 39.372 24.82 44 33 44zM8.921 26.56H2.232v-3.813h6.69v3.813z" fill="white"/>
    </g>
    <defs><clipPath id="bl_drv"><path fill="white" d="M0 0h66v44H0z"/></clipPath></defs>
  </svg>
);

// ─── Tanker SVG ────────────────────────────────────────────────────────────────
const SEAL_X = [62, 158, 254, 350, 426];

function TankerSVG({ seals }: { seals: Seal[] }) {
  return (
    <svg viewBox="0 0 540 195" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxHeight: "130px" }}>
      {/* Tank body */}
      <rect x="22" y="58" width="422" height="96" rx="12" fill="#D8D8D8" stroke="#222" strokeWidth="3"/>
      {/* Compartment dividers */}
      <line x1="118" y1="63" x2="118" y2="149" stroke="#222" strokeWidth="2.5"/>
      <line x1="214" y1="63" x2="214" y2="149" stroke="#222" strokeWidth="2.5"/>
      <line x1="310" y1="63" x2="310" y2="149" stroke="#222" strokeWidth="2.5"/>
      {/* Blue hatches */}
      {[70, 166, 262, 358].map((cx, i) => (
        <circle key={i} cx={cx} cy="106" r="31" fill="#5B5BFF" stroke="#222" strokeWidth="2"/>
      ))}
      {/* Dashed fill-level line */}
      <line x1="22" y1="84" x2="444" y2="84" stroke="#444" strokeWidth="1.5" strokeDasharray="10,6" opacity="0.4"/>
      {/* Seal clips on top */}
      {SEAL_X.map((x, i) => {
        const seal = seals[i];
        const isBreached = seal?.broken && !seal?.openedByDispatcher;
        const isOpen = seal?.openedByDispatcher;
        const clipColor = isBreached ? "#dc2626" : isOpen ? "#16a34a" : "#1a1a1a";
        return (
          <g key={i}>
            <rect x={x - 8} y="45" width="16" height="17" rx="3" fill={clipColor} stroke="#000" strokeWidth="1.5"/>
            <rect x={x - 5} y="38" width="10" height="9" rx="2" fill={isBreached ? "#ff4444" : "#333"} stroke="#111" strokeWidth="1"/>
            {isBreached && (
              <text x={x} y="36" textAnchor="middle" fill="#dc2626" fontSize="9" fontWeight="bold">!</text>
            )}
          </g>
        );
      })}
      {/* Trailer wheels */}
      {[98, 174, 330, 386].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy="165" r="18" fill="#E0E0E0" stroke="#222" strokeWidth="3"/>
          <circle cx={cx} cy="165" r="9" fill="#C8C8C8" stroke="#222" strokeWidth="2"/>
          <circle cx={cx} cy="165" r="3.5" fill="#555"/>
        </g>
      ))}
      {/* Hitch */}
      <rect x="2" y="138" width="25" height="8" rx="2" fill="#555" stroke="#222" strokeWidth="1.5"/>
      <circle cx="3" cy="142" r="5" fill="#666" stroke="#222" strokeWidth="1.5"/>
      {/* Landing gear */}
      <rect x="84" y="150" width="8" height="19" fill="#888" stroke="#222" strokeWidth="1.5"/>
      <rect x="79" y="165" width="18" height="5" rx="1" fill="#777"/>
      {/* Cab */}
      <rect x="446" y="46" width="90" height="112" rx="7" fill="#C8C8C8" stroke="#222" strokeWidth="3"/>
      <rect x="454" y="56" width="44" height="34" rx="4" fill="#A8C8E8" stroke="#222" strokeWidth="1.5"/>
      {/* Cab window divider */}
      <line x1="476" y1="56" x2="476" y2="90" stroke="#222" strokeWidth="1.5"/>
      {/* Fifth wheel connector */}
      <rect x="436" y="140" width="20" height="9" rx="2" fill="#888" stroke="#222" strokeWidth="1.5"/>
      {/* Cab wheel */}
      <circle cx="492" cy="165" r="18" fill="#E0E0E0" stroke="#222" strokeWidth="3"/>
      <circle cx="492" cy="165" r="9" fill="#C8C8C8" stroke="#222" strokeWidth="2"/>
      <circle cx="492" cy="165" r="3.5" fill="#555"/>
    </svg>
  );
}

// ─── Modal wrapper ─────────────────────────────────────────────────────────────
function Modal({ onClose, children, wide }: { onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#ffffff", borderRadius: "12px", boxShadow: "0 20px 60px rgba(0,0,0,0.25)", width: "100%", maxWidth: wide ? "660px" : "520px", maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </div>
  );
}

function ModalHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div style={{ padding: "16px 20px", borderBottom: "1px solid #e0e0e0", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
      <p style={{ fontWeight: 700, fontSize: "14px", color: "#111111", margin: 0 }}>{title}</p>
      <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#999999", fontSize: "18px", lineHeight: 1, padding: "2px 6px" }}>×</button>
    </div>
  );
}

// ─── Forecast generator ────────────────────────────────────────────────────────
const OUTDOOR_BY_HOUR = [
  15, 14, 13, 12, 12, 12, 13, 15, 18, 21, 24, 27,
  29, 30, 30, 29, 27, 25, 22, 20, 18, 17, 16, 15,
];

function generateForecasts(currentMilkTemp: number) {
  const now = new Date();
  const results: { time: string; outside: number; milkTemp: number; status: "norm" | "warn" | "critical"; weather: string }[] = [];
  let milkTemp = currentMilkTemp;

  for (let i = 0; i < 24; i++) {
    const t = new Date(now);
    t.setMinutes(0, 0, 0);
    t.setHours(t.getHours() + i);
    const h = t.getHours();
    const outside = OUTDOOR_BY_HOUR[h];

    const diff = outside - milkTemp;
    milkTemp = parseFloat((milkTemp + diff * 0.032).toFixed(1));

    const status: "norm" | "warn" | "critical" = milkTemp > 8 ? "critical" : milkTemp > 4 ? "warn" : "norm";
    const weather = h < 6 || h >= 21 ? "Ночь" : h >= 10 && h <= 17 && outside > 24 ? "Ясно" : "Облачно";

    results.push({
      time: t.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
      outside,
      milkTemp,
      status,
      weather,
    });
  }
  return results;
}

// ─── Incident builder from state ──────────────────────────────────────────────
function buildIncidents(sim: ReturnType<typeof useSimState>["state"]): Incident[] {
  const list: Incident[] = [];
  let id = 1;

  list.push({ id: id++, time: "08:00", type: "system", message: "Рейс начат. Система запущена.", severity: "info" });
  list.push({ id: id++, time: "08:00", type: "system", message: "Все пломбы установлены (5/5 целы).", severity: "info" });

  const seals = sim.seals ?? [];
  for (const s of seals) {
    if (s.openedByDispatcher) {
      list.push({ id: id++, time: s.breakTime ?? "—", type: "seal", message: `Пломба #${s.id} снята диспетчером · км ${s.breakKm}`, severity: "info" });
    } else if (s.broken) {
      list.push({ id: id++, time: s.breakTime ?? "—", type: "seal", message: `ПЛОМБА #${s.id} ВСКРЫТА НЕСАНКЦИОНИРОВАННО · км ${s.breakKm}`, severity: "critical" });
    }
  }

  if (sim.milkLeakDetected) {
    list.push({ id: id++, time: "—", type: "leak", message: `Слив молока зафиксирован. Остаток: ${sim.milkVolume.toLocaleString("ru-RU")} л`, severity: "critical" });
  }
  if (sim.shockDetected) {
    list.push({ id: id++, time: "—", type: "shock", message: `Удар/авария: ${sim.shockG} g (порог: 3 g)`, severity: "critical" });
  }
  if (sim.gpsLost) {
    list.push({ id: id++, time: "—", type: "gps", message: "Потеря GPS-сигнала", severity: "warning" });
  }
  if (sim.batteryLow) {
    list.push({ id: id++, time: "—", type: "battery", message: `Низкий заряд батареи: ${sim.batteryLevel}%`, severity: "warning" });
  }
  if (sim.temperatureNow > 8) {
    list.push({ id: id++, time: "—", type: "temperature", message: `КРИТИЧЕСКАЯ ТЕМПЕРАТУРА: ${sim.temperatureNow.toFixed(1)}°C — молоко испорчено`, severity: "critical" });
  } else if (sim.temperatureNow > 4) {
    list.push({ id: id++, time: "—", type: "temperature", message: `Температура выше нормы: ${sim.temperatureNow.toFixed(1)}°C (норма 2–4°C)`, severity: "warning" });
  }

  if (sim.unsealRequest !== null) {
    const statusText = sim.unsealRequest.status === "approved" ? "одобрен" : sim.unsealRequest.status === "rejected" ? "отклонён" : "ожидает";
    list.push({ id: id++, time: "—", type: "system", message: `Запрос распломбировки: ${statusText}`, severity: "info" });
  }

  return list.reverse();
}

// ─── Drivers list ──────────────────────────────────────────────────────────────
const DRIVERS = [
  { id: 1, name: "Иванов Сергей", flight: "РТ-2047", route: "Ростов → Краснодар", km: "1084", speed: "87", temp: "3.1", status: "ok" as const },
  { id: 2, name: "Петров Андрей", flight: "РТ-1823", route: "Москва → Санкт-Петербург", km: "623", speed: "92", temp: "3.4", status: "ok" as const },
  { id: 3, name: "Сидоров Николай", flight: "РТ-3156", route: "Воронеж → Казань", km: "441", speed: "78", temp: "4.6", status: "warn" as const },
  { id: 4, name: "Кузнецов Алексей", flight: "РТ-4201", route: "Краснодар → Ставрополь", km: "157", speed: "88", temp: "3.8", status: "ok" as const },
  { id: 5, name: "Новиков Дмитрий", flight: "РТ-5012", route: "Екатеринбург → Тюмень", km: "215", speed: "76", temp: "2.9", status: "ok" as const },
];

// ─── Temperature history ────────────────────────────────────────────────────────
const TEMP_HISTORY = [
  { time: "08:00", temp: 3.8 },
  { time: "09:00", temp: 3.9 },
  { time: "10:00", temp: 4.1 },
  { time: "11:00", temp: 4.3 },
  { time: "12:00", temp: 4.0 },
  { time: "13:00", temp: 3.8 },
  { time: "14:00", temp: 3.1 },
];

// ─── Main component ────────────────────────────────────────────────────────────
export default function DriverPage() {
  const { state: sim, update, currentTime } = useSimState();

  const [driverSelectOpen, setDriverSelectOpen] = useState(false);
  const [unsealConfirmOpen, setUnsealConfirmOpen] = useState(false);
  const [unsealSealId, setUnsealSealId] = useState<number | null>(null);
  const [incidentLogOpen, setIncidentLogOpen] = useState(false);
  const [selectedDriverIdx, setSelectedDriverIdx] = useState(0);

  const driver = DRIVERS[selectedDriverIdx];

  const seals: Seal[] = sim.seals?.length === 5 ? sim.seals : Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    code: ["0x4A2F", "0x8B3C", "0xC7E1", "0xF2A9", "0x3D8B"][i],
    broken: false, breakTime: null, breakKm: null, openedByDispatcher: false,
  }));

  const chartData = [...TEMP_HISTORY.slice(0, -1), { time: "14:00", temp: sim.temperatureNow }];
  const maxTemp = Math.max(...chartData.map((d) => d.temp), 5);
  const H = 88;

  const tempColor = sim.temperatureNow > 8 ? "#dc2626" : sim.temperatureNow > 4 ? "#d97706" : "#111111";
  const tempStatus = sim.temperatureNow > 8 ? "ИСПОРЧЕНО" : sim.temperatureNow > 4 ? "Выше нормы" : "Норма";
  const tempStatusBg = sim.temperatureNow > 8 ? "#dc2626" : sim.temperatureNow > 4 ? "#d97706" : "#111111";

  const forecasts = useMemo(() => generateForecasts(sim.temperatureNow), [sim.temperatureNow]);
  const warnForecast = forecasts.find((f) => f.status === "warn");
  const critForecast = forecasts.find((f) => f.status === "critical");

  const incidents = useMemo(() => buildIncidents(sim), [sim]);

  function handleUnsealRequest(sealId: number) {
    const now = new Date().toISOString();
    update({ unsealRequest: { requestedAt: now, requestedBy: "driver", status: "pending" } });
    void fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ from: "driver", text: `🔓 Водитель запросил распломбировку пломбы #${sealId}` }) });
    setUnsealConfirmOpen(false);
    setUnsealSealId(null);
  }

  const badgeDotColor = sim.alertLevel === "alert" ? "#dc2626" : sim.alertLevel === "warn" ? "#d97706" : "white";
  const badgeText = sim.alertLevel === "alert" ? "ТРЕВОГА" : sim.alertLevel === "warn" ? "ВНИМАНИЕ" : "В пути";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#f0f0f0" }}>

      {/* ── HEADER ── */}
      <header style={{ background: "#111111" }}>
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/"><BonumLogo small /></Link>
            <div className="hidden sm:block w-px h-7" style={{ background: "rgba(255,255,255,0.15)" }} />
            <div className="hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight">{driver.name}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Водитель · Рейс #{driver.flight}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.1)" }}>
              <span className="w-1.5 h-1.5 rounded-full pulse-slow" style={{ background: badgeDotColor }} />
              <span className="text-xs font-semibold text-white">{badgeText}</span>
            </div>
            <Link href="/" className="text-xs font-medium px-2.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}>Выйти</Link>
          </div>
        </div>
        <div style={{ background: "#1c1c1c", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="px-4 sm:px-6 py-2 max-w-7xl mx-auto overflow-x-auto">
            <div className="flex gap-4 text-xs whitespace-nowrap" style={{ color: "rgba(255,255,255,0.45)" }}>
              <span>📍 М4, км {driver.km}</span>
              <span>🚛 {driver.speed} км/ч</span>
              <span>📦 Молоко, {sim.milkVolume.toLocaleString("ru-RU")} л</span>
              <span>{driver.route}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── БАННЕР РАСПЛОМБИРОВКИ ── */}
      {sim.unsealRequest !== null && (
        <div style={{ background: sim.unsealRequest.status === "approved" ? "#16a34a" : sim.unsealRequest.status === "rejected" ? "#555" : "#d97706", padding: "10px 24px" }}>
          <div className="max-w-7xl mx-auto">
            <p className="text-sm font-semibold text-white">
              {sim.unsealRequest.status === "approved" && "✅ Распломбировка разрешена диспетчером"}
              {sim.unsealRequest.status === "rejected" && "Запрос отклонён, попробуйте позже"}
              {sim.unsealRequest.status === "pending" && "⏳ Запрос на распломбировку отправлен диспетчеру..."}
            </p>
          </div>
        </div>
      )}

      {/* ── CONTENT ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 content-start">

        {/* ── ТЕМПЕРАТУРА ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Температура молока</p>
            <span className="text-xs px-2.5 py-1 rounded font-bold" style={{ background: tempStatusBg, color: "#fff" }}>{tempStatus}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: "При заливе", value: "3.8°C", dark: true, color: "#ffffff" },
              { label: "Сейчас", value: `${sim.temperatureNow.toFixed(1)}°C`, dark: false, color: tempColor },
              { label: "При сливе", value: "—", dark: false, color: "#cccccc" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg p-2 sm:p-3 text-center" style={{ background: item.dark ? "#111111" : "#f5f5f5", border: "1px solid " + (item.dark ? "#111111" : "#e0e0e0") }}>
                <p className="text-xs mb-1 leading-tight" style={{ color: item.dark ? "rgba(255,255,255,0.5)" : "#999999", fontSize: "10px" }}>{item.label}</p>
                <p className="font-black" style={{ fontSize: "clamp(14px,4vw,20px)", color: item.color, transition: "color 0.3s" }}>{item.value}</p>
              </div>
            ))}
          </div>

          {/* Норма 2–4°C */}
          <div className="rounded-lg px-3 py-2 mb-3 flex items-center gap-2" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0" }}>
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: sim.temperatureNow >= 2 && sim.temperatureNow <= 4 ? "#16a34a" : "#dc2626" }} />
            <p className="text-xs" style={{ color: "#555555" }}>
              Норма: <strong>2°C — 4°C</strong>
              {sim.temperatureNow < 2 && " · Ниже нормы"}
              {sim.temperatureNow > 4 && sim.temperatureNow <= 8 && " · Выше нормы"}
              {sim.temperatureNow > 8 && " · КРИТИЧНО"}
            </p>
          </div>

          {/* График */}
          <div className="rounded-lg p-3" style={{ background: "#f5f5f5" }}>
            <p className="text-xs font-bold mb-2" style={{ color: "#999999", letterSpacing: "1px", fontSize: "10px" }}>ГРАФИК ТЕМПЕРАТУРЫ</p>
            <svg width="100%" height={H} viewBox={`0 0 ${chartData.length * 40} ${H}`} preserveAspectRatio="none">
              <defs>
                <linearGradient id="tgd_drv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111111" stopOpacity="0.12"/>
                  <stop offset="100%" stopColor="#111111" stopOpacity="0.01"/>
                </linearGradient>
              </defs>
              {/* Полоса нормы 2–4°C */}
              <rect
                x="0" y={H - ((4 / (maxTemp + 1)) * (H - 12) + 6)}
                width={chartData.length * 40}
                height={Math.abs(((4 / (maxTemp + 1)) * (H - 12)) - ((2 / (maxTemp + 1)) * (H - 12)))}
                fill="rgba(22,163,74,0.08)"
              />
              <polygon
                points={[...chartData.map((d, i) => `${i * 40 + 20},${H - ((d.temp / (maxTemp + 1)) * (H - 12) + 6)}`), `${(chartData.length - 1) * 40 + 20},${H}`, `20,${H}`].join(" ")}
                fill="url(#tgd_drv)"
              />
              <polyline
                points={chartData.map((d, i) => `${i * 40 + 20},${H - ((d.temp / (maxTemp + 1)) * (H - 12) + 6)}`).join(" ")}
                fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              />
              {chartData.map((d, i) => (
                <circle key={d.time + i} cx={i * 40 + 20} cy={H - ((d.temp / (maxTemp + 1)) * (H - 12) + 6)} r="3.5"
                  fill={d.temp > 4 ? "#dc2626" : "white"} stroke={d.temp > 4 ? "#dc2626" : "#111111"} strokeWidth="2"/>
              ))}
            </svg>
            <div className="flex justify-between mt-1">
              {chartData.map((d) => (<span key={d.time} style={{ color: "#aaaaaa", fontSize: "9px" }}>{d.time}</span>))}
            </div>
          </div>
        </div>

        {/* ── ПРОГНОЗЫ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Прогноз на 24 часа</p>
            <span className="text-xs px-2.5 py-1 rounded" style={{ background: "#f5f5f5", color: "#777777" }}>{new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</span>
          </div>

          {/* Предупреждение о рисках */}
          <div className="flex flex-col gap-2 mb-3">
            {warnForecast && (
              <div className="rounded-lg px-3 py-2 flex items-center gap-2" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
                <span style={{ fontSize: "14px" }}>⚠️</span>
                <p className="text-xs" style={{ color: "#c2410c" }}>Температура &gt;4°C ожидается в <strong>{warnForecast.time}</strong> (+{warnForecast.outside}°C на улице)</p>
              </div>
            )}
            {critForecast && (
              <div className="rounded-lg px-3 py-2 flex items-center gap-2" style={{ background: "#fef2f2", border: "1px solid #fecaca" }}>
                <span style={{ fontSize: "14px" }}>🌡</span>
                <p className="text-xs" style={{ color: "#dc2626" }}>Риск порчи &gt;8°C — в <strong>{critForecast.time}</strong> (+{critForecast.outside}°C на улице)</p>
              </div>
            )}
            {!warnForecast && !critForecast && (
              <div className="rounded-lg px-3 py-2 flex items-center gap-2" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                <p className="text-xs" style={{ color: "#16a34a" }}>Молоко в норме на ближайшие 24 ч.</p>
              </div>
            )}
          </div>

          <div className="overflow-x-auto -mx-1 rounded-lg">
            <table className="data-table w-full" style={{ minWidth: "280px" }}>
              <thead>
                <tr>
                  <th className="text-left">Время</th>
                  <th className="text-left">Погода</th>
                  <th className="text-right">Улица</th>
                  <th className="text-right">Молоко</th>
                </tr>
              </thead>
              <tbody>
                {forecasts.slice(0, 12).map((f, i) => (
                  <tr key={i}>
                    <td className="font-semibold" style={{ color: "#111111" }}>{f.time}</td>
                    <td>{f.weather}</td>
                    <td className="text-right">+{f.outside}°C</td>
                    <td className="text-right font-bold" style={{ color: f.status === "critical" ? "#dc2626" : f.status === "warn" ? "#d97706" : "#111111" }}>
                      {f.milkTemp}°C
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── КАРТИНКА ЦИСТЕРНЫ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Состояние цистерны</p>
            <span className="text-xs font-medium" style={{ color: "#777" }}>5 пломб</span>
          </div>
          <div className="rounded-xl overflow-hidden p-2" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0" }}>
            <TankerSVG seals={seals} />
          </div>
          <div className="grid grid-cols-5 gap-1 mt-2">
            {seals.map((s) => {
              const broken = s.broken && !s.openedByDispatcher;
              const open = s.openedByDispatcher;
              return (
                <div key={s.id} className="rounded text-center py-1" style={{ background: broken ? "#fef2f2" : open ? "#f0fdf4" : "#f5f5f5", border: `1px solid ${broken ? "#fecaca" : open ? "#bbf7d0" : "#e0e0e0"}` }}>
                  <p style={{ fontSize: "9px", color: "#999", marginBottom: "2px" }}>#{s.id}</p>
                  <p style={{ fontSize: "10px", fontWeight: 700, color: broken ? "#dc2626" : open ? "#16a34a" : "#111" }}>
                    {broken ? "✗" : open ? "○" : "✓"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── ПЛОМБЫ ── */}
        <div className="card md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Пломбы ({seals.filter((s) => !s.broken).length}/5 целы)</p>
            <span className="badge-ok">{seals.every((s) => !s.broken) ? "Все целы" : "Нарушение"}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-3">
            {seals.map((s) => {
              const broken = s.broken && !s.openedByDispatcher;
              const openByDisp = s.openedByDispatcher;
              const bg = broken ? "#fef2f2" : openByDisp ? "#f0fdf4" : "#f5f5f5";
              const border = broken ? "#fecaca" : openByDisp ? "#bbf7d0" : "#e0e0e0";
              const valueColor = broken ? "#dc2626" : openByDisp ? "#16a34a" : "#111111";
              const valueText = broken ? "ВСКРЫТА" : openByDisp ? "ОТКРЫТА диспетчером" : "Цела";

              return (
                <div key={s.id} className={`rounded-xl p-3 flex flex-col gap-1 ${broken ? "gentle-pulse" : ""}`} style={{ background: bg, border: `1px solid ${border}` }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded flex items-center justify-center font-bold text-xs text-white shrink-0" style={{ background: broken ? "#dc2626" : openByDisp ? "#16a34a" : "#111111" }}>
                        {s.id}
                      </div>
                      <span className="text-xs font-semibold" style={{ color: "#111" }}>Люк #{s.id}</span>
                    </div>
                    <span className="text-xs font-bold" style={{ color: valueColor }}>{valueText}</span>
                  </div>
                  <p className="text-xs font-mono" style={{ color: "#777" }}>{s.code}</p>
                  {s.broken && (
                    <p className="text-xs" style={{ color: broken ? "#dc2626" : "#16a34a" }}>
                      {s.breakTime} · км {s.breakKm}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Запрос распломбировки */}
          {sim.unsealRequest === null && (
            <button
              onClick={() => { setUnsealConfirmOpen(true); setUnsealSealId(1); }}
              className="w-full text-xs font-semibold rounded-lg px-3 py-2.5 text-left"
              style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#555555", cursor: "pointer" }}
            >
              🔓 Запросить распломбировку у диспетчера
            </button>
          )}
        </div>

        {/* ── ЛОГ АВАРИЙ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Лог аварий</p>
            <div className="flex items-center gap-2">
              {incidents.some((i) => i.severity === "critical") && (
                <span className="text-xs px-2 py-0.5 rounded font-bold" style={{ background: "#dc2626", color: "#fff" }}>
                  {incidents.filter((i) => i.severity === "critical").length} крит.
                </span>
              )}
              <button onClick={() => setIncidentLogOpen(true)} className="text-xs px-2 py-1 rounded font-medium" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#777777", cursor: "pointer" }}>
                Всё →
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {incidents.slice(0, 5).map((inc) => {
              const colors = { critical: "#dc2626", warning: "#d97706", info: "#555555" };
              const icons = { seal: "🔐", temperature: "🌡", shock: "💥", gps: "📡", battery: "🔋", leak: "💧", system: "⚙️" };
              return (
                <div key={inc.id} className="rounded-lg px-3 py-2 flex items-start gap-2" style={{ background: "#f5f5f5", border: `1px solid ${inc.severity === "critical" ? "#fecaca" : "#e0e0e0"}` }}>
                  <span style={{ fontSize: "12px", marginTop: "1px", flexShrink: 0 }}>{icons[inc.type]}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium" style={{ color: colors[inc.severity] }}>{inc.message}</p>
                    {inc.time !== "—" && <p className="text-xs mt-0.5" style={{ color: "#999" }}>{inc.time}</p>}
                  </div>
                </div>
              );
            })}
            {incidents.length === 0 && (
              <p className="text-xs text-center py-4" style={{ color: "#bbbbbb" }}>Аварий не зафиксировано</p>
            )}
          </div>
        </div>

        {/* ── ОБЩИЙ ЧАТ ── */}
        <div className="card col-span-1 md:col-span-2 xl:col-span-3">
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => setDriverSelectOpen(true)} className="text-xs px-2.5 py-1.5 rounded font-medium" style={{ background: "#111111", color: "#fff" }}>
              👥 {driver.name}
            </button>
          </div>
          <SharedChatLight selfFrom="driver" placeholder="Написать в общий чат..." />
        </div>

      </main>

      {/* Footer */}
      <footer style={{ background: "#111111" }}>
        <div className="px-4 sm:px-6 py-3 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1">
          <span className="text-xs text-center sm:text-left" style={{ color: "rgba(255,255,255,0.3)" }}>NeMilk · Рейс #{driver.flight} · Водитель</span>
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>© 2026 BONUM</span>
        </div>
      </footer>

      {/* ── МОДАЛКА: выбор водителя ── */}
      {driverSelectOpen && (
        <Modal onClose={() => setDriverSelectOpen(false)} wide>
          <ModalHeader title="Активные водители — выберите рейс" onClose={() => setDriverSelectOpen(false)} />
          <div style={{ padding: "16px 20px", overflowY: "auto" }}>
            <div className="flex flex-col gap-3">
              {DRIVERS.map((d, idx) => (
                <button key={d.id} onClick={() => { setSelectedDriverIdx(idx); setDriverSelectOpen(false); }} className="rounded-xl p-4 text-left transition-all" style={{ background: idx === selectedDriverIdx ? "#111111" : "#f5f5f5", border: `2px solid ${idx === selectedDriverIdx ? "#111111" : "#e0e0e0"}`, cursor: "pointer" }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm" style={{ color: idx === selectedDriverIdx ? "#fff" : "#111111" }}>{d.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: idx === selectedDriverIdx ? "rgba(255,255,255,0.5)" : "#777" }}>Рейс #{d.flight} · {d.route}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold" style={{ color: d.status === "warn" ? "#d97706" : idx === selectedDriverIdx ? "#fff" : "#111111" }}>🌡 {d.temp}°C</p>
                      <p className="text-xs mt-0.5" style={{ color: idx === selectedDriverIdx ? "rgba(255,255,255,0.4)" : "#999" }}>км {d.km} · {d.speed} км/ч</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* ── МОДАЛКА: подтверждение запроса распломбировки ── */}
      {unsealConfirmOpen && (
        <Modal onClose={() => setUnsealConfirmOpen(false)}>
          <ModalHeader title="Запрос распломбировки" onClose={() => setUnsealConfirmOpen(false)} />
          <div style={{ padding: "20px" }}>
            <p className="text-sm mb-1" style={{ color: "#111111" }}>Запрос на открытие пломбы #{unsealSealId ?? 1}</p>
            <p className="text-xs mb-5" style={{ color: "#777777" }}>Заявка будет отправлена диспетчеру. Открытие возможно только с его разрешения.</p>
            <div className="flex flex-col gap-2">
              {seals.filter((s) => !s.broken).map((s) => (
                <button key={s.id} onClick={() => handleUnsealRequest(s.id)} className="w-full py-2.5 rounded-lg font-bold text-sm text-white" style={{ background: "#111111" }}>
                  🔓 Запросить открытие пломбы #{s.id}
                </button>
              ))}
              <button onClick={() => setUnsealConfirmOpen(false)} className="w-full py-2.5 rounded-lg font-bold text-sm" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#555555" }}>
                Отмена
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ── МОДАЛКА: полный лог аварий ── */}
      {incidentLogOpen && (
        <Modal onClose={() => setIncidentLogOpen(false)}>
          <ModalHeader title={`Лог аварий · Рейс #${driver.flight}`} onClose={() => setIncidentLogOpen(false)} />
          <div style={{ padding: "16px 20px", overflowY: "auto" }}>
            {incidents.map((inc) => {
              const colors = { critical: "#dc2626", warning: "#d97706", info: "#555555" };
              const icons = { seal: "🔐", temperature: "🌡", shock: "💥", gps: "📡", battery: "🔋", leak: "💧", system: "⚙️" };
              return (
                <div key={inc.id} className="flex gap-3 mb-3 pb-3" style={{ borderBottom: "1px solid #f0f0f0" }}>
                  <span style={{ fontSize: "16px", flexShrink: 0, marginTop: "2px" }}>{icons[inc.type]}</span>
                  <div>
                    <p className="text-sm font-medium" style={{ color: colors[inc.severity] }}>{inc.message}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#999" }}>{inc.time !== "—" ? inc.time : "только что"} · {inc.type}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Modal>
      )}
    </div>
  );
}

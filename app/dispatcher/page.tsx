"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSimState } from "../hooks/useSimState";
import type { Seal, Incident } from "../lib/simState";
import { SharedChatLight } from "../components/SharedChat";

// ─── Logo ─────────────────────────────────────────────────────────────────────
const BonumLogo = ({ small }: { small?: boolean }) => (
  <svg width={small ? 44 : 60} height={small ? 29 : 40} viewBox="0 0 66 44" fill="none">
    <g clipPath="url(#bl_dsp)">
      <path d="M8.921 20.95H2.232v-3.518h6.69v3.519zM66 15.19h-1.839c-.334 0-.668.159-.846.453l-4.011 6.72-4.012-6.72c-.178-.294-.512-.453-.846-.453h-.422a1.39 1.39 0 00-1.402 1.404V28.81h1.787a.46.46 0 00.438-.453V18.89l3.3 5.36c.245.249.511.453.845.453h.623c.334 0 .6-.204.845-.453l3.3-5.36v9.467c0 .249.2.453.445.453h1.335a.45.45 0 00.445-.453C66 23.963 66 19.577 66 15.19zm-15.388 0h-1.787a.46.46 0 00-.437.453v10.894h-6.69V15.643a.45.45 0 00-.444-.453h-1.335a.45.45 0 00-.445.453v13.159h9.766c.78 0 1.38-.611 1.38-1.404-.008-4.07-.008-8.139-.008-12.208zm-13.155 0H35.67a.46.46 0 00-.438.453v9.671l-6.266-9.67c-.2-.34-.556-.454-.846-.454h-.422c-.779 0-1.38.612-1.38 1.404V28.81h1.788a.46.46 0 00.437-.453V18.73l6.244 9.626c.2.34.556.453.846.453h.444c.78 0 1.387-.612 1.387-1.404-.007-4.077-.007-8.147-.007-12.216zm-13.156 0h-9.766c-.779 0-1.38.612-1.38 1.404v12.208h9.76c.778 0 1.379-.611 1.379-1.404.007-4.07.007-8.139.007-12.208zm-2.224 11.347h-6.69v-9.082h6.69v9.082zM0 28.81h8.81c1.29 0 2.343-1.042 2.343-2.318v-2.295c0-1.268-1.045-2.318-2.343-2.318v-.09c1.29 0 2.343-1.042 2.343-2.318v-1.978c0-1.269-1.045-2.318-2.343-2.318H.445a.45.45 0 00-.445.453V28.81zm51.962-17.365C48.292 4.628 41.18 0 33 0S17.709 4.628 14.038 11.445h2.625C20.097 5.95 26.126 2.303 33 2.303c6.874 0 12.903 3.646 16.337 9.142h2.625zM33 44c8.18 0 15.291-4.628 18.962-11.445h-2.625c-3.434 5.496-9.47 9.142-16.337 9.142-6.874 0-12.903-3.646-16.337-9.142h-2.625C17.708 39.372 24.82 44 33 44zM8.921 26.56H2.232v-3.813h6.69v3.813z" fill="white"/>
    </g>
    <defs><clipPath id="bl_dsp"><path fill="white" d="M0 0h66v44H0z"/></clipPath></defs>
  </svg>
);

// ─── Tanker SVG ────────────────────────────────────────────────────────────────
const SEAL_X = [62, 158, 254, 350, 426];

function TankerSVG({ seals }: { seals: Seal[] }) {
  return (
    <svg viewBox="0 0 540 195" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxHeight: "130px" }}>
      <rect x="22" y="58" width="422" height="96" rx="12" fill="#D8D8D8" stroke="#222" strokeWidth="3"/>
      <line x1="118" y1="63" x2="118" y2="149" stroke="#222" strokeWidth="2.5"/>
      <line x1="214" y1="63" x2="214" y2="149" stroke="#222" strokeWidth="2.5"/>
      <line x1="310" y1="63" x2="310" y2="149" stroke="#222" strokeWidth="2.5"/>
      {[70, 166, 262, 358].map((cx, i) => (
        <circle key={i} cx={cx} cy="106" r="31" fill="#5B5BFF" stroke="#222" strokeWidth="2"/>
      ))}
      <line x1="22" y1="84" x2="444" y2="84" stroke="#444" strokeWidth="1.5" strokeDasharray="10,6" opacity="0.4"/>
      {SEAL_X.map((x, i) => {
        const seal = seals[i];
        const isBreached = seal?.broken && !seal?.openedByDispatcher;
        const isOpen = seal?.openedByDispatcher;
        const clipColor = isBreached ? "#dc2626" : isOpen ? "#16a34a" : "#1a1a1a";
        return (
          <g key={i}>
            <rect x={x - 8} y="45" width="16" height="17" rx="3" fill={clipColor} stroke="#000" strokeWidth="1.5"/>
            <rect x={x - 5} y="38" width="10" height="9" rx="2" fill={isBreached ? "#ff4444" : "#333"} stroke="#111" strokeWidth="1"/>
            {isBreached && <text x={x} y="36" textAnchor="middle" fill="#dc2626" fontSize="9" fontWeight="bold">!</text>}
          </g>
        );
      })}
      {[98, 174, 330, 386].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy="165" r="18" fill="#E0E0E0" stroke="#222" strokeWidth="3"/>
          <circle cx={cx} cy="165" r="9" fill="#C8C8C8" stroke="#222" strokeWidth="2"/>
          <circle cx={cx} cy="165" r="3.5" fill="#555"/>
        </g>
      ))}
      <rect x="2" y="138" width="25" height="8" rx="2" fill="#555" stroke="#222" strokeWidth="1.5"/>
      <circle cx="3" cy="142" r="5" fill="#666" stroke="#222" strokeWidth="1.5"/>
      <rect x="84" y="150" width="8" height="19" fill="#888" stroke="#222" strokeWidth="1.5"/>
      <rect x="79" y="165" width="18" height="5" rx="1" fill="#777"/>
      <rect x="446" y="46" width="90" height="112" rx="7" fill="#C8C8C8" stroke="#222" strokeWidth="3"/>
      <rect x="454" y="56" width="44" height="34" rx="4" fill="#A8C8E8" stroke="#222" strokeWidth="1.5"/>
      <line x1="476" y1="56" x2="476" y2="90" stroke="#222" strokeWidth="1.5"/>
      <rect x="436" y="140" width="20" height="9" rx="2" fill="#888" stroke="#222" strokeWidth="1.5"/>
      <circle cx="492" cy="165" r="18" fill="#E0E0E0" stroke="#222" strokeWidth="3"/>
      <circle cx="492" cy="165" r="9" fill="#C8C8C8" stroke="#222" strokeWidth="2"/>
      <circle cx="492" cy="165" r="3.5" fill="#555"/>
    </svg>
  );
}

// ─── Modal ─────────────────────────────────────────────────────────────────────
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
    milkTemp = parseFloat((milkTemp + (outside - milkTemp) * 0.032).toFixed(1));
    const status: "norm" | "warn" | "critical" = milkTemp > 8 ? "critical" : milkTemp > 4 ? "warn" : "norm";
    const weather = h < 6 || h >= 21 ? "Ночь" : h >= 10 && h <= 17 && outside > 24 ? "Ясно" : "Облачно";
    results.push({ time: t.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }), outside, milkTemp, status, weather });
  }
  return results;
}

// ─── Incidents ─────────────────────────────────────────────────────────────────
function buildIncidents(sim: ReturnType<typeof useSimState>["state"]): Incident[] {
  const list: Incident[] = [];
  let id = 1;
  list.push({ id: id++, time: "08:00", type: "system", message: "Рейс начат. Система запущена.", severity: "info" });
  list.push({ id: id++, time: "08:00", type: "system", message: "Все пломбы установлены (5/5 целы).", severity: "info" });
  const seals = sim.seals ?? [];
  for (const s of seals) {
    if (s.openedByDispatcher) {
      list.push({ id: id++, time: s.breakTime ?? "—", type: "seal", message: `Диспетчер снял пломбу #${s.id} · км ${s.breakKm}`, severity: "info" });
    } else if (s.broken) {
      list.push({ id: id++, time: s.breakTime ?? "—", type: "seal", message: `ПЛОМБА #${s.id} ВСКРЫТА НЕСАНКЦИОНИРОВАННО · км ${s.breakKm}`, severity: "critical" });
    }
  }
  if (sim.milkLeakDetected) list.push({ id: id++, time: "—", type: "leak", message: `Слив молока: ${sim.milkVolume.toLocaleString("ru-RU")} л`, severity: "critical" });
  if (sim.shockDetected) list.push({ id: id++, time: "—", type: "shock", message: `Удар: ${sim.shockG} g (порог 3 g)`, severity: "critical" });
  if (sim.gpsLost) list.push({ id: id++, time: "—", type: "gps", message: "Потеря GPS-сигнала", severity: "warning" });
  if (sim.batteryLow) list.push({ id: id++, time: "—", type: "battery", message: `Низкий заряд: ${sim.batteryLevel}%`, severity: "warning" });
  if (sim.temperatureNow > 8) list.push({ id: id++, time: "—", type: "temperature", message: `МОЛОКО ИСПОРЧЕНО: ${sim.temperatureNow.toFixed(1)}°C`, severity: "critical" });
  else if (sim.temperatureNow > 4) list.push({ id: id++, time: "—", type: "temperature", message: `Температура выше нормы: ${sim.temperatureNow.toFixed(1)}°C`, severity: "warning" });
  if (sim.unsealRequest) {
    const st = sim.unsealRequest.status === "approved" ? "одобрен" : sim.unsealRequest.status === "rejected" ? "отклонён" : "ожидает";
    list.push({ id: id++, time: "—", type: "system", message: `Запрос распломбировки от водителя: ${st}`, severity: "info" });
  }
  return list.reverse();
}

// ─── Drivers ─────────────────────────────────────────────────────────────────
const DRIVERS = [
  { id: 1, name: "Иванов Сергей", flight: "РТ-2047", route: "Ростов → Краснодар", km: 1084, lat: "47.2357° с.ш.", lon: "39.7015° в.д.", speed: 87, temp: 3.1, status: "ok" as const, arrived: "~16:45" },
  { id: 2, name: "Петров Андрей", flight: "РТ-1823", route: "Москва → Санкт-Петербург", km: 623, lat: "57.6218° с.ш.", lon: "34.3042° в.д.", speed: 92, temp: 3.4, status: "ok" as const, arrived: "~17:20" },
  { id: 3, name: "Сидоров Николай", flight: "РТ-3156", route: "Воронеж → Казань", km: 441, lat: "52.9715° с.ш.", lon: "43.1178° в.д.", speed: 78, temp: 4.6, status: "warn" as const, arrived: "~18:10" },
  { id: 4, name: "Кузнецов Алексей", flight: "РТ-4201", route: "Краснодар → Ставрополь", km: 157, lat: "45.1027° с.ш.", lon: "38.9747° в.д.", speed: 88, temp: 3.8, status: "ok" as const, arrived: "~15:55" },
  { id: 5, name: "Новиков Дмитрий", flight: "РТ-5012", route: "Екатеринбург → Тюмень", km: 215, lat: "56.8415° с.ш.", lon: "61.5872° в.д.", speed: 76, temp: 2.9, status: "ok" as const, arrived: "~19:30" },
];

const TEMP_HISTORY = [
  { time: "08:00", temp: 3.8 }, { time: "09:00", temp: 3.9 },
  { time: "10:00", temp: 4.1 }, { time: "11:00", temp: 4.3 },
  { time: "12:00", temp: 4.0 }, { time: "13:00", temp: 3.8 },
  { time: "14:00", temp: 3.1 },
];

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function DispatcherPage() {
  const { state: sim, update, currentTime } = useSimState();

  const [driverSelectOpen, setDriverSelectOpen] = useState(true);
  const [selectedDriverIdx, setSelectedDriverIdx] = useState<number | null>(null);
  const [incidentLogOpen, setIncidentLogOpen] = useState(false);

  const driver = selectedDriverIdx !== null ? DRIVERS[selectedDriverIdx] : null;

  const seals: Seal[] = sim.seals?.length === 5 ? sim.seals : Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    code: ["0x4A2F", "0x8B3C", "0xC7E1", "0xF2A9", "0x3D8B"][i],
    broken: false, breakTime: null, breakKm: null, openedByDispatcher: false,
  }));

  const chartData = [...TEMP_HISTORY.slice(0, -1), { time: "14:00", temp: sim.temperatureNow }];
  const maxTemp = Math.max(...chartData.map((d) => d.temp), 5);
  const H = 88;

  const forecasts = useMemo(() => generateForecasts(sim.temperatureNow), [sim.temperatureNow]);
  const warnForecast = forecasts.find((f) => f.status === "warn");
  const critForecast = forecasts.find((f) => f.status === "critical");
  const incidents = useMemo(() => buildIncidents(sim), [sim]);

  const tempColor = sim.temperatureNow > 8 ? "#dc2626" : sim.temperatureNow > 4 ? "#d97706" : "#111111";
  const tempStatusBg = sim.temperatureNow > 8 ? "#dc2626" : sim.temperatureNow > 4 ? "#d97706" : "#111111";
  const tempStatusText = sim.temperatureNow > 8 ? "ИСПОРЧЕНО" : sim.temperatureNow > 4 ? "Выше нормы" : "Норма";

  function handleApprove() {
    const t = currentTime();
    const newSeals = seals.map((s) => s.id === 1 ? { ...s, broken: true, openedByDispatcher: true, breakTime: t, breakKm: driver?.km ?? 1084 } : s);
    update({
      unsealRequest: { ...(sim.unsealRequest ?? { requestedAt: new Date().toISOString(), requestedBy: "driver" }), status: "approved" },
      unsealApprovedAt: t,
      seals: newSeals,
    });
    void fetch("/api/commands", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ command: "OPEN_SEAL" }) });
    void fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ from: "dispatcher", text: "✅ Диспетчер разрешил распломбировку" }) });
  }

  function handleReject() {
    update({ unsealRequest: { ...(sim.unsealRequest ?? { requestedAt: new Date().toISOString(), requestedBy: "driver" }), status: "rejected" } });
    void fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ from: "dispatcher", text: "❌ Диспетчер отклонил запрос" }) });
  }

  function toggleSeal(sealId: number) {
    const t = currentTime();
    const newSeals = seals.map((s) => {
      if (s.id !== sealId) return s;
      if (s.openedByDispatcher) {
        return { ...s, broken: false, openedByDispatcher: false, breakTime: null, breakKm: null };
      }
      return { ...s, broken: true, openedByDispatcher: true, breakTime: t, breakKm: driver?.km ?? 1084 };
    });
    update({ seals: newSeals });
    const seal = seals.find((s) => s.id === sealId);
    const action = seal?.openedByDispatcher ? "запломбировал" : "распломбировал";
    void fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ from: "dispatcher", text: `🔐 Диспетчер ${action} пломбу #${sealId}` }) });
  }

  function downloadReport() {
    const lines = [
      "════════════════════════════",
      `  ОТЧЁТ О РЕЙСЕ #${driver?.flight ?? "—"}`,
      "════════════════════════════",
      `Дата: ${new Date().toLocaleDateString("ru-RU")}`,
      `Водитель: ${driver?.name ?? "—"}`,
      `Маршрут: ${driver?.route ?? "—"}`,
      "", "── ТЕМПЕРАТУРА ──",
      "При заливе: 3.8°C",
      ...chartData.map((d) => `  ${d.time} → ${d.temp.toFixed(1)}°C`),
      "", "── ПЛОМБЫ ──",
      ...seals.map((s) => `  Пломба #${s.id} (${s.code}): ${s.openedByDispatcher ? "открыта диспетчером" : s.broken ? "ВСКРЫТА" : "цела"}`),
      "", "── ИНЦИДЕНТЫ ──",
      ...incidents.map((i) => `  [${i.time}] ${i.message}`),
      "", "NeMilk v1.0.0 · BONUM",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `NeMilk_${driver?.flight ?? "report"}.txt`; a.click();
    URL.revokeObjectURL(url);
  }

  if (selectedDriverIdx === null || driverSelectOpen) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: "#f0f0f0" }}>
        <header style={{ background: "#111111" }}>
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <Link href="/"><BonumLogo small /></Link>
              <div className="hidden sm:block w-px h-7" style={{ background: "rgba(255,255,255,0.15)" }} />
              <div className="hidden sm:block">
                <p className="text-white font-bold text-sm">Петрова Анна</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Диспетчер · Смена 2</p>
              </div>
            </div>
            <Link href="/" className="text-xs font-medium px-2.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}>Выйти</Link>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-xl">
            <div className="card mb-4">
              <p className="font-bold text-base mb-1" style={{ color: "#111111" }}>Выберите водителя для мониторинга</p>
              <p className="text-xs" style={{ color: "#777" }}>Активных рейсов: {DRIVERS.length}</p>
            </div>
            <div className="flex flex-col gap-3">
              {DRIVERS.map((d, idx) => (
                <button key={d.id} onClick={() => { setSelectedDriverIdx(idx); setDriverSelectOpen(false); }} className="card text-left" style={{ cursor: "pointer", border: "2px solid #e0e0e0", transition: "border-color 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#111")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#e0e0e0")}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm" style={{ color: "#111111" }}>{d.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: "#777" }}>#{d.flight} · {d.route}</p>
                      <p className="text-xs mt-0.5" style={{ color: "#999" }}>📍 {d.lat}, {d.lon} · км {d.km} · {d.speed} км/ч</p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <p className="font-bold text-sm" style={{ color: d.status === "warn" ? "#d97706" : "#111111" }}>🌡 {d.temp}°C</p>
                      <p className="text-xs mt-1" style={{ color: "#999" }}>Приб. {d.arrived}</p>
                      {d.status === "warn" && (
                        <span className="text-xs px-2 py-0.5 rounded font-bold mt-1 inline-block" style={{ background: "#fff7ed", color: "#d97706", border: "1px solid #fed7aa" }}>Внимание</span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </main>

        <footer style={{ background: "#111111" }}>
          <div className="px-4 sm:px-6 py-3 max-w-7xl mx-auto">
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>NeMilk · Диспетчер · Петрова Анна</span>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#f0f0f0" }}>

      {/* ── HEADER ── */}
      <header style={{ background: "#111111" }}>
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/"><BonumLogo small /></Link>
            <div className="hidden sm:block w-px h-7" style={{ background: "rgba(255,255,255,0.15)" }} />
            <div className="hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight">Петрова Анна</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Диспетчер · Смена 2</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setDriverSelectOpen(true)} className="text-xs font-medium px-2.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}>
              👥 {driver?.name}
            </button>
            <button onClick={downloadReport} className="hidden sm:flex items-center gap-2 px-3 py-2 rounded text-sm font-bold text-black" style={{ background: "#ffffff" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Отчёт
            </button>
            <Link href="/" className="text-xs font-medium px-2.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}>Выйти</Link>
          </div>
        </div>
        <div style={{ background: "#1c1c1c", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="px-4 sm:px-6 py-2 max-w-7xl mx-auto overflow-x-auto">
            <div className="flex gap-4 text-xs whitespace-nowrap" style={{ color: "rgba(255,255,255,0.45)" }}>
              <span>🚛 {driver?.name} · Рейс #{driver?.flight}</span>
              <span>📍 {driver?.lat}, {driver?.lon}</span>
              <span>⚡ {driver?.speed} км/ч</span>
              <span className="font-medium text-white">Прибытие {driver?.arrived}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── БАННЕР ЗАПРОСА РАСПЛОМБИРОВКИ ── */}
      {sim.unsealRequest?.status === "pending" && (
        <div style={{ background: "#dc2626", padding: "12px 24px" }}>
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold text-white">🔓 Запрос на распломбировку от водителя</p>
            <div className="flex gap-2">
              <button onClick={handleApprove} className="px-4 py-1.5 rounded font-bold text-xs" style={{ background: "#ffffff", color: "#dc2626" }}>ОДОБРИТЬ</button>
              <button onClick={handleReject} className="px-4 py-1.5 rounded font-bold text-xs" style={{ background: "rgba(255,255,255,0.2)", color: "#ffffff", border: "1px solid rgba(255,255,255,0.4)" }}>ОТКЛОНИТЬ</button>
            </div>
          </div>
        </div>
      )}

      {/* ── CONTENT ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 content-start">

        {/* ── МЕСТОПОЛОЖЕНИЕ ── */}
        <div className="card col-span-1 md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Местоположение водителя</p>
            <span className="text-xs px-2.5 py-1 rounded" style={{ background: "#f5f5f5", color: "#777777" }}>{new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</span>
          </div>

          <div className="relative rounded-xl overflow-hidden mb-3" style={{ height: "180px", background: "#1a1a1a" }}>
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <pattern id="mg_dsp" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mg_dsp)"/>
              <line x1="0" y1="95" x2="100%" y2="95" stroke="rgba(255,255,255,0.12)" strokeWidth="9"/>
              <line x1="0" y1="95" x2="100%" y2="95" stroke="rgba(255,255,255,0.05)" strokeWidth="2" strokeDasharray="12,6"/>
              <line x1="200" y1="0" x2="200" y2="100%" stroke="rgba(255,255,255,0.06)" strokeWidth="5"/>
              <polyline points="25,160 95,140 195,115 305,97 415,90 520,80 600,70" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeDasharray="8,5" strokeLinecap="round"/>
              <circle cx="415" cy="90" r="13" fill="rgba(255,255,255,0.1)"/>
              <circle cx="415" cy="90" r="7" fill={sim.gpsLost ? "#9ca3af" : "white"}/>
              <circle cx="415" cy="90" r="3" fill="#111111"/>
              <circle cx="25" cy="160" r="5" fill="rgba(255,255,255,0.6)"/>
              <circle cx="600" cy="70" r="5" fill="rgba(255,255,255,0.35)"/>
              <text x="34" y="164" fill="rgba(255,255,255,0.4)" fontSize="10">{driver?.route.split(" → ")[0]}</text>
              <text x="604" y="74" fill="rgba(255,255,255,0.4)" fontSize="10">{driver?.route.split(" → ")[1]}</text>
            </svg>
            <div className="absolute top-2 left-2 text-xs px-2.5 py-1 rounded" style={{ background: "rgba(0,0,0,0.6)", color: "rgba(255,255,255,0.7)" }}>{driver?.speed} км/ч</div>
            <div className="absolute top-2 right-2 text-xs px-2.5 py-1 rounded font-medium" style={{ background: "white", color: "#111111" }}>км {driver?.km}</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: "Координаты", value: `${driver?.lat}` },
              { label: "", value: `${driver?.lon}` },
              { label: "Пройдено", value: `${driver?.km} км` },
              { label: "Прибытие", value: driver?.arrived ?? "—" },
            ].map((stat, i) => (
              <div key={i} className="rounded-lg p-2.5 sm:p-3 text-center" style={{ background: "#f5f5f5" }}>
                <p className="text-xs mb-1" style={{ color: "#999999", fontSize: "10px" }}>{stat.label}</p>
                <p className="font-bold text-xs" style={{ color: "#111111", fontSize: "11px" }}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── КАРТИНКА ЦИСТЕРНЫ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Цистерна</p>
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

        {/* ── ПЛОМБЫ (просмотр) ── */}
        <div className="card md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Состояние пломб ({seals.filter((s) => !s.broken).length}/5 целы)</p>
            <span className="badge-ok">{seals.every((s) => !s.broken) ? "Все целы" : "Нарушение"}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {seals.map((s) => {
              const broken = s.broken && !s.openedByDispatcher;
              const open = s.openedByDispatcher;
              return (
                <div key={s.id} className={`rounded-xl p-3 ${broken ? "gentle-pulse" : ""}`} style={{ background: broken ? "#fef2f2" : open ? "#f0fdf4" : "#f5f5f5", border: `1px solid ${broken ? "#fecaca" : open ? "#bbf7d0" : "#e0e0e0"}` }}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="w-6 h-6 rounded flex items-center justify-center font-bold text-xs text-white" style={{ background: broken ? "#dc2626" : open ? "#16a34a" : "#111" }}>
                      {s.id}
                    </div>
                    <span className="text-xs font-bold" style={{ color: broken ? "#dc2626" : open ? "#16a34a" : "#111" }}>
                      {broken ? "ВСКРЫТА" : open ? "ОТКРЫТА" : "Цела"}
                    </span>
                  </div>
                  <p className="text-xs font-mono" style={{ color: "#777" }}>{s.code}</p>
                  {s.broken && s.breakTime && <p className="text-xs mt-1" style={{ color: broken ? "#dc2626" : "#16a34a" }}>{s.breakTime} · км {s.breakKm}</p>}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── УПРАВЛЕНИЕ ПЛОМБАМИ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Управление пломбами</p>
            <span className="text-xs px-2 py-0.5 rounded font-bold" style={{ background: "#111", color: "#fff" }}>Диспетчер</span>
          </div>
          <div className="flex flex-col gap-2">
            {seals.map((s) => {
              const isOpen = s.openedByDispatcher;
              const isBroken = s.broken && !s.openedByDispatcher;
              return (
                <div key={s.id} className="rounded-lg px-3 py-2.5 flex items-center justify-between" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0" }}>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "#111" }}>Пломба #{s.id}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#999" }}>{s.code}</p>
                  </div>
                  <button
                    onClick={() => !isBroken && toggleSeal(s.id)}
                    disabled={isBroken}
                    className="text-xs font-bold rounded-lg px-3 py-1.5"
                    style={{
                      background: isBroken ? "#fef2f2" : isOpen ? "#16a34a" : "#111111",
                      color: isBroken ? "#dc2626" : "#fff",
                      cursor: isBroken ? "not-allowed" : "pointer",
                      border: "none",
                    }}
                  >
                    {isBroken ? "ВСКРЫТА" : isOpen ? "🔒 Запломбировать" : "🔓 Снять пломбу"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── ТЕМПЕРАТУРА ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Температура молока</p>
            <span className="text-xs px-2.5 py-1 rounded font-bold" style={{ background: tempStatusBg, color: "#fff" }}>{tempStatusText}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: "При заливе", value: "3.8°C", dark: true, color: "#ffffff" },
              { label: "Сейчас", value: `${sim.temperatureNow.toFixed(1)}°C`, dark: false, color: tempColor },
              { label: "При сливе", value: "—", dark: false, color: "#cccccc" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg p-2 sm:p-3 text-center" style={{ background: item.dark ? "#111111" : "#f5f5f5", border: "1px solid " + (item.dark ? "#111111" : "#e0e0e0") }}>
                <p style={{ color: item.dark ? "rgba(255,255,255,0.5)" : "#999999", fontSize: "10px" }} className="mb-1">{item.label}</p>
                <p className="font-black" style={{ fontSize: "clamp(14px,4vw,20px)", color: item.color, transition: "color 0.3s" }}>{item.value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg px-3 py-2 mb-3" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0" }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: sim.temperatureNow >= 2 && sim.temperatureNow <= 4 ? "#16a34a" : "#dc2626" }} />
              <p className="text-xs" style={{ color: "#555" }}>Норма: <strong>2°C — 4°C</strong></p>
            </div>
          </div>
          <div className="rounded-lg p-3" style={{ background: "#f5f5f5" }}>
            <p className="text-xs font-bold mb-2" style={{ color: "#999999", letterSpacing: "1px", fontSize: "10px" }}>ГРАФИК</p>
            <svg width="100%" height={H} viewBox={`0 0 ${chartData.length * 40} ${H}`} preserveAspectRatio="none">
              <defs>
                <linearGradient id="tgd_dsp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111111" stopOpacity="0.12"/>
                  <stop offset="100%" stopColor="#111111" stopOpacity="0.01"/>
                </linearGradient>
              </defs>
              <rect x="0" y={H - ((4 / (maxTemp + 1)) * (H - 12) + 6)} width={chartData.length * 40} height={Math.abs(((4 / (maxTemp + 1)) * (H - 12)) - ((2 / (maxTemp + 1)) * (H - 12)))} fill="rgba(22,163,74,0.08)"/>
              <polygon points={[...chartData.map((d, i) => `${i * 40 + 20},${H - ((d.temp / (maxTemp + 1)) * (H - 12) + 6)}`), `${(chartData.length - 1) * 40 + 20},${H}`, `20,${H}`].join(" ")} fill="url(#tgd_dsp)"/>
              <polyline points={chartData.map((d, i) => `${i * 40 + 20},${H - ((d.temp / (maxTemp + 1)) * (H - 12) + 6)}`).join(" ")} fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              {chartData.map((d, i) => (
                <circle key={d.time + i} cx={i * 40 + 20} cy={H - ((d.temp / (maxTemp + 1)) * (H - 12) + 6)} r="3.5" fill={d.temp > 4 ? "#dc2626" : "white"} stroke={d.temp > 4 ? "#dc2626" : "#111111"} strokeWidth="2"/>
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
          <div className="flex flex-col gap-2 mb-3">
            {warnForecast && (
              <div className="rounded-lg px-3 py-2 flex items-center gap-2" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
                <span style={{ fontSize: "14px" }}>⚠️</span>
                <p className="text-xs" style={{ color: "#c2410c" }}>Температура &gt;4°C в <strong>{warnForecast.time}</strong></p>
              </div>
            )}
            {critForecast && (
              <div className="rounded-lg px-3 py-2 flex items-center gap-2" style={{ background: "#fef2f2", border: "1px solid #fecaca" }}>
                <span style={{ fontSize: "14px" }}>🌡</span>
                <p className="text-xs" style={{ color: "#dc2626" }}>Риск порчи &gt;8°C в <strong>{critForecast.time}</strong></p>
              </div>
            )}
            {!warnForecast && !critForecast && (
              <div className="rounded-lg px-3 py-2 flex items-center gap-2" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                <p className="text-xs" style={{ color: "#16a34a" }}>Молоко в норме на 24 ч.</p>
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
                {forecasts.slice(0, 10).map((f, i) => (
                  <tr key={i}>
                    <td className="font-semibold" style={{ color: "#111111" }}>{f.time}</td>
                    <td>{f.weather}</td>
                    <td className="text-right">+{f.outside}°C</td>
                    <td className="text-right font-bold" style={{ color: f.status === "critical" ? "#dc2626" : f.status === "warn" ? "#d97706" : "#111111" }}>{f.milkTemp}°C</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── ЛОГ АВАРИЙ ── */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Лог аварий</p>
            <button onClick={() => setIncidentLogOpen(true)} className="text-xs px-2 py-1 rounded font-medium" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0", color: "#777", cursor: "pointer" }}>Все →</button>
          </div>
          <div className="flex flex-col gap-2">
            {incidents.slice(0, 5).map((inc) => {
              const colors = { critical: "#dc2626", warning: "#d97706", info: "#555" };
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
            {incidents.length === 0 && <p className="text-xs text-center py-4" style={{ color: "#bbbbbb" }}>Аварий нет</p>}
          </div>
        </div>

        {/* ── МОДУЛЬ ПОЛОМОК ── */}
        <div className="card md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#111111" }}>Модуль диагностики оборудования</p>
            <span className="text-xs px-2 py-0.5 rounded font-bold" style={{ background: sim.powerOk !== false ? "#111" : "#dc2626", color: "#fff" }}>
              {sim.powerOk !== false ? "Всё исправно" : "Ошибка"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* 4 датчика температуры */}
            <div>
              <p className="text-xs font-bold mb-2" style={{ color: "#999", letterSpacing: "0.5px", fontSize: "10px" }}>ДАТЧИКИ ТЕМПЕРАТУРЫ (4 шт.)</p>
              <div className="flex flex-col gap-1.5">
                {(sim.tempSensors ?? Array.from({ length: 4 }, (_, i) => ({ id: i + 1, label: `Секция ${i + 1}`, status: "ok" as const }))).map((sensor) => (
                  <div key={sensor.id} className="rounded-lg px-3 py-2 flex items-center justify-between" style={{ background: "#f5f5f5", border: `1px solid ${sensor.status !== "ok" ? "#fecaca" : "#e0e0e0"}` }}>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: "12px" }}>🌡</span>
                      <p className="text-xs font-medium" style={{ color: "#111" }}>Датчик T{sensor.id} — {sensor.label}</p>
                    </div>
                    <span className="text-xs font-bold" style={{ color: sensor.status === "ok" ? "#16a34a" : sensor.status === "error" ? "#dc2626" : "#d97706" }}>
                      {sensor.status === "ok" ? "Исправен" : sensor.status === "error" ? "ОШИБКА" : "Офлайн"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Пломбы + контроллер + питание */}
            <div>
              <p className="text-xs font-bold mb-2" style={{ color: "#999", letterSpacing: "0.5px", fontSize: "10px" }}>ПЛОМБЫ И СИСТЕМЫ</p>
              <div className="flex flex-col gap-1.5">
                {seals.map((s) => (
                  <div key={s.id} className="rounded-lg px-3 py-2 flex items-center justify-between" style={{ background: "#f5f5f5", border: `1px solid ${s.broken && !s.openedByDispatcher ? "#fecaca" : "#e0e0e0"}` }}>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: "12px" }}>🔐</span>
                      <p className="text-xs font-medium" style={{ color: "#111" }}>Пломба #{s.id}</p>
                    </div>
                    <span className="text-xs font-bold" style={{ color: s.broken && !s.openedByDispatcher ? "#dc2626" : s.openedByDispatcher ? "#16a34a" : "#16a34a" }}>
                      {s.broken && !s.openedByDispatcher ? "ВСКРЫТА" : s.openedByDispatcher ? "Открыта" : "Цела"}
                    </span>
                  </div>
                ))}
                <div className="rounded-lg px-3 py-2 flex items-center justify-between" style={{ background: "#f5f5f5", border: "1px solid #e0e0e0" }}>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: "12px" }}>🖥</span>
                    <p className="text-xs font-medium" style={{ color: "#111" }}>Микроконтроллер STM32</p>
                  </div>
                  <span className="text-xs font-bold" style={{ color: sim.stmOnline ? "#16a34a" : "#d97706" }}>
                    {sim.stmOnline ? "Онлайн" : "Ожидание"}
                  </span>
                </div>
                <div className="rounded-lg px-3 py-2 flex items-center justify-between" style={{ background: "#f5f5f5", border: `1px solid ${sim.powerOk === false ? "#fecaca" : sim.batteryLow ? "#fed7aa" : "#e0e0e0"}` }}>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: "12px" }}>🔋</span>
                    <p className="text-xs font-medium" style={{ color: "#111" }}>Питание — {sim.batteryLevel}%</p>
                  </div>
                  <span className="text-xs font-bold" style={{ color: sim.powerOk === false ? "#dc2626" : sim.batteryLow ? "#d97706" : "#16a34a" }}>
                    {sim.powerOk === false ? "ОШИБКА" : sim.batteryLow ? "Низкий" : "Норма"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── ОБЩИЙ ЧАТ ── */}
        <div className="card col-span-1 md:col-span-2 xl:col-span-3">
          <div className="flex justify-end mb-2">
            <button onClick={() => setDriverSelectOpen(true)} className="text-xs px-2.5 py-1.5 rounded font-medium" style={{ background: "#111111", color: "#fff" }}>
              👥 Сменить водителя
            </button>
          </div>
          <SharedChatLight selfFrom="dispatcher" placeholder="Написать в общий чат..." />
        </div>

      </main>

      {/* Footer */}
      <footer style={{ background: "#111111" }}>
        <div className="px-4 sm:px-6 py-3 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>NeMilk · #{driver?.flight} · Диспетчер</span>
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>© 2026 BONUM</span>
        </div>
      </footer>

      {/* ── МОДАЛКА: выбор водителя ── */}
      {driverSelectOpen && selectedDriverIdx !== null && (
        <Modal onClose={() => setDriverSelectOpen(false)} wide>
          <ModalHeader title="Выбрать водителя для мониторинга" onClose={() => setDriverSelectOpen(false)} />
          <div style={{ padding: "16px 20px", overflowY: "auto" }}>
            <div className="flex flex-col gap-3">
              {DRIVERS.map((d, idx) => (
                <button key={d.id} onClick={() => { setSelectedDriverIdx(idx); setDriverSelectOpen(false); }} className="rounded-xl p-4 text-left" style={{ background: idx === selectedDriverIdx ? "#111111" : "#f5f5f5", border: `2px solid ${idx === selectedDriverIdx ? "#111111" : "#e0e0e0"}`, cursor: "pointer" }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm" style={{ color: idx === selectedDriverIdx ? "#fff" : "#111111" }}>{d.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: idx === selectedDriverIdx ? "rgba(255,255,255,0.5)" : "#777" }}>#{d.flight} · {d.route}</p>
                      <p className="text-xs mt-0.5" style={{ color: idx === selectedDriverIdx ? "rgba(255,255,255,0.35)" : "#999" }}>📍 {d.lat}, {d.lon}</p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <p className="font-bold text-sm" style={{ color: d.status === "warn" ? "#d97706" : idx === selectedDriverIdx ? "#fff" : "#111" }}>🌡 {d.temp}°C</p>
                      <p className="text-xs mt-1" style={{ color: idx === selectedDriverIdx ? "rgba(255,255,255,0.4)" : "#999" }}>км {d.km} · {d.speed} км/ч</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* ── МОДАЛКА: полный лог аварий ── */}
      {incidentLogOpen && (
        <Modal onClose={() => setIncidentLogOpen(false)}>
          <ModalHeader title={`Лог аварий · #${driver?.flight}`} onClose={() => setIncidentLogOpen(false)} />
          <div style={{ padding: "16px 20px", overflowY: "auto" }}>
            {incidents.map((inc) => {
              const colors = { critical: "#dc2626", warning: "#d97706", info: "#555" };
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

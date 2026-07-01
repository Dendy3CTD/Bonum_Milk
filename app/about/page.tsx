"use client";

import { useState } from "react";
import Link from "next/link";

type Member = {
  name: string;
  role: string;
  university: string;
  bio: string;
  skills: string[];
  email?: string;
};

const MEMBERS: Member[] = [
  {
    name: "Акопян Агаси Мхитарович",
    role: "Инженер-конструктор / Спикер",
    university: "ДГТУ, 2-й курс, АП",
    bio: "Разрабатывал систему на Агрофесте, выступал спикером, погружался в техническую часть проекта. Опыт в ораторском искусстве, проектной деятельности, лидерских и организаторских качествах.",
    skills: ["Проектная деятельность", "Ораторское искусство", "Лидерство", "Конструирование"],
    email: "akopyanagasi1222@mail.ru",
  },
  {
    name: "Старостин Дмитрий Владимирович",
    role: "Инженер / Исследователь",
    university: "ДГТУ, 23.05.01 — Наземные транспортно-технологические средства",
    bio: "Работает в лаборатории технологической линии производства комбикормов. Исполнитель грантов РНФ и государственных заданий.",
    skills: ["РНФ гранты", "Лабораторные исследования", "Транспортные средства", "Гос. задания"],
    email: "ddmmiitr2004@gmail.com",
  },
  {
    name: "Московская Дарья Владимировна",
    role: "Аналитик / Агроном",
    university: "ДГТУ, агропромышленный факультет, ландшафтная архитектура",
    bio: "Направление научной подготовки — почвоведение. Опыт проведения лабораторных экспериментов, измерения фитотоксичности, написания научных статей, участия в конференциях и форумах.",
    skills: ["Почвоведение", "Лабораторные эксперименты", "Научные статьи", "Гранты"],
    email: "daria.moskovskaya05@gmail.com",
  },
  {
    name: "Кацуба Данил Максимович",
    role: "Инженер-программист",
    university: "ДГТУ, 1-й курс",
    bio: "Разработка веб-приложений и десктопных программ, backend-логика, ПО для плат STM и ESP, пользовательские интерфейсы. На фестивале — сайт и программная логика системы.",
    skills: ["Next.js", "TypeScript", "STM32", "ESP", "Backend", "UI"],
    email: "m9857548183@gmail.com",
  },
  {
    name: "Грешнова Елизавета Николаевна",
    role: "Дизайнер-визуализатор",
    university: "ДГТУ, 3-й курс, ИКИ",
    bio: "Разрабатывала визуальный язык презентации и логику повествования проекта. Опыт в SMM и графическом дизайне.",
    skills: ["Figma", "Графический дизайн", "SMM", "Визуализация"],
    email: "elnigreshnova@edu.hse.ru",
  },
  {
    name: "Голиков Владимир",
    role: "Инженер-программист",
    university: "ДГТУ, IT",
    bio: "Участник команды BONUM, направление — IT. Принимал участие в разработке программной части проекта на Агрофесте.",
    skills: ["Программирование", "IT"],
  },
  {
    name: "Кузьменко Павел Геннадьевич",
    role: "Инженер-конструктор",
    university: "ДГТУ, 4-й курс",
    bio: "Разрабатывал конструкторское решение пломбировки цистерны. Знания и опыт в сельскохозяйственном машиностроении, научная деятельность, оформление заявок на гранты.",
    skills: ["Конструирование", "Сельхозмашиностроение", "Гранты", "Научная деятельность"],
    email: "kuzmenko200471@gmail.com",
  },
  {
    name: "Касимова Дарья Витальевна",
    role: "Экономист / Бизнес-аналитик",
    university: "СтГАУ",
    bio: "Бизнес-анализ и экономическое обоснование проекта, подготовка презентационных материалов.",
    skills: ["Бизнес-анализ", "Экономика", "Аналитика", "Презентации"],
    email: "dashenka-kasimova@mail.ru",
  },
];

function Avatar({ member }: { member: Member }) {
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div style={{
      width: 48, height: 48, flexShrink: 0, borderRadius: 12,
      background: "#111111", display: "flex", alignItems: "center",
      justifyContent: "center", color: "#ffffff", fontWeight: 800, fontSize: 15,
    }}>
      {initials}
    </div>
  );
}

function MemberCard({ m }: { m: Member }) {
  return (
    <div style={{
      display: "flex", gap: 0, background: "#ffffff",
      borderRadius: 14, overflow: "hidden",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    }}>
      <div style={{ width: 3, background: "#111111", flexShrink: 0 }} />
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "14px", flex: 1, minWidth: 0 }}>
        <Avatar member={m} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 2, flexWrap: "wrap" }}>
            <span style={{ fontWeight: 800, fontSize: 14, color: "#111111", lineHeight: 1.3 }}>{m.name}</span>
            <span style={{
              fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 100,
              background: "#111111", color: "#ffffff", whiteSpace: "nowrap", flexShrink: 0,
            }}>
              {m.role}
            </span>
          </div>
          <p style={{ fontSize: 11, color: "#999999", margin: "0 0 6px", fontStyle: "italic" }}>
            {m.university}
          </p>
          <p style={{ fontSize: 12, color: "#666666", lineHeight: 1.55, margin: "0 0 8px" }}>
            {m.bio}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: m.email ? 8 : 0 }}>
            {m.skills.map((s) => (
              <span key={s} style={{
                fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 5,
                background: "#f5f5f5", color: "#555555", border: "1px solid #e0e0e0",
              }}>
                {s}
              </span>
            ))}
          </div>
          {m.email && (
            <a href={`mailto:${m.email}`} style={{ fontSize: 11, color: "#888888", textDecoration: "none" }}>
              @ {m.email}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function TeamPanel() {
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "2px", color: "#aaaaaa", textTransform: "uppercase", whiteSpace: "nowrap" }}>
          Участники · {MEMBERS.length}
        </span>
        <div style={{ flex: 1, height: 1, background: "#e0e0e0" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {MEMBERS.map((m, i) => <MemberCard key={i} m={m} />)}
      </div>
      <p style={{ textAlign: "center", fontSize: 11, color: "#cccccc", marginTop: 20 }}>
        BONUM · NeMilk · 2026
      </p>
    </div>
  );
}

function PresentationPanel() {
  return (
    <iframe
      src="/presentation.pdf"
      style={{ flex: 1, width: "100%", height: "100%", border: "none", display: "block" }}
      title="Презентация BONUM NeMilk"
    />
  );
}

export default function AboutPage() {
  const [mobileTab, setMobileTab] = useState<"team" | "slides">("team");

  return (
    <>
      <style>{`
        @media (max-width: 767px) {
          .about-desktop { display: none !important; }
          .about-mobile  { display: flex !important; }
        }
        @media (min-width: 768px) {
          .about-desktop { display: flex !important; }
          .about-mobile  { display: none !important; }
        }
      `}</style>

      <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#f0f0f0" }}>

        {/* ── Header (shared) ── */}
        <div style={{
          height: 52, flexShrink: 0, background: "#ffffff",
          borderBottom: "1px solid #e0e0e0", display: "flex",
          alignItems: "center", gap: 12, padding: "0 16px", zIndex: 10,
        }}>
          <Link href="/" style={{
            display: "flex", alignItems: "center", gap: 6, textDecoration: "none",
            padding: "5px 12px", borderRadius: 8, background: "#f5f5f5",
            color: "#111111", fontSize: 12, fontWeight: 700,
          }}>
            ← BONUM
          </Link>
          <span style={{ width: 1, height: 20, background: "#e0e0e0" }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: "#888888", letterSpacing: "0.5px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            NEMILK — КОМАНДА BONUM
          </span>
        </div>

        {/* ── DESKTOP: 50/50 split ── */}
        <div className="about-desktop" style={{ flex: 1, overflow: "hidden" }}>
          <div style={{ width: "50%", borderRight: "1px solid #e0e0e0", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <TeamPanel />
          </div>
          <div style={{ width: "50%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <PresentationPanel />
          </div>
        </div>

        {/* ── MOBILE: tab switcher ── */}
        <div className="about-mobile" style={{ flex: 1, flexDirection: "column", overflow: "hidden" }}>

          {/* Tab bar */}
          <div style={{
            display: "flex", flexShrink: 0,
            borderBottom: "1px solid #e0e0e0", background: "#ffffff",
          }}>
            {(["team", "slides"] as const).map((tab) => {
              const active = mobileTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setMobileTab(tab)}
                  style={{
                    flex: 1, padding: "12px 0", border: "none", cursor: "pointer",
                    background: "transparent", fontSize: 13, fontWeight: active ? 800 : 500,
                    color: active ? "#111111" : "#999999",
                    borderBottom: active ? "2px solid #111111" : "2px solid transparent",
                    marginBottom: -1, transition: "all 0.15s",
                  }}
                >
                  {tab === "team" ? `Команда (${MEMBERS.length})` : "Презентация"}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {mobileTab === "team"
              ? <TeamPanel />
              : <PresentationPanel />
            }
          </div>
        </div>

      </div>
    </>
  );
}

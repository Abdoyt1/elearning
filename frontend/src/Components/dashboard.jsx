import { useState, useEffect, useRef } from "react";
import { Chart, registerables } from "https://esm.sh/chart.js@4.4.1";
Chart.register(...registerables);

// ─── Data ───────────────────────────────────────────────────────────────────

const COURSES = [
  { emoji: "🐍", name: "Python Avancé & Data Science", instructor: "Dr. Martin", lessons: 42, progress: 85, color: "#534AB7", bg: "#EEEDFE" },
  { emoji: "🎨", name: "UI/UX Design Moderne", instructor: "Sarah Leroux", lessons: 28, progress: 62, color: "#1D9E75", bg: "#E1F5EE" },
  { emoji: "📊", name: "Machine Learning Fondamentaux", instructor: "Prof. Chen", lessons: 55, progress: 38, color: "#BA7517", bg: "#FAEEDA" },
  { emoji: "🌐", name: "Développement Web React", instructor: "Alex Dumont", lessons: 36, progress: 20, color: "#D85A30", bg: "#FAECE7" },
];

const SKILLS = [
  { name: "Python", pct: 88, color: "#534AB7" },
  { name: "Machine Learning", pct: 55, color: "#1D9E75" },
  { name: "Design UI/UX", pct: 70, color: "#D85A30" },
  { name: "SQL", pct: 80, color: "#BA7517" },
  { name: "React", pct: 30, color: "#D4537E" },
  { name: "Git / DevOps", pct: 65, color: "#378ADD" },
];

const LESSONS = [
  { status: "done", name: "Introduction aux générateurs", dur: "18 min" },
  { status: "done", name: "Compréhensions avancées", dur: "22 min" },
  { status: "current", name: "Décorateurs & métaclasses", dur: "35 min" },
  { status: "todo", name: "AsyncIO et programmation asynchrone", dur: "40 min" },
  { status: "todo", name: "Projet final — Examen certificat", dur: "90 min" },
];

const ACTIVITY = [
  { color: "#1D9E75", text: "Quiz Numpy & Pandas complété — 92/100", time: "Il y a 2h" },
  { color: "#534AB7", text: "Leçon Compréhensions avancées terminée", time: "Hier à 20h14" },
  { color: "#BA7517", text: "Nouveau cours React démarré", time: "Il y a 3 jours" },
  { color: "#D4537E", text: "Certificat SQL Avancé obtenu 🎉", time: "Il y a 5 jours" },
  { color: "#378ADD", text: "Module Design System soumis", time: "Il y a 1 semaine" },
  { color: "#1D9E75", text: "Série de 7 jours d'apprentissage atteinte 🔥", time: "Il y a 8 jours" },
];

const NAV = [
  { id: "dashboard", label: "Tableau de bord" },
  { id: "courses",   label: "Mes cours" },
  { id: "progress",  label: "Progression" },
  { id: "certs",     label: "Certificats" },
  { id: "library",   label: "Bibliothèque" },
  { id: "agenda",    label: "Agenda" },
  { id: "search",    label: "Recherche" },
];

const CAL_EVENTS = new Set([3, 5, 7, 11, 13, 17, 21, 25, 31]);
const TODAY = 13;

// ─── Sub-components ──────────────────────────────────────────────────────────

function MetricCard({ iconBg, iconColor, label, value, badge, badgeUp }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: iconBg }}>
        <div className="w-3 h-3 rounded-full" style={{ background: iconColor }} />
      </div>
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className="text-2xl font-medium text-gray-900">{value}</p>
      <span
        className="inline-block text-xs mt-1 px-2 py-0.5 rounded-full"
        style={badgeUp
          ? { background: "#EAF3DE", color: "#3B6D11" }
          : { background: "#FCEBEB", color: "#791F1F" }}
      >
        {badge}
      </span>
    </div>
  );
}

function ProgressBar({ pct, color }) {
  return (
    <div className="mt-1 h-1 rounded-full bg-gray-100 overflow-hidden">
      <div className="h-1 rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

function CourseItem({ emoji, name, instructor, lessons, progress, color, bg }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b last:border-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0" style={{ background: bg }}>
        {emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{name}</p>
        <p className="text-xs text-gray-400">{lessons} leçons · {instructor}</p>
        <ProgressBar pct={progress} color={color} />
      </div>
      <span className="text-xs text-gray-400 flex-shrink-0">{progress}%</span>
    </div>
  );
}

function SkillBar({ name, pct, color }) {
  return (
    <div className="flex items-center gap-2 mb-2.5">
      <span className="text-xs text-gray-500 w-24 flex-shrink-0">{name}</span>
      <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
        <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="text-xs text-gray-400 w-8 text-right">{pct}%</span>
    </div>
  );
}

function LessonItem({ status, name, dur }) {
  const isDone    = status === "done";
  const isCurrent = status === "current";
  return (
    <div
      className={`flex items-center gap-2.5 py-2 border-b last:border-0 cursor-pointer rounded-lg transition-colors ${isCurrent ? "px-2 -mx-2" : ""}`}
      style={{
        borderColor: "rgba(0,0,0,0.06)",
        background: isCurrent ? "#F5F4FE" : "transparent",
      }}
    >
      <div
        className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-medium flex-shrink-0"
        style={
          isDone    ? { background: "#E1F5EE", color: "#0F6E56" } :
          isCurrent ? { background: "#EEEDFE", color: "#534AB7" } :
                      { background: "#F3F4F6", color: "#9CA3AF" }
        }
      >
        {isDone ? "✓" : isCurrent ? "▶" : ""}
      </div>
      <span className="flex-1 text-sm" style={{ color: isCurrent ? "#534AB7" : "#374151", fontWeight: isCurrent ? 500 : 400 }}>
        {name}
      </span>
      <span className="text-xs text-gray-400">{dur}</span>
    </div>
  );
}

function ActivityItem({ color, text, time }) {
  return (
    <div className="flex items-start gap-2.5 py-2 border-b last:border-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: color }} />
      <div>
        <p className="text-xs text-gray-600">{text}</p>
        <p className="text-xs text-gray-400 mt-0.5">{time}</p>
      </div>
    </div>
  );
}

function CalendarCell({ day, hasEvent, isToday, empty }) {
  if (empty) return <div />;
  return (
    <div
      className="text-center text-xs py-1 rounded-md cursor-pointer transition-colors"
      style={
        isToday   ? { background: "#534AB7", color: "#fff", fontWeight: 500 } :
        hasEvent  ? { background: "#EEEDFE", color: "#534AB7", fontWeight: 500 } :
                    { color: "#6B7280" }
      }
    >
      {day}
    </div>
  );
}

// ─── Charts ──────────────────────────────────────────────────────────────────

function ActivityChart() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["S1","S2","S3","S4","S5","S6","S7","S8"],
        datasets: [
          { label: "Heures étude", data: [3,5,4,7,6,8,5,9], backgroundColor: "#534AB7", borderRadius: 6, borderSkipped: false },
          { label: "Leçons terminées", data: [2,4,3,6,5,7,4,8], backgroundColor: "#9FE1CB", borderRadius: 6, borderSkipped: false },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { mode: "index", intersect: false } },
        scales: {
          x: { grid: { color: "rgba(0,0,0,0.04)" }, ticks: { color: "#9CA3AF", font: { size: 11 } } },
          y: { grid: { color: "rgba(0,0,0,0.04)" }, ticks: { color: "#9CA3AF", font: { size: 11 } }, beginAtZero: true },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

function QuizChart() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Sem 1","Sem 2","Sem 3","Sem 4"],
        datasets: [{
          data: [72,81,84,87],
          borderColor: "#534AB7",
          backgroundColor: "rgba(83,74,183,0.08)",
          borderWidth: 2,
          pointBackgroundColor: "#534AB7",
          pointRadius: 4,
          fill: true,
          tension: 0.4,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#9CA3AF", font: { size: 10 } } },
          y: { grid: { color: "rgba(0,0,0,0.04)" }, ticks: { color: "#9CA3AF", font: { size: 10 } }, min: 60, max: 100 },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

// ─── Calendar ────────────────────────────────────────────────────────────────

function Calendar() {
  const days = ["L","M","M","J","V","S","D"];
  // March 2026 starts on Sunday → offset = 6 (Mon-based grid)
  const offset = 6;
  const total = 31;
  const cells = [];
  for (let i = 0; i < offset; i++) cells.push({ empty: true, key: `e${i}` });
  for (let d = 1; d <= total; d++) cells.push({ day: d, hasEvent: CAL_EVENTS.has(d), isToday: d === TODAY, key: `d${d}` });

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {days.map(d => <div key={d} className="text-center text-xs text-gray-400">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map(c => <CalendarCell key={c.key} {...c} />)}
      </div>
      <div className="flex gap-3 mt-2 text-xs text-gray-400 items-center">
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-full" style={{ background: "#534AB7" }} />
          Cours planifié
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-full" style={{ background: "#534AB7", opacity: 0.3 }} />
          Aujourd'hui
        </span>
      </div>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({ activeTab, setActiveTab }) {
  const main = NAV.slice(0, 4);
  const secondary = NAV.slice(4);
  return (
    <aside className="flex flex-col h-full bg-white border-r" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
      {/* Logo */}
      <div className="px-4 py-4 border-b mb-2" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#534AB7" }}>
            <span className="text-white text-xs font-medium">EL</span>
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">EduLearn</div>
            <div className="text-xs text-gray-400">Plateforme eLearning</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="flex flex-col gap-0.5 px-2">
        <p className="text-xs font-medium text-gray-400 px-2 pt-2 pb-1 uppercase tracking-wider">Navigation</p>
        {main.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left w-full"
            style={activeTab === id
              ? { background: "#EEEDFE", color: "#534AB7", fontWeight: 500 }
              : { color: "#6B7280" }}
          >
            {label}
          </button>
        ))}
        <p className="text-xs font-medium text-gray-400 px-2 pt-3 pb-1 uppercase tracking-wider">Contenu</p>
        {secondary.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 transition-colors text-left w-full"
          >
            {label}
          </button>
        ))}
      </div>

      {/* User */}
      <div className="mt-auto px-4 py-3 border-t" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0"
            style={{ background: "#EEEDFE", color: "#534AB7" }}>SA</div>
          <div>
            <div className="text-sm font-medium text-gray-800">Sophie Aubert</div>
            <div className="text-xs text-gray-400">Étudiante · Pro</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar — fixed width */}
      <div className="w-52 flex-shrink-0 h-full">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b flex items-center justify-between px-6 py-3 flex-shrink-0" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
          <div>
            <div className="text-base font-medium text-gray-900">Bonjour, Sophie 👋</div>
            <div className="text-xs text-gray-400">Vendredi 13 mars 2026 · Continuez là où vous en étiez</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-50 border rounded-lg px-3 py-1.5" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M13 13l-3-3m0 0a4 4 0 10-5.66-5.66A4 4 0 0010 10z" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <input className="bg-transparent text-sm text-gray-700 outline-none w-36" placeholder="Rechercher un cours..." />
            </div>
            <div className="relative w-8 h-8 bg-gray-50 border rounded-lg flex items-center justify-center cursor-pointer" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2a5 5 0 00-5 5v3l-1 2h12l-1-2V7a5 5 0 00-5-5z" stroke="#6B7280" strokeWidth="1.2"/><path d="M6 13a2 2 0 004 0" stroke="#6B7280" strokeWidth="1.2"/></svg>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-auto p-6 flex flex-col gap-5">

          {/* Certificate banner */}
          <div className="rounded-xl p-4 flex items-center gap-4" style={{ background: "linear-gradient(135deg, #534AB7 0%, #7F77DD 100%)" }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.15)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" fill="rgba(255,255,255,0.9)"/></svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">Vous êtes à 85% — Python Avancé est presque terminé !</p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.7)" }}>Complétez les 3 derniers modules pour obtenir votre certificat en ligne.</p>
            </div>
            <button className="bg-white text-sm font-medium px-4 py-2 rounded-lg flex-shrink-0" style={{ color: "#534AB7" }}>
              Continuer le cours →
            </button>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-4 gap-3">
            <MetricCard iconBg="#EEEDFE" iconColor="#534AB7" label="Cours en cours" value="5" badge="↑ +1 ce mois" badgeUp />
            <MetricCard iconBg="#E1F5EE" iconColor="#1D9E75" label="Heures d'étude" value="48h" badge="↑ +6h cette semaine" badgeUp />
            <MetricCard iconBg="#FAEEDA" iconColor="#BA7517" label="Score moyen quiz" value="87%" badge="↑ +4% ce mois" badgeUp />
            <MetricCard iconBg="#FAECE7" iconColor="#D85A30" label="Certificats obtenus" value="3" badge="+1 ce trimestre" badgeUp />
          </div>

          {/* Activity chart + Calendar */}
          <div className="grid gap-4" style={{ gridTemplateColumns: "2fr 1fr" }}>
            <div className="bg-white rounded-xl p-4" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm font-medium text-gray-800">Activité d'apprentissage — 8 dernières semaines</p>
                <span className="text-xs cursor-pointer" style={{ color: "#534AB7" }}>Voir détails</span>
              </div>
              <div style={{ position: "relative", height: 180 }}><ActivityChart /></div>
            </div>
            <div className="bg-white rounded-xl p-4" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm font-medium text-gray-800">Mars 2026</p>
                <span className="text-xs text-gray-400 cursor-pointer">◀ ▶</span>
              </div>
              <Calendar />
            </div>
          </div>

          {/* Courses + Skills */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-medium text-gray-800">Mes cours en cours</p>
                <span className="text-xs cursor-pointer" style={{ color: "#534AB7" }}>Tous les cours →</span>
              </div>
              {COURSES.map(c => <CourseItem key={c.name} {...c} />)}
            </div>
            <div className="bg-white rounded-xl p-4 flex flex-col gap-0" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm font-medium text-gray-800">Compétences acquises</p>
                <span className="text-xs cursor-pointer" style={{ color: "#534AB7" }}>Analyse →</span>
              </div>
              {SKILLS.map(s => <SkillBar key={s.name} {...s} />)}
              <div className="mt-3 mb-2">
                <p className="text-sm font-medium text-gray-800">Score quiz — 4 dernières semaines</p>
              </div>
              <div style={{ position: "relative", height: 100 }}><QuizChart /></div>
            </div>
          </div>

          {/* Lessons + Activity */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <p className="text-sm font-medium text-gray-800 mb-2">Prochaines leçons — Python Avancé</p>
              {LESSONS.map(l => <LessonItem key={l.name} {...l} />)}
            </div>
            <div className="bg-white rounded-xl p-4" style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
              <p className="text-sm font-medium text-gray-800 mb-2">Activité récente</p>
              {ACTIVITY.map(a => <ActivityItem key={a.text} {...a} />)}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
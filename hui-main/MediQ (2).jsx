import React, { useState, useMemo } from "react";
import {
  Home, Calendar, Clock, User, Users, Activity, Stethoscope, ClipboardList,
  BarChart3, Settings, LogOut, Search, Bell, ChevronRight, CheckCircle2,
  AlertCircle, Plus, FileText, Pill, TrendingUp, Menu, X, Mail, Lock, Phone,
  MapPin, Star, ArrowRight, ChevronDown, Ticket, Timer, HeartPulse,
  ShieldCheck, CalendarCheck2, CalendarClock, UserCog, UserRound,
  ClipboardCheck, RefreshCw, Filter, ChevronLeft, Building2, MoreVertical,
  Download, Sparkles
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, LineChart, Line, Legend, RadialBarChart, RadialBar
} from "recharts";

/* =========================================================================
   MediQ — Smart Healthcare Appointment & Waiting-Time Platform (frontend only)
   Signature idea: every booking issues a tear-off "queue ticket" — the same
   object a person gets at a real clinic counter — carrying the token number,
   predicted wait, and suggested arrival time.
   ========================================================================= */

/* ---------------------------- Design tokens ---------------------------- */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');

    .mq {
      --navy:#0E2A47; --navy-soft:#274668; --blue:#1361E0; --blue-2:#3B82F6;
      --blue-tint:#EAF2FF; --sky:#F5F9FF; --mint:#0EA987; --mint-tint:#E4F8F2;
      --coral:#E35D5B; --coral-tint:#FCEAEA; --amber:#E2A339; --amber-tint:#FBF1DF;
      --line:#DCE6F2; --ink:#152238; --ink-soft:#5E6E85; --white:#FFFFFF;
      font-family:'Inter',sans-serif; color:var(--ink); background:var(--sky);
      min-height:100vh; width:100%;
    }
    .mq h1,.mq h2,.mq h3,.mq h4,.mq .disp { font-family:'Space Grotesk',sans-serif; letter-spacing:-0.01em; }
    .mq .mono { font-family:'IBM Plex Mono',monospace; }
    .mq * { box-sizing:border-box; }
    .mq button { font-family:inherit; cursor:pointer; }
    .mq input,.mq select,.mq textarea { font-family:inherit; }
    .mq ::selection{ background:var(--blue-tint); }
    .mq a { text-decoration:none; color:inherit; }

    .container { max-width:1180px; margin:0 auto; padding:0 24px; }

    /* Buttons */
    .btn { display:inline-flex; align-items:center; gap:8px; padding:11px 20px; border-radius:10px;
      font-weight:600; font-size:14.5px; border:1px solid transparent; transition:.15s; white-space:nowrap; }
    .btn-primary { background:var(--blue); color:#fff; }
    .btn-primary:hover { background:#0F52C4; }
    .btn-outline { background:#fff; color:var(--navy); border-color:var(--line); }
    .btn-outline:hover { border-color:var(--blue); color:var(--blue); }
    .btn-ghost { background:transparent; color:var(--ink-soft); }
    .btn-ghost:hover { background:var(--blue-tint); color:var(--blue); }
    .btn-sm { padding:7px 13px; font-size:13px; border-radius:8px; }
    .btn-danger-o { background:#fff; color:var(--coral); border:1px solid #F2C9C8; }
    .btn-danger-o:hover { background:var(--coral-tint); }
    .btn:disabled { opacity:.45; cursor:not-allowed; }
    .btn-block { width:100%; justify-content:center; }

    /* Cards */
    .card { background:#fff; border:1px solid var(--line); border-radius:16px; padding:22px; }
    .card-soft { background:var(--sky); border:1px solid var(--line); border-radius:16px; padding:22px; }

    /* Badges */
    .badge { display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:600;
      padding:4px 10px; border-radius:999px; }
    .badge-blue { background:var(--blue-tint); color:var(--blue); }
    .badge-mint { background:var(--mint-tint); color:var(--mint); }
    .badge-coral { background:var(--coral-tint); color:var(--coral); }
    .badge-amber { background:var(--amber-tint); color:#9A6B15; }
    .badge-navy { background:#EDF1F7; color:var(--navy-soft); }

    /* Inputs */
    .field-label { font-size:12.5px; font-weight:600; color:var(--navy-soft); margin-bottom:6px; display:block; }
    .field { width:100%; padding:11px 13px; border:1.5px solid var(--line); border-radius:10px; font-size:14.5px;
      background:#fff; color:var(--ink); }
    .field:focus { outline:none; border-color:var(--blue); box-shadow:0 0 0 3px var(--blue-tint); }
    .field-icon-wrap { position:relative; }
    .field-icon-wrap .field { padding-left:38px; }
    .field-icon-wrap svg { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--ink-soft); }

    /* Tables */
    table.mqt { width:100%; border-collapse:collapse; font-size:14px; }
    table.mqt th { text-align:left; font-size:12px; text-transform:uppercase; letter-spacing:.04em;
      color:var(--ink-soft); font-weight:600; padding:10px 14px; border-bottom:1.5px solid var(--line); }
    table.mqt td { padding:13px 14px; border-bottom:1px solid var(--line); vertical-align:middle; }
    table.mqt tr:last-child td { border-bottom:none; }
    table.mqt tbody tr:hover { background:var(--sky); }

    /* Public nav */
    .pubnav { position:sticky; top:0; z-index:40; background:rgba(255,255,255,.9); backdrop-filter:blur(8px);
      border-bottom:1px solid var(--line); }
    .pubnav-inner { display:flex; align-items:center; justify-content:space-between; height:72px; }
    .navlink { padding:8px 14px; border-radius:8px; font-weight:500; color:var(--ink-soft); font-size:14.5px; }
    .navlink.active, .navlink:hover { color:var(--blue); background:var(--blue-tint); }

    /* Sidebar (app shell) */
    .shell { display:flex; min-height:100vh; }
    .sidebar { width:250px; flex-shrink:0; background:var(--navy); color:#fff; display:flex; flex-direction:column;
      position:sticky; top:0; height:100vh; }
    .side-link { display:flex; align-items:center; gap:11px; padding:11px 16px; border-radius:10px; color:#C8D6E8;
      font-size:14.5px; font-weight:500; margin:2px 12px; }
    .side-link:hover { background:rgba(255,255,255,.06); color:#fff; }
    .side-link.active { background:var(--blue); color:#fff; }
    .side-link.active svg { color:#fff; }
    .main { flex:1; min-width:0; }
    .topbar { height:72px; background:#fff; border-bottom:1px solid var(--line); display:flex; align-items:center;
      justify-content:space-between; padding:0 28px; position:sticky; top:0; z-index:20; }

    /* Ticket / token stub — signature element */
    .ticket { position:relative; background:linear-gradient(180deg,#0E2A47 0%,#123A63 100%); color:#fff;
      border-radius:20px; overflow:hidden; }
    .ticket-top { padding:24px 26px 18px; }
    .ticket-tear { position:relative; height:0; border-top:2px dashed rgba(255,255,255,.28); margin:0 0; }
    .ticket-tear::before, .ticket-tear::after { content:""; position:absolute; top:-11px; width:22px; height:22px;
      background:var(--sky); border-radius:50%; }
    .ticket-tear::before { left:-11px; } .ticket-tear::after { right:-11px; }
    .ticket-bottom { padding:18px 26px 24px; display:flex; gap:22px; flex-wrap:wrap; }
    .token-num { font-size:44px; font-weight:600; line-height:1; }

    .progress-track { height:8px; background:var(--line); border-radius:99px; overflow:hidden; }
    .progress-fill { height:100%; border-radius:99px; }

    .stat-icon { width:42px; height:42px; border-radius:11px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }

    .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
    .grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }
    .grid-4 { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; }
    @media (max-width:980px){ .grid-2{grid-template-columns:1fr;} .grid-3{grid-template-columns:1fr 1fr;} .grid-4{grid-template-columns:1fr 1fr;} }

    .chip { padding:9px 15px; border-radius:10px; border:1.5px solid var(--line); font-size:13.5px; font-weight:600;
      color:var(--ink-soft); background:#fff; display:inline-flex; align-items:center; gap:6px; }
    .chip.selected { border-color:var(--blue); background:var(--blue-tint); color:var(--blue); }
    .chip.disabled { opacity:.4; cursor:not-allowed; }

    .avatar { width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center;
      font-weight:600; font-size:14px; color:#fff; flex-shrink:0; }

    .divider { height:1px; background:var(--line); border:none; margin:20px 0; }
    .muted { color:var(--ink-soft); }
    .section-eyebrow { font-size:12.5px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--blue); }

    /* Footer */
    .footer-grid { display:grid; grid-template-columns:1.3fr 1fr 1fr 1.2fr; gap:36px; }
    @media (max-width:820px){ .footer-grid{ grid-template-columns:1fr 1fr; } }
    @media (max-width:520px){ .footer-grid{ grid-template-columns:1fr; } }
    .footer-link { font-size:13.5px; color:#B7C7DE; cursor:pointer; transition:.15s; display:inline-flex; align-items:center; gap:8px; }
    .footer-link:hover { color:#fff; }
    .footer-bottom-link { font-size:12.5px; color:#8FA2BC; cursor:pointer; transition:.15s; }
    .footer-bottom-link:hover { color:#fff; }
  `}</style>
);

/* ------------------------------ Mock data ------------------------------- */
const DEPARTMENTS = [
  { name: "Cardiology", icon: HeartPulse, color: "#E35D5B" },
  { name: "Orthopedics", icon: Activity, color: "#1361E0" },
  { name: "Pediatrics", icon: Sparkles, color: "#0EA987" },
  { name: "Dermatology", icon: ShieldCheck, color: "#E2A339" },
  { name: "General Medicine", icon: Stethoscope, color: "#3B82F6" },
  { name: "Neurology", icon: Activity, color: "#8B5CF6" },
];

const DOCTORS = [
  { id: "D1", name: "Dr. Anita Rao", dept: "Cardiology", workload: 82, exp: 14, rating: 4.8, fee: 700, next: "10:40 AM" },
  { id: "D2", name: "Dr. Wei Chen", dept: "Cardiology", workload: 41, exp: 9, rating: 4.7, fee: 650, next: "9:20 AM" },
  { id: "D3", name: "Dr. Priya Menon", dept: "Orthopedics", workload: 55, exp: 11, rating: 4.6, fee: 600, next: "11:00 AM" },
  { id: "D4", name: "Dr. Samuel Ortiz", dept: "Orthopedics", workload: 30, exp: 6, rating: 4.5, fee: 550, next: "9:00 AM" },
  { id: "D5", name: "Dr. Leah Fischer", dept: "Pediatrics", workload: 64, exp: 10, rating: 4.9, fee: 500, next: "10:00 AM" },
  { id: "D6", name: "Dr. Arjun Nair", dept: "Pediatrics", workload: 22, exp: 4, rating: 4.4, fee: 450, next: "9:40 AM" },
  { id: "D7", name: "Dr. Grace Kim", dept: "Dermatology", workload: 47, exp: 8, rating: 4.6, fee: 600, next: "10:20 AM" },
  { id: "D8", name: "Dr. Michael Obi", dept: "General Medicine", workload: 71, exp: 13, rating: 4.7, fee: 400, next: "9:15 AM" },
  { id: "D9", name: "Dr. Elena Popescu", dept: "General Medicine", workload: 35, exp: 5, rating: 4.5, fee: 400, next: "9:30 AM" },
  { id: "D10", name: "Dr. Farhan Ali", dept: "Neurology", workload: 58, exp: 12, rating: 4.8, fee: 800, next: "11:30 AM" },
];

const TIME_SLOTS = ["9:00 AM","9:20 AM","9:40 AM","10:00 AM","10:20 AM","10:40 AM","11:00 AM","11:20 AM","11:40 AM","2:00 PM","2:20 PM","2:40 PM"];
const CONSULT_TYPES = [
  { key: "new", label: "New Patient", mins: 25 },
  { key: "followup", label: "Follow-up", mins: 12 },
  { key: "general", label: "General Consultation", mins: 15 },
  { key: "chronic", label: "Chronic Disease Review", mins: 20 },
];

const MY_APPOINTMENTS = [
  { id: "APT-2291", doctor: "Dr. Anita Rao", dept: "Cardiology", date: "14 Jul 2026", time: "10:40 AM", type: "Follow-up", status: "Confirmed", token: "C-014" },
  { id: "APT-2265", doctor: "Dr. Grace Kim", dept: "Dermatology", date: "02 Jul 2026", time: "9:40 AM", type: "General Consultation", status: "Completed", token: "D-006" },
  { id: "APT-2210", doctor: "Dr. Michael Obi", dept: "General Medicine", date: "18 Jun 2026", time: "9:15 AM", type: "New Patient", status: "Completed", token: "G-002" },
  { id: "APT-2188", doctor: "Dr. Anita Rao", dept: "Cardiology", date: "29 May 2026", time: "11:00 AM", type: "Chronic Disease Review", status: "Cancelled", token: "C-021" },
];

const PRESCRIPTIONS = [
  { id: "RX-1183", doctor: "Dr. Anita Rao", date: "02 Jul 2026", diagnosis: "Hypertension — stable", meds: ["Amlodipine 5mg — 1-0-0", "Atorvastatin 10mg — 0-0-1"] },
  { id: "RX-1122", doctor: "Dr. Grace Kim", date: "18 Jun 2026", diagnosis: "Contact dermatitis", meds: ["Cetirizine 10mg — 0-0-1", "Hydrocortisone cream — topical BD"] },
  { id: "RX-1074", doctor: "Dr. Michael Obi", date: "18 Jun 2026", diagnosis: "Seasonal viral fever", meds: ["Paracetamol 650mg — SOS", "Vitamin C — 1-0-0"] },
];

const TODAYS_QUEUE = [
  { token: "C-011", name: "Rahul Verma", age: 52, type: "Follow-up", time: "9:00 AM", status: "Completed" },
  { token: "C-012", name: "Meera Das", age: 34, type: "New Patient", time: "9:20 AM", status: "Completed" },
  { token: "C-013", name: "Thomas George", age: 61, type: "Chronic Disease Review", time: "9:40 AM", status: "In Consultation" },
  { token: "C-014", name: "Aisha Khan", age: 45, type: "Follow-up", time: "10:00 AM", status: "Waiting" },
  { token: "C-015", name: "Nikhil Sharma", age: 29, type: "General Consultation", time: "10:20 AM", status: "Waiting" },
  { token: "C-016", name: "Sophia Lee", age: 38, type: "Follow-up", time: "10:40 AM", status: "Waiting" },
];

const ADMIN_PATIENTS = [
  { id: "P-3001", name: "Rahul Verma", age: 52, phone: "98xxxxxx21", visits: 12, lastVisit: "13 Jul 2026" },
  { id: "P-3002", name: "Meera Das", age: 34, phone: "98xxxxxx45", visits: 4, lastVisit: "13 Jul 2026" },
  { id: "P-3003", name: "Aisha Khan", age: 45, phone: "97xxxxxx02", visits: 8, lastVisit: "14 Jul 2026" },
  { id: "P-3004", name: "Nikhil Sharma", age: 29, phone: "99xxxxxx77", visits: 2, lastVisit: "14 Jul 2026" },
  { id: "P-3005", name: "Sophia Lee", age: 38, phone: "90xxxxxx33", visits: 6, lastVisit: "14 Jul 2026" },
];

const WEEK_LOAD = [
  { day: "Mon", appts: 62, avgWait: 18 }, { day: "Tue", appts: 71, avgWait: 22 },
  { day: "Wed", appts: 58, avgWait: 15 }, { day: "Thu", appts: 80, avgWait: 27 },
  { day: "Fri", appts: 74, avgWait: 24 }, { day: "Sat", appts: 45, avgWait: 12 }, { day: "Sun", appts: 20, avgWait: 8 },
];
const DEPT_SHARE = [
  { name: "Cardiology", value: 26, color: "#E35D5B" }, { name: "Orthopedics", value: 20, color: "#1361E0" },
  { name: "Pediatrics", value: 18, color: "#0EA987" }, { name: "Dermatology", value: 12, color: "#E2A339" },
  { name: "General Medicine", value: 16, color: "#3B82F6" }, { name: "Neurology", value: 8, color: "#8B5CF6" },
];

const TESTIMONIALS = [
  { name: "Rahul Verma", role: "Patient · Cardiology", quote: "I knew my token number before I even left the house — walked in 8 minutes before my slot and was seen almost immediately.", rating: 5 },
  { name: "Meera Das", role: "Patient · Pediatrics", quote: "No more sitting in a crowded waiting room for an hour. The live wait estimate was spot on for my daughter's appointment.", rating: 5 },
  { name: "Dr. Anita Rao", role: "Cardiologist, MediQ Partner Clinic", quote: "Workload balancing has smoothed out my afternoon queue. Patients arrive on time and consultations run far more predictably.", rating: 4 },
];

const FAQS = [
  { q: "How does MediQ predict my waiting time?", a: "MediQ combines the doctor's live workload, the consultation type, and how many patients are ahead of you in the queue to generate a real-time estimate — not a static average." },
  { q: "Can I reschedule or cancel an appointment?", a: "Yes. Open My Appointments from your patient dashboard, select the booking, and choose reschedule or cancel — no phone calls needed." },
  { q: "Is my medical data secure?", a: "All records, prescriptions, and consultation notes are encrypted in transit and at rest, and only visible to you and your treating doctor." },
  { q: "Do I need to create an account to book?", a: "You'll need a free patient account so we can track your queue ticket, send arrival reminders, and keep your visit history in one place." },
];


const initials = (name) => name.replace("Dr. ", "").split(" ").map(w => w[0]).slice(0,2).join("");
const avatarColor = (seed) => ["#1361E0","#0EA987","#E2A339","#E35D5B","#8B5CF6","#3B82F6"][seed.length % 6];
const workloadTone = (w) => w >= 70 ? { c: "var(--coral)", bg: "var(--coral-tint)", label: "High load" } : w >= 45 ? { c: "var(--amber)", bg: "var(--amber-tint)", label: "Moderate load" } : { c: "var(--mint)", bg: "var(--mint-tint)", label: "Low load" };

/* Deterministic mock wait-time predictor */
function predictWait(doctor, type, slotIndex) {
  const base = CONSULT_TYPES.find(t => t.key === type)?.mins ?? 15;
  const load = doctor ? doctor.workload : 50;
  const queueAhead = Math.max(0, Math.round((slotIndex ?? 2) * 0.6 + load / 12));
  const wait = Math.round(base * 0.4 + queueAhead * base * 0.55 + load * 0.25);
  return { wait: Math.min(wait, 95), queueAhead };
}

/* ------------------------------- Shell bits ------------------------------ */
const Logo = ({ dark }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
    <div style={{ width: 34, height: 34, borderRadius: 9, background: dark ? "#fff" : "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Activity size={19} color={dark ? "var(--blue)" : "#fff"} strokeWidth={2.5} />
    </div>
    <span className="disp" style={{ fontSize: 20, fontWeight: 700, color: dark ? "#fff" : "var(--navy)" }}>MediQ</span>
  </div>
);

const StatCard = ({ icon: Icon, label, value, sub, tone = "blue" }) => {
  const tones = { blue: ["var(--blue)", "var(--blue-tint)"], mint: ["var(--mint)", "var(--mint-tint)"], coral: ["var(--coral)", "var(--coral-tint)"], amber: ["#9A6B15", "var(--amber-tint)"] };
  const [c, bg] = tones[tone];
  return (
    <div className="card" style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
      <div className="stat-icon" style={{ background: bg }}><Icon size={20} color={c} /></div>
      <div>
        <div style={{ fontSize: 13, color: "var(--ink-soft)", fontWeight: 500 }}>{label}</div>
        <div className="disp" style={{ fontSize: 26, fontWeight: 700, color: "var(--navy)", marginTop: 2 }}>{value}</div>
        {sub && <div style={{ fontSize: 12.5, color: c, fontWeight: 600, marginTop: 3 }}>{sub}</div>}
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const map = {
    Confirmed: "badge-blue", Completed: "badge-mint", Cancelled: "badge-coral",
    Waiting: "badge-amber", "In Consultation": "badge-blue", Active: "badge-mint", "On Leave": "badge-coral",
  };
  return <span className={`badge ${map[status] || "badge-navy"}`}>{status}</span>;
};

/* ================================ APP =================================== */
export default function App() {
  const [role, setRole] = useState(null);       // null | 'patient' | 'doctor' | 'admin'
  const [page, setPage] = useState("home");
  const [mobileNav, setMobileNav] = useState(false);
  const [loginRole, setLoginRole] = useState("patient");

  // booking state
  const [book, setBook] = useState({ dept: "", doctorId: "", date: "", time: "", type: "" });
  const [confirmed, setConfirmed] = useState(null);
  const [consultPatient, setConsultPatient] = useState(TODAYS_QUEUE[2]);
  const [predictSel, setPredictSel] = useState({ doctorId: "D1", type: "followup", time: "10:40 AM" });

  const go = (p) => { setPage(p); setMobileNav(false); window.scrollTo?.({ top: 0 }); };
  const goToSection = (id) => {
    setMobileNav(false);
    if (page !== "home") {
      setPage("home");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };
  const doLogin = (r) => { setRole(r); go(r === "patient" ? "patient-dashboard" : r === "doctor" ? "doctor-dashboard" : "admin-dashboard"); };
  const logout = () => { setRole(null); go("home"); };

  const filteredDoctors = useMemo(() => DOCTORS.filter(d => !book.dept || d.dept === book.dept), [book.dept]);
  const recommended = useMemo(() => [...DOCTORS].sort((a, b) => a.workload - b.workload).slice(0, 3), []);

  const confirmBooking = () => {
    const doc = DOCTORS.find(d => d.id === book.doctorId);
    const slotIndex = TIME_SLOTS.indexOf(book.time);
    const { wait, queueAhead } = predictWait(doc, book.type, slotIndex);
    const arrival = wait > 20 ? "10 min before token time" : "5 min before token time";
    setConfirmed({
      id: "APT-" + Math.floor(2300 + Math.random() * 90),
      doctor: doc, date: book.date, time: book.time,
      type: CONSULT_TYPES.find(t => t.key === book.type)?.label,
      token: (doc?.dept[0] || "G") + "-0" + (14 + queueAhead),
      wait, queueAhead, arrival,
    });
    go("booking-confirmed");
  };

  /* ---------------------------- NAV CONFIG ---------------------------- */
  const NAV = {
    patient: [
      { key: "patient-dashboard", label: "Dashboard", icon: Home },
      { key: "book-appointment", label: "Book Appointment", icon: CalendarCheck2 },
      { key: "waiting-prediction", label: "Waiting Time Prediction", icon: Timer },
      { key: "my-appointments", label: "My Appointments", icon: Calendar },
      { key: "prescriptions", label: "Prescription History", icon: Pill },
      { key: "profile", label: "Profile", icon: UserRound },
    ],
    doctor: [
      { key: "doctor-dashboard", label: "Dashboard", icon: Home },
      { key: "todays-appointments", label: "Today's Appointments", icon: CalendarClock },
      { key: "consultation", label: "Consultation Details", icon: ClipboardCheck },
      { key: "profile", label: "Profile", icon: UserRound },
    ],
    admin: [
      { key: "admin-dashboard", label: "Dashboard", icon: Home },
      { key: "manage-doctors", label: "Manage Doctors", icon: Stethoscope },
      { key: "manage-patients", label: "Manage Patients", icon: Users },
      { key: "appointment-mgmt", label: "Appointment Management", icon: ClipboardList },
      { key: "analytics", label: "Analytics Dashboard", icon: BarChart3 },
    ],
  };

  const roleTitle = { patient: "Patient Portal", doctor: "Doctor Console", admin: "Admin Control Center" };
  const roleName = { patient: "Aisha Khan", doctor: "Dr. Anita Rao", admin: "Admin — Priya S." };

  /* ============================ PUBLIC PAGES =========================== */
  const PublicNav = () => (
    <div className="pubnav">
      <div className="container pubnav-inner">
        <a onClick={() => go("home")}><Logo /></a>
        <div style={{ display: "flex", gap: 4 }} className="desktop-only">
          <a className={`navlink ${page === "home" ? "active" : ""}`} onClick={() => go("home")}>Home</a>
          <a className="navlink" onClick={() => goToSection("departments-section")}>Departments</a>
          <a className="navlink" onClick={() => goToSection("how-it-works-section")}>How it works</a>
          <a className="navlink" onClick={() => goToSection("testimonials-section")}>Testimonials</a>
          <a className="navlink" onClick={() => goToSection("faq-section")}>FAQ</a>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-ghost" onClick={() => go("login")}>Log in</button>
          <button className="btn btn-primary" onClick={() => go("register")}>Register</button>
        </div>
      </div>
    </div>
  );

  const HomePage = () => {
    const [openFaq, setOpenFaq] = useState(0);
    return (
    <div>
      <PublicNav />
      <div className="container" style={{ paddingTop: 64, paddingBottom: 40, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48, alignItems: "center" }}>
        <div>
          <span className="section-eyebrow">Waiting-time intelligence for clinics</span>
          <h1 className="disp" style={{ fontSize: 46, lineHeight: 1.08, margin: "16px 0", color: "var(--navy)" }}>
            Know your token number <br /> before you leave home.
          </h1>
          <p className="muted" style={{ fontSize: 16.5, maxWidth: 480, lineHeight: 1.6 }}>
            MediQ predicts real waiting times from live doctor workload, so patients arrive right on time and clinics balance every queue automatically.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 26 }}>
            <button className="btn btn-primary" onClick={() => go("register")}>Book an appointment <ArrowRight size={16} /></button>
            <button className="btn btn-outline" onClick={() => go("login")}>I'm a doctor / admin</button>
          </div>
          <div style={{ display: "flex", gap: 28, marginTop: 40 }}>
            {[["12,400+", "appointments queued"], ["18 min", "avg. predicted wait"], ["96%", "on-time arrivals"]].map(([n, l]) => (
              <div key={l}><div className="disp" style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)" }}>{n}</div><div style={{ fontSize: 12.5 }} className="muted">{l}</div></div>
            ))}
          </div>
        </div>
        <div className="ticket" style={{ maxWidth: 380, marginLeft: "auto" }}>
          <div className="ticket-top">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12.5, opacity: .75, fontWeight: 600 }}>QUEUE TICKET</span>
              <Ticket size={18} opacity={.8} />
            </div>
            <div className="mono token-num" style={{ marginTop: 14 }}>C-014</div>
            <div style={{ fontSize: 13.5, opacity: .85, marginTop: 6 }}>Dr. Anita Rao · Cardiology</div>
          </div>
          <div className="ticket-tear" />
          <div className="ticket-bottom">
            <div><div style={{ fontSize: 11, opacity: .7 }}>PREDICTED WAIT</div><div className="mono" style={{ fontSize: 20, fontWeight: 600 }}>22 min</div></div>
            <div><div style={{ fontSize: 11, opacity: .7 }}>ARRIVE BY</div><div className="mono" style={{ fontSize: 20, fontWeight: 600 }}>10:30 AM</div></div>
          </div>
        </div>
      </div>

      <div id="departments-section" className="container" style={{ padding: "50px 24px" }}>
        <span className="section-eyebrow">Departments</span>
        <h2 className="disp" style={{ fontSize: 28, margin: "10px 0 22px", color: "var(--navy)" }}>Find care by specialty</h2>
        <div className="grid-3">
          {DEPARTMENTS.map(d => (
            <div key={d.name} className="card" style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div className="stat-icon" style={{ background: d.color + "18" }}><d.icon size={20} color={d.color} /></div>
              <div>
                <div style={{ fontWeight: 600 }}>{d.name}</div>
                <div className="muted" style={{ fontSize: 12.5 }}>{DOCTORS.filter(x => x.dept === d.name).length} doctors available</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="how-it-works-section" style={{ background: "var(--navy)", color: "#fff", padding: "56px 0" }}>
        <div className="container grid-3">
          {[[Timer, "Predictive queueing", "A workload model estimates your wait the moment you pick a slot — not an average, a live number."],
            [Users, "Workload balancing", "New bookings are nudged toward doctors with lighter queues, smoothing demand across the day."],
            [ShieldCheck, "Built for every role", "Dedicated dashboards for patients, doctors and administrators, each showing only what they need."]]
            .map(([Icon, t, d]) => (
              <div key={t}>
                <Icon size={22} color="#8FB4F5" />
                <div className="disp" style={{ fontSize: 18, fontWeight: 700, margin: "12px 0 8px" }}>{t}</div>
                <div style={{ fontSize: 14, color: "#B7C7DE", lineHeight: 1.6 }}>{d}</div>
              </div>
          ))}
        </div>
      </div>

      <div id="testimonials-section" className="container" style={{ padding: "56px 24px" }}>
        <span className="section-eyebrow">Testimonials</span>
        <h2 className="disp" style={{ fontSize: 28, margin: "10px 0 22px", color: "var(--navy)" }}>Trusted by patients and doctors</h2>
        <div className="grid-3">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", gap: 2 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} color="var(--amber)" fill={i < t.rating ? "var(--amber)" : "none"} />
                ))}
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink)" }}>"{t.quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: "auto" }}>
                <div className="avatar" style={{ background: avatarColor(t.name) }}>{initials(t.name)}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{t.name}</div>
                  <div className="muted" style={{ fontSize: 12 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="faq-section" style={{ background: "var(--sky)", padding: "56px 0" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <span className="section-eyebrow">FAQ</span>
          <h2 className="disp" style={{ fontSize: 28, margin: "10px 0 22px", color: "var(--navy)" }}>Frequently asked questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map((f, i) => (
              <div key={f.q} className="card" style={{ padding: "18px 22px", cursor: "pointer" }} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{f.q}</span>
                  <ChevronDown size={18} color="var(--ink-soft)" style={{ transform: openFaq === i ? "rotate(180deg)" : "none", transition: ".2s", flexShrink: 0 }} />
                </div>
                {openFaq === i && <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.6, marginTop: 12 }}>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: "60px 24px", textAlign: "center" }}>
        <h2 className="disp" style={{ fontSize: 30, color: "var(--navy)", marginBottom: 12 }}>Ready to skip the waiting room?</h2>
        <p className="muted" style={{ fontSize: 15.5, maxWidth: 480, margin: "0 auto 26px" }}>Create a free patient account and get your first predicted queue ticket in under two minutes.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="btn btn-primary" onClick={() => go("register")}>Get started <ArrowRight size={16} /></button>
          <button className="btn btn-outline" onClick={() => go("login")}>Log in</button>
        </div>
      </div>

      <Footer />
    </div>
    );
  };

  const Footer = () => (
    <div style={{ background: "var(--navy)", color: "#fff" }}>
      <div className="container footer-grid" style={{ padding: "48px 24px 30px" }}>
        <div>
          <Logo dark />
          <p style={{ fontSize: 13.5, color: "#B7C7DE", lineHeight: 1.65, marginTop: 14, maxWidth: 260 }}>
            Smart healthcare appointment and waiting-time platform — helping patients arrive right on time, every time.
          </p>
        </div>

        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".06em", color: "#8FB4F5", marginBottom: 16 }}>PLATFORM</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="footer-link" onClick={() => go("home")}>Home</span>
            <span className="footer-link" onClick={() => go("home")}>Departments</span>
            <span className="footer-link" onClick={() => go("home")}>How it works</span>
            <span className="footer-link" onClick={() => go("register")}>Register</span>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".06em", color: "#8FB4F5", marginBottom: 16 }}>PORTALS</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="footer-link" onClick={() => { setLoginRole("patient"); go("login"); }}>Patient Login</span>
            <span className="footer-link" onClick={() => { setLoginRole("doctor"); go("login"); }}>Doctor Login</span>
            <span className="footer-link" onClick={() => { setLoginRole("admin"); go("login"); }}>Admin Login</span>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".06em", color: "#8FB4F5", marginBottom: 16 }}>CONTACT</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="footer-link" style={{ cursor: "default" }}><Mail size={14} /> support@mediq.health</span>
            <span className="footer-link" style={{ cursor: "default" }}><Phone size={14} /> +1 (555) 010-2231</span>
            <span className="footer-link" style={{ cursor: "default" }}><MapPin size={14} /> 4 Harborview Ave, Boston MA</span>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}>
        <div className="container" style={{ padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <span style={{ fontSize: 12.5, color: "#8FA2BC" }}>© 2026 MediQ Health Systems — demo interface, mock data only.</span>
          <div style={{ display: "flex", gap: 20 }}>
            <span className="footer-bottom-link" onClick={() => go("home")}>Privacy Policy</span>
            <span className="footer-bottom-link" onClick={() => go("home")}>Terms of Service</span>
            <span className="footer-bottom-link" onClick={() => go("home")}>Contact Us</span>
          </div>
        </div>
      </div>
    </div>
  );

  const LoginPage = () => (
    <div>
      <PublicNav />
      <div className="container" style={{ display: "flex", justifyContent: "center", padding: "56px 24px" }}>
        <div className="card" style={{ width: 420 }}>
          <h2 className="disp" style={{ fontSize: 24, color: "var(--navy)" }}>Welcome back</h2>
          <p className="muted" style={{ fontSize: 14, marginBottom: 20 }}>Log in to continue to your MediQ workspace.</p>
          <div className="field-label">I am a</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
            {["patient", "doctor", "admin"].map(r => (
              <button key={r} className={`chip ${loginRole === r ? "selected" : ""}`} style={{ flex: 1, justifyContent: "center", textTransform: "capitalize" }} onClick={() => setLoginRole(r)}>{r}</button>
            ))}
          </div>
          <div style={{ marginBottom: 14 }}>
            <label className="field-label">Email address</label>
            <div className="field-icon-wrap"><Mail size={16} /><input className="field" defaultValue={loginRole === "patient" ? "aisha.khan@mail.com" : loginRole === "doctor" ? "anita.rao@mediq.com" : "admin@mediq.com"} /></div>
          </div>
          <div style={{ marginBottom: 8 }}>
            <label className="field-label">Password</label>
            <div className="field-icon-wrap"><Lock size={16} /><input type="password" className="field" defaultValue="••••••••" /></div>
          </div>
          <div style={{ textAlign: "right", marginBottom: 18 }}><span style={{ fontSize: 13, color: "var(--blue)", fontWeight: 600, cursor: "pointer" }}>Forgot password?</span></div>
          <button className="btn btn-primary btn-block" onClick={() => doLogin(loginRole)}>Log in as {loginRole} <ChevronRight size={16} /></button>
          <div style={{ textAlign: "center", marginTop: 16, fontSize: 13.5 }} className="muted">
            New patient? <span style={{ color: "var(--blue)", fontWeight: 600, cursor: "pointer" }} onClick={() => go("register")}>Create an account</span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );

  const RegisterPage = () => (
    <div>
      <PublicNav />
      <div className="container" style={{ display: "flex", justifyContent: "center", padding: "56px 24px" }}>
        <div className="card" style={{ width: 460 }}>
          <h2 className="disp" style={{ fontSize: 24, color: "var(--navy)" }}>Create your patient account</h2>
          <p className="muted" style={{ fontSize: 14, marginBottom: 20 }}>Takes less than two minutes.</p>
          <div className="grid-2" style={{ gap: 14 }}>
            <div><label className="field-label">Full name</label><input className="field" placeholder="Jordan Patel" /></div>
            <div><label className="field-label">Phone number</label><input className="field" placeholder="+1 555 010 2231" /></div>
          </div>
          <div style={{ marginTop: 14 }}><label className="field-label">Email address</label><input className="field" placeholder="you@example.com" /></div>
          <div className="grid-2" style={{ gap: 14, marginTop: 14 }}>
            <div><label className="field-label">Date of birth</label><input className="field" type="date" /></div>
            <div><label className="field-label">Gender</label>
              <select className="field"><option>Female</option><option>Male</option><option>Other</option></select>
            </div>
          </div>
          <div style={{ marginTop: 14 }}><label className="field-label">Password</label><input className="field" type="password" placeholder="Create a password" /></div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 20 }} onClick={() => doLogin("patient")}>Create account <ChevronRight size={16} /></button>
          <div style={{ textAlign: "center", marginTop: 16, fontSize: 13.5 }} className="muted">
            Already registered? <span style={{ color: "var(--blue)", fontWeight: 600, cursor: "pointer" }} onClick={() => go("login")}>Log in</span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );

  /* ============================= APP SHELL ============================== */
  const Sidebar = () => (
    <div className="sidebar">
      <div style={{ padding: "22px 20px", borderBottom: "1px solid rgba(255,255,255,.08)" }}><Logo dark /></div>
      <div style={{ padding: "16px 4px", flex: 1 }}>
        {NAV[role].map(item => (
          <div key={item.key} className={`side-link ${page === item.key ? "active" : ""}`} onClick={() => go(item.key)}>
            <item.icon size={17} /> {item.label}
          </div>
        ))}
      </div>
      <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <div className="side-link" onClick={logout}><LogOut size={17} /> Log out</div>
      </div>
    </div>
  );

  const Topbar = ({ title, subtitle }) => (
    <div className="topbar">
      <div>
        <div className="disp" style={{ fontSize: 20, fontWeight: 700, color: "var(--navy)" }}>{title}</div>
        {subtitle && <div className="muted" style={{ fontSize: 13 }}>{subtitle}</div>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Bell size={19} color="var(--ink-soft)" />
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="avatar" style={{ background: avatarColor(roleName[role]) }}>{initials(roleName[role])}</div>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{roleName[role]}</div>
            <div className="muted" style={{ fontSize: 11.5 }}>{roleTitle[role]}</div>
          </div>
        </div>
      </div>
    </div>
  );

  const Shell = ({ title, subtitle, children }) => (
    <div className="shell">
      <Sidebar />
      <div className="main">
        <Topbar title={title} subtitle={subtitle} />
        <div style={{ padding: 28 }}>{children}</div>
      </div>
    </div>
  );

  /* =========================== PATIENT PAGES ============================ */
  const PatientDashboard = () => (
    <Shell title="Good morning, Aisha" subtitle="Here's what's happening with your care today">
      <div className="grid-4">
        <StatCard icon={Calendar} label="Upcoming appointments" value="1" tone="blue" />
        <StatCard icon={Timer} label="Predicted wait next visit" value="22 min" tone="amber" sub="Cardiology · today" />
        <StatCard icon={Pill} label="Active prescriptions" value="2" tone="mint" />
        <StatCard icon={ClipboardList} label="Total visits" value="8" tone="blue" />
      </div>

      <div className="grid-2" style={{ marginTop: 22 }}>
        <div className="ticket">
          <div className="ticket-top">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 12.5, opacity: .75, fontWeight: 600 }}>NEXT APPOINTMENT</span>
              <StatusBadge status="Confirmed" />
            </div>
            <div className="mono token-num" style={{ marginTop: 14 }}>C-014</div>
            <div style={{ fontSize: 13.5, opacity: .9, marginTop: 6 }}>Dr. Anita Rao · Cardiology · Follow-up</div>
            <div style={{ fontSize: 12.5, opacity: .7, marginTop: 2 }}>14 Jul 2026 · 10:40 AM</div>
          </div>
          <div className="ticket-tear" />
          <div className="ticket-bottom">
            <div><div style={{ fontSize: 11, opacity: .7 }}>PREDICTED WAIT</div><div className="mono" style={{ fontSize: 20, fontWeight: 600 }}>22 min</div></div>
            <div><div style={{ fontSize: 11, opacity: .7 }}>ARRIVE BY</div><div className="mono" style={{ fontSize: 20, fontWeight: 600 }}>10:30 AM</div></div>
          </div>
        </div>

        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Quick actions</div>
          {[["Book a new appointment", CalendarCheck2, () => go("book-appointment")],
            ["Check waiting time", Timer, () => go("waiting-prediction")],
            ["View prescription history", Pill, () => go("prescriptions")],
            ["Update profile", UserRound, () => go("profile")]].map(([l, Icon, fn]) => (
            <div key={l} onClick={fn} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 4px", borderBottom: "1px solid var(--line)", cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Icon size={16} color="var(--blue)" /><span style={{ fontSize: 14 }}>{l}</span></div>
              <ChevronRight size={16} color="var(--ink-soft)" />
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );

  const BookAppointmentPage = () => (
    <Shell title="Book an appointment" subtitle="Pick a department, doctor and slot — we'll predict your wait instantly">
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="card">
          <div className="field-label">Department</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
            {DEPARTMENTS.map(d => (
              <div key={d.name} className={`chip ${book.dept === d.name ? "selected" : ""}`} onClick={() => setBook(b => ({ ...b, dept: d.name, doctorId: "" }))}>{d.name}</div>
            ))}
          </div>

          <div className="field-label">Doctor</div>
          <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
            {(book.dept ? filteredDoctors : DOCTORS.slice(0, 4)).map(d => {
              const t = workloadTone(d.workload);
              return (
                <div key={d.id} onClick={() => setBook(b => ({ ...b, doctorId: d.id, dept: d.dept }))}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", border: `1.5px solid ${book.doctorId === d.id ? "var(--blue)" : "var(--line)"}`, borderRadius: 12, background: book.doctorId === d.id ? "var(--blue-tint)" : "#fff", cursor: "pointer" }}>
                  <div className="avatar" style={{ background: avatarColor(d.name) }}>{initials(d.name)}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{d.name}</div>
                    <div className="muted" style={{ fontSize: 12.5 }}>{d.dept} · {d.exp} yrs exp · ★ {d.rating}</div>
                  </div>
                  <span className="badge" style={{ background: t.bg, color: t.c }}>{t.label}</span>
                </div>
              );
            })}
          </div>

          <div className="grid-2" style={{ marginBottom: 18 }}>
            <div><label className="field-label">Date</label><input type="date" className="field" defaultValue="2026-07-14" onChange={e => setBook(b => ({ ...b, date: e.target.value }))} /></div>
            <div>
              <label className="field-label">Consultation type</label>
              <select className="field" value={book.type} onChange={e => setBook(b => ({ ...b, type: e.target.value }))}>
                <option value="">Select type</option>
                {CONSULT_TYPES.map(t => <option key={t.key} value={t.key}>{t.label}</option>)}
              </select>
            </div>
          </div>

          <div className="field-label">Time slot</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
            {TIME_SLOTS.map(t => (
              <div key={t} className={`chip ${book.time === t ? "selected" : ""}`} onClick={() => setBook(b => ({ ...b, time: t }))}>{t}</div>
            ))}
          </div>

          <button className="btn btn-primary btn-block" disabled={!book.dept || !book.doctorId || !book.date || !book.time || !book.type} onClick={confirmBooking}>
            Confirm booking <ChevronRight size={16} />
          </button>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <TrendingUp size={16} color="var(--mint)" /> <span style={{ fontWeight: 700, fontSize: 14.5 }}>Doctor recommendation</span>
            </div>
            <div className="muted" style={{ fontSize: 12.5, marginBottom: 14 }}>Lower current workload — usually shorter waits</div>
            {recommended.map(d => (
              <div key={d.id} onClick={() => setBook(b => ({ ...b, doctorId: d.id, dept: d.dept }))} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid var(--line)", cursor: "pointer" }}>
                <div className="avatar" style={{ background: avatarColor(d.name), width: 34, height: 34, fontSize: 12.5 }}>{initials(d.name)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{d.name}</div>
                  <div className="muted" style={{ fontSize: 11.5 }}>{d.dept}</div>
                </div>
                <span className="badge badge-mint">{d.workload}% load</span>
              </div>
            ))}
          </div>

          {book.doctorId && (
            <div className="card-soft">
              <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 10 }}>Live wait estimate</div>
              {(() => {
                const doc = DOCTORS.find(d => d.id === book.doctorId);
                const { wait } = predictWait(doc, book.type || "general", TIME_SLOTS.indexOf(book.time));
                return (
                  <>
                    <div className="disp" style={{ fontSize: 30, fontWeight: 700, color: "var(--navy)" }}>{wait} min</div>
                    <div className="progress-track" style={{ margin: "10px 0" }}><div className="progress-fill" style={{ width: `${Math.min(wait, 100)}%`, background: wait > 30 ? "var(--coral)" : wait > 15 ? "var(--amber)" : "var(--mint)" }} /></div>
                    <div className="muted" style={{ fontSize: 12.5 }}>Based on {doc.name}'s current queue and workload of {doc.workload}%.</div>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );

  const BookingConfirmedPage = () => confirmed && (
    <Shell title="Booking confirmed" subtitle="Save your token — arrive on time and skip the front-desk queue">
      <div style={{ maxWidth: 460, margin: "0 auto" }}>
        <div className="ticket">
          <div className="ticket-top">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 12.5, opacity: .75, fontWeight: 600 }}>QUEUE TICKET · {confirmed.id}</span>
              <CheckCircle2 size={18} color="#7CE0BC" />
            </div>
            <div className="mono token-num" style={{ marginTop: 14 }}>{confirmed.token}</div>
            <div style={{ fontSize: 13.5, opacity: .9, marginTop: 6 }}>{confirmed.doctor.name} · {confirmed.doctor.dept}</div>
            <div style={{ fontSize: 12.5, opacity: .7, marginTop: 2 }}>{confirmed.type} · {confirmed.date} · {confirmed.time}</div>
          </div>
          <div className="ticket-tear" />
          <div className="ticket-bottom">
            <div><div style={{ fontSize: 11, opacity: .7 }}>PREDICTED WAIT</div><div className="mono" style={{ fontSize: 20, fontWeight: 600 }}>{confirmed.wait} min</div></div>
            <div><div style={{ fontSize: 11, opacity: .7 }}>PATIENTS AHEAD</div><div className="mono" style={{ fontSize: 20, fontWeight: 600 }}>{confirmed.queueAhead}</div></div>
            <div><div style={{ fontSize: 11, opacity: .7 }}>SUGGESTED ARRIVAL</div><div className="mono" style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{confirmed.arrival}</div></div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <button className="btn btn-outline btn-block"><Download size={16} /> Save ticket</button>
          <button className="btn btn-primary btn-block" onClick={() => go("my-appointments")}>View my appointments</button>
        </div>
      </div>
    </Shell>
  );

  const WaitingPredictionPage = () => {
    const doc = DOCTORS.find(d => d.id === predictSel.doctorId);
    const { wait, queueAhead } = predictWait(doc, predictSel.type, TIME_SLOTS.indexOf(predictSel.time));
    const gaugeData = [{ name: "wait", value: wait, fill: wait > 30 ? "#E35D5B" : wait > 15 ? "#E2A339" : "#0EA987" }];
    return (
      <Shell title="Waiting time prediction" subtitle="Check estimated wait for any doctor and slot before you book">
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div className="card">
            <label className="field-label">Doctor</label>
            <select className="field" style={{ marginBottom: 14 }} value={predictSel.doctorId} onChange={e => setPredictSel(s => ({ ...s, doctorId: e.target.value }))}>
              {DOCTORS.map(d => <option key={d.id} value={d.id}>{d.name} — {d.dept}</option>)}
            </select>
            <label className="field-label">Consultation type</label>
            <select className="field" style={{ marginBottom: 14 }} value={predictSel.type} onChange={e => setPredictSel(s => ({ ...s, type: e.target.value }))}>
              {CONSULT_TYPES.map(t => <option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
            <label className="field-label">Time slot</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {TIME_SLOTS.map(t => <div key={t} className={`chip ${predictSel.time === t ? "selected" : ""}`} onClick={() => setPredictSel(s => ({ ...s, time: t }))}>{t}</div>)}
            </div>
          </div>

          <div className="card" style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Predicted wait for {doc.name}</div>
            <div className="muted" style={{ fontSize: 12.5, marginBottom: 6 }}>Current workload {doc.workload}% · {queueAhead} patients ahead of this slot</div>
            <ResponsiveContainer width="100%" height={220}>
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={gaugeData} startAngle={90} endAngle={-270}>
                <RadialBar background dataKey="value" cornerRadius={20} max={95} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div style={{ marginTop: -140, marginBottom: 120 }}>
              <div className="disp" style={{ fontSize: 34, fontWeight: 700, color: "var(--navy)" }}>{wait}<span style={{ fontSize: 16 }}> min</span></div>
            </div>
            <span className="badge badge-blue">Suggested arrival: {wait > 20 ? "10 min early" : "5 min early"}</span>
          </div>
        </div>
      </Shell>
    );
  };

  const MyAppointmentsPage = () => (
    <Shell title="My appointments" subtitle="Track upcoming, past and cancelled visits">
      <div className="card">
        <table className="mqt">
          <thead><tr><th>Token</th><th>Doctor</th><th>Department</th><th>Date & time</th><th>Type</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {MY_APPOINTMENTS.map(a => (
              <tr key={a.id}>
                <td className="mono" style={{ fontWeight: 600 }}>{a.token}</td>
                <td>{a.doctor}</td>
                <td>{a.dept}</td>
                <td>{a.date} · {a.time}</td>
                <td>{a.type}</td>
                <td><StatusBadge status={a.status} /></td>
                <td>{a.status === "Confirmed" && <div style={{ display: "flex", gap: 6 }}><button className="btn btn-sm btn-outline">Reschedule</button><button className="btn btn-sm btn-danger-o">Cancel</button></div>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );

  const PrescriptionHistoryPage = () => (
    <Shell title="Prescription history" subtitle="Past diagnoses and medications from your visits">
      <div style={{ display: "grid", gap: 14 }}>
        {PRESCRIPTIONS.map(rx => (
          <div className="card" key={rx.id}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{rx.diagnosis}</div>
                <div className="muted" style={{ fontSize: 12.5 }}>{rx.doctor} · {rx.date} · {rx.id}</div>
              </div>
              <button className="btn btn-sm btn-outline"><Download size={14} /> PDF</button>
            </div>
            <hr className="divider" style={{ margin: "10px 0" }} />
            {rx.meds.map(m => (
              <div key={m} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, padding: "5px 0" }}><Pill size={14} color="var(--blue)" /> {m}</div>
            ))}
          </div>
        ))}
      </div>
    </Shell>
  );

  const ProfilePage = () => (
    <Shell title="Profile" subtitle="Manage your personal and contact details">
      <div className="card" style={{ maxWidth: 560 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
          <div className="avatar" style={{ width: 60, height: 60, fontSize: 20, background: avatarColor(roleName[role]) }}>{initials(roleName[role])}</div>
          <div><div style={{ fontWeight: 700, fontSize: 17 }}>{roleName[role]}</div><div className="muted" style={{ fontSize: 13 }}>{roleTitle[role]}</div></div>
        </div>
        <div className="grid-2">
          <div><label className="field-label">Full name</label><input className="field" defaultValue={roleName[role]} /></div>
          <div><label className="field-label">Phone</label><input className="field" defaultValue="+1 555 010 2231" /></div>
          <div><label className="field-label">Email</label><input className="field" defaultValue="aisha.khan@mail.com" /></div>
          <div><label className="field-label">Date of birth</label><input className="field" type="date" defaultValue="1990-04-12" /></div>
        </div>
        <label className="field-label" style={{ marginTop: 14 }}>Address</label>
        <textarea className="field" rows={2} defaultValue="221B, Lakeview Residency, Coimbatore" />
        <button className="btn btn-primary" style={{ marginTop: 18 }}>Save changes</button>
      </div>
    </Shell>
  );

  /* ============================ DOCTOR PAGES ============================ */
  const DoctorDashboard = () => (
    <Shell title="Good morning, Dr. Rao" subtitle="Cardiology · 14 Jul 2026">
      <div className="grid-4">
        <StatCard icon={Calendar} label="Today's appointments" value="16" tone="blue" />
        <StatCard icon={Users} label="Patients waiting" value="4" tone="amber" />
        <StatCard icon={Timer} label="Avg. consult time" value="14 min" tone="mint" />
        <StatCard icon={Activity} label="Current workload" value="82%" tone="coral" sub="High load" />
      </div>
      <div className="grid-2" style={{ marginTop: 22 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ fontWeight: 700 }}>Up next in queue</div>
            <span className="btn btn-sm btn-ghost" onClick={() => go("todays-appointments")}>View all</span>
          </div>
          {TODAYS_QUEUE.filter(q => q.status !== "Completed").slice(0, 3).map(p => (
            <div key={p.token} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
              <div className="mono badge badge-blue">{p.token}</div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div><div className="muted" style={{ fontSize: 12 }}>{p.type} · {p.time}</div></div>
              <StatusBadge status={p.status} />
            </div>
          ))}
        </div>
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Manage availability</div>
          {["9:00 AM – 1:00 PM", "2:00 PM – 5:00 PM"].map(slot => (
            <div key={slot} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
              <span style={{ fontSize: 14 }}>{slot}</span><span className="badge badge-mint">Open</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
            <span style={{ fontSize: 14 }}>Sat 9:00 AM – 12:00 PM</span><span className="badge badge-coral">Blocked</span>
          </div>
          <button className="btn btn-outline btn-block" style={{ marginTop: 12 }}><Plus size={15} /> Add availability slot</button>
        </div>
      </div>
    </Shell>
  );

  const TodaysAppointmentsPage = () => (
    <Shell title="Today's appointments" subtitle="14 Jul 2026 · Cardiology queue">
      <div className="card">
        <table className="mqt">
          <thead><tr><th>Token</th><th>Patient</th><th>Age</th><th>Type</th><th>Time</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {TODAYS_QUEUE.map(p => (
              <tr key={p.token}>
                <td className="mono" style={{ fontWeight: 600 }}>{p.token}</td>
                <td>{p.name}</td><td>{p.age}</td><td>{p.type}</td><td>{p.time}</td>
                <td><StatusBadge status={p.status} /></td>
                <td>{p.status === "Waiting" && <button className="btn btn-sm btn-primary" onClick={() => { setConsultPatient(p); go("consultation"); }}>Start</button>}
                    {p.status === "In Consultation" && <button className="btn btn-sm btn-outline" onClick={() => { setConsultPatient(p); go("consultation"); }}>Resume</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );

  const ConsultationDetailsPage = () => (
    <Shell title="Consultation details" subtitle={`Token ${consultPatient.token} · ${consultPatient.name}`}>
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <div className="avatar" style={{ background: avatarColor(consultPatient.name) }}>{initials(consultPatient.name)}</div>
            <div><div style={{ fontWeight: 700 }}>{consultPatient.name}</div><div className="muted" style={{ fontSize: 12.5 }}>Age {consultPatient.age} · {consultPatient.type}</div></div>
          </div>
          <label className="field-label">Chief complaint</label>
          <textarea className="field" rows={2} defaultValue="Occasional chest tightness on exertion, resolves with rest." />
          <label className="field-label" style={{ marginTop: 12 }}>Diagnosis</label>
          <input className="field" defaultValue="Hypertension — stable, routine follow-up" />
          <label className="field-label" style={{ marginTop: 12 }}>Clinical notes</label>
          <textarea className="field" rows={3} defaultValue="BP 132/84. Advised continued medication, salt restriction and follow-up in 6 weeks." />
        </div>

        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Prescription</div>
          {["Amlodipine 5mg — 1-0-0, 30 days", "Atorvastatin 10mg — 0-0-1, 30 days"].map(m => (
            <div key={m} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
              <Pill size={14} color="var(--blue)" /> <span style={{ fontSize: 13.5, flex: 1 }}>{m}</span> <MoreVertical size={14} color="var(--ink-soft)" />
            </div>
          ))}
          <button className="btn btn-ghost" style={{ marginTop: 8 }}><Plus size={14} /> Add medicine</button>
          <hr className="divider" />
          <label className="field-label">Follow-up</label>
          <select className="field" style={{ marginBottom: 14 }}><option>6 weeks</option><option>4 weeks</option><option>3 months</option><option>None</option></select>
          <button className="btn btn-primary btn-block"><CheckCircle2 size={16} /> Complete consultation</button>
        </div>
      </div>
    </Shell>
  );

  /* ============================= ADMIN PAGES ============================= */
  const AdminDashboard = () => (
    <Shell title="Operations overview" subtitle="Across all departments · 14 Jul 2026">
      <div className="grid-4">
        <StatCard icon={Stethoscope} label="Active doctors" value="10" tone="blue" />
        <StatCard icon={Users} label="Registered patients" value="3,214" tone="mint" />
        <StatCard icon={Calendar} label="Appointments today" value="410" tone="amber" />
        <StatCard icon={Timer} label="Avg. wait time" value="19 min" tone="coral" sub="↓ 3 min vs last week" />
      </div>
      <div className="grid-2" style={{ marginTop: 22 }}>
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Weekly appointment load</div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={WEEK_LOAD}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DCE6F2" />
              <XAxis dataKey="day" tick={{ fontSize: 12.5 }} /><YAxis tick={{ fontSize: 12.5 }} />
              <Tooltip /><Bar dataKey="appts" fill="#1361E0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Doctor workload snapshot</div>
          {DOCTORS.slice(0, 5).map(d => {
            const t = workloadTone(d.workload);
            return (
              <div key={d.id} style={{ padding: "9px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 4 }}><span>{d.name}</span><span style={{ fontWeight: 600 }}>{d.workload}%</span></div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${d.workload}%`, background: t.c }} /></div>
              </div>
            );
          })}
        </div>
      </div>
    </Shell>
  );

  const ManageDoctorsPage = () => (
    <Shell title="Manage doctors" subtitle="Roster, specialties and live workload">
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
          <div className="field-icon-wrap" style={{ width: 260 }}><Search size={15} /><input className="field" placeholder="Search doctors" /></div>
          <button className="btn btn-primary btn-sm"><Plus size={15} /> Add doctor</button>
        </div>
        <table className="mqt">
          <thead><tr><th>Doctor</th><th>Department</th><th>Experience</th><th>Workload</th><th>Rating</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {DOCTORS.map(d => {
              const t = workloadTone(d.workload);
              return (
                <tr key={d.id}>
                  <td style={{ display: "flex", alignItems: "center", gap: 10 }}><div className="avatar" style={{ width: 32, height: 32, fontSize: 12, background: avatarColor(d.name) }}>{initials(d.name)}</div>{d.name}</td>
                  <td>{d.dept}</td><td>{d.exp} yrs</td>
                  <td><span className="badge" style={{ background: t.bg, color: t.c }}>{d.workload}% · {t.label}</span></td>
                  <td>★ {d.rating}</td><td><StatusBadge status="Active" /></td>
                  <td><MoreVertical size={16} color="var(--ink-soft)" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Shell>
  );

  const ManagePatientsPage = () => (
    <Shell title="Manage patients" subtitle="Registered patient records">
      <div className="card">
        <div className="field-icon-wrap" style={{ width: 260, marginBottom: 14 }}><Search size={15} /><input className="field" placeholder="Search patients" /></div>
        <table className="mqt">
          <thead><tr><th>ID</th><th>Name</th><th>Age</th><th>Phone</th><th>Visits</th><th>Last visit</th><th></th></tr></thead>
          <tbody>
            {ADMIN_PATIENTS.map(p => (
              <tr key={p.id}>
                <td className="mono">{p.id}</td><td>{p.name}</td><td>{p.age}</td><td>{p.phone}</td><td>{p.visits}</td><td>{p.lastVisit}</td>
                <td><button className="btn btn-sm btn-outline">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );

  const AppointmentManagementPage = () => (
    <Shell title="Appointment management" subtitle="All appointments across departments">
      <div className="card">
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          {["All", "Confirmed", "Waiting", "Completed", "Cancelled"].map((f, i) => (
            <div key={f} className={`chip ${i === 0 ? "selected" : ""}`}><Filter size={13} /> {f}</div>
          ))}
        </div>
        <table className="mqt">
          <thead><tr><th>Token</th><th>Patient</th><th>Doctor</th><th>Department</th><th>Time</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {TODAYS_QUEUE.map(p => (
              <tr key={p.token}>
                <td className="mono">{p.token}</td><td>{p.name}</td><td>Dr. Anita Rao</td><td>Cardiology</td><td>{p.time}</td>
                <td><StatusBadge status={p.status} /></td>
                <td><button className="btn btn-sm btn-outline">Reassign</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );

  const AnalyticsDashboardPage = () => (
    <Shell title="Analytics dashboard" subtitle="System-wide trends and performance">
      <div className="grid-2">
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Appointments by department</div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={DEPT_SHARE} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                {DEPT_SHARE.map(d => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip /><Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Average wait time trend (min)</div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={WEEK_LOAD}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DCE6F2" />
              <XAxis dataKey="day" tick={{ fontSize: 12.5 }} /><YAxis tick={{ fontSize: 12.5 }} />
              <Tooltip /><Line type="monotone" dataKey="avgWait" stroke="#E35D5B" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card" style={{ marginTop: 20 }}>
        <div style={{ fontWeight: 700, marginBottom: 14 }}>Doctor workload distribution</div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={DOCTORS} layout="vertical" margin={{ left: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DCE6F2" />
            <XAxis type="number" tick={{ fontSize: 12 }} /><YAxis dataKey="name" type="category" tick={{ fontSize: 11.5 }} width={120} />
            <Tooltip /><Bar dataKey="workload" radius={[0, 6, 6, 0]}>
              {DOCTORS.map(d => <Cell key={d.id} fill={workloadTone(d.workload).c} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Shell>
  );

  /* ============================== ROUTER ================================ */
  const PAGES = {
    home: HomePage, login: LoginPage, register: RegisterPage,
    "patient-dashboard": PatientDashboard, "book-appointment": BookAppointmentPage,
    "booking-confirmed": BookingConfirmedPage, "waiting-prediction": WaitingPredictionPage,
    "my-appointments": MyAppointmentsPage, prescriptions: PrescriptionHistoryPage, profile: ProfilePage,
    "doctor-dashboard": DoctorDashboard, "todays-appointments": TodaysAppointmentsPage, consultation: ConsultationDetailsPage,
    "admin-dashboard": AdminDashboard, "manage-doctors": ManageDoctorsPage, "manage-patients": ManagePatientsPage,
    "appointment-mgmt": AppointmentManagementPage, analytics: AnalyticsDashboardPage,
  };
  const Current = PAGES[page] || HomePage;

  return (
    <div className="mq">
      <GlobalStyle />
      <Current />
    </div>
  );
}

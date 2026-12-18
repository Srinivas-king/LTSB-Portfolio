import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  Database,
  KeyRound,
  Layers,
  Layout,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { WHAT_I_DO } from '../data/portfolioData';

const ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
};

const FRONTEND_TABS = ['Components', 'State & Hooks', 'UI / Motion'];

const API_ENDPOINTS = [
  {
    id: 'users',
    method: 'GET',
    path: '/api/users',
    status: '200 OK',
    latency: '~38ms',
    activeStep: 'Controller',
    json: `{
  "status": 200,
  "role": "admin",
  "count": 24,
  "users": [
    { "id": "usr_01", "name": "Srinivas", "verified": true }
  ]
}`,
  },
  {
    id: 'login',
    method: 'POST',
    path: '/api/auth/login',
    status: '201 Created',
    latency: '~42ms',
    activeStep: 'JWT Auth',
    json: `{
  "status": 201,
  "auth": "verified",
  "tokenType": "Bearer",
  "expiresIn": "24h"
}`,
  },
  {
    id: 'donors',
    method: 'GET',
    path: '/api/donors',
    status: '200 OK',
    latency: '~34ms',
    activeStep: 'Validation',
    json: `{
  "status": 200,
  "bloodGroup": "O+",
  "branch": "Vijayawada",
  "availableUnits": 18
}`,
  },
];

const DB_TABLES = {
  users: {
    name: 'users',
    relation: '1:N → appointments · donors',
    execBadge: 'Indexed Scan · 1.2ms',
    columns: [
      { name: 'id', type: 'UUID', badge: 'PK' },
      { name: 'email', type: 'VARCHAR(120)', badge: 'INDEX' },
      { name: 'role', type: 'ENUM', badge: 'NOT NULL' },
      { name: 'created_at', type: 'TIMESTAMP', badge: 'DEFAULT' },
    ],
    sql: "SELECT id, email, role FROM users WHERE role = 'doctor' LIMIT 20;",
  },
  appointments: {
    name: 'appointments',
    relation: '1:N ← users (patient & doctor)',
    execBadge: 'Indexed Scan · 1.4ms',
    columns: [
      { name: 'id', type: 'BIGINT', badge: 'PK' },
      { name: 'patient_id', type: 'UUID → users', badge: 'FK' },
      { name: 'slot_time', type: 'TIMESTAMP', badge: 'INDEX' },
      { name: 'status', type: 'ENUM', badge: 'INDEX' },
    ],
    sql: "SELECT a.id, a.slot_time FROM appointments a JOIN users u ON u.id = a.patient_id WHERE a.status = 'confirmed';",
  },
  donors: {
    name: 'donors',
    relation: '1:N ← users (registry)',
    execBadge: 'Indexed Scan · 1.1ms',
    columns: [
      { name: 'id', type: 'INT', badge: 'PK' },
      { name: 'user_id', type: 'UUID → users', badge: 'FK' },
      { name: 'blood_group', type: 'VARCHAR(4)', badge: 'INDEX' },
      { name: 'branch_city', type: 'VARCHAR(64)', badge: 'INDEX' },
    ],
    sql: "SELECT id, blood_group, branch_city FROM donors WHERE blood_group = 'O+' AND eligible = true;",
  },
};

function FrontendPreview() {
  const [activeTab, setActiveTab] = useState('Components');
  const [liveMode, setLiveMode] = useState(true);
  const [dispatchCount, setDispatchCount] = useState(2);
  const [springOn, setSpringOn] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex h-full min-w-0 flex-col justify-between gap-3.5">
      {/* Mini-Window Header (Zero slashes) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
          </div>
          <span className="font-mono text-[11px] font-semibold text-[#065F46]">
            UIWorkbench.jsx · React 19
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="rounded-md border border-emerald-700/20 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#065F46]">
            JS
          </span>
          <span className="rounded-md border border-emerald-700/20 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#059669]">
            TS
          </span>
        </div>
      </div>

      {/* Interactive Tab Switcher */}
      <div className="rounded-2xl border border-emerald-700/15 bg-gradient-to-br from-white to-[#F0FDF4]/90 p-3.5 shadow-xs">
        <div role="tablist" aria-label="Frontend preview tabs" className="mb-3 flex flex-wrap gap-1.5">
          {FRONTEND_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-all active:scale-[0.97] ${
                activeTab === tab
                  ? 'bg-[#065F46] text-white shadow-xs'
                  : 'border border-emerald-700/15 bg-white text-[#475569] hover:border-emerald-600/30 hover:text-[#065F46]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Interactive UI State Preview Card */}
        <div className="rounded-xl border border-emerald-700/15 bg-white p-3.5">
          {activeTab === 'Components' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#059669]">
                    &lt;StatusBadge /&gt;
                  </span>
                  <p className="text-xs font-semibold text-[#0F172A]">
                    {liveMode ? 'Production Ready' : 'Preview Sandbox'}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={liveMode}
                  onClick={() => setLiveMode((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-all active:scale-[0.97] ${
                    liveMode
                      ? 'border-emerald-600/30 bg-emerald-50 text-[#065F46]'
                      : 'border-slate-200 bg-slate-50 text-[#475569]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      liveMode ? 'bg-[#10B981]' : 'bg-slate-400'
                    }`}
                  />
                  <span>{liveMode ? 'Active' : 'Idle'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-900/10 bg-[#F0FDF4]/70 px-3 py-2 font-mono text-[10.5px] text-[#065F46]">
                <span>props: {'{'} variant: &quot;{liveMode ? 'emerald' : 'muted'}&quot; {'}'}</span>
                <span className="font-semibold text-[#059669]">ARIA Valid</span>
              </div>
            </div>
          )}

          {activeTab === 'State & Hooks' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-semibold text-[#065F46]">
                  useReducer(filterState)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDispatchCount((c) => c + 1)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#065F46] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white transition hover:bg-[#059669] active:scale-[0.97]"
                  >
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>+1 Dispatch</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDispatchCount(0)}
                    aria-label="Reset dispatch count"
                    className="inline-flex items-center justify-center rounded-lg border border-emerald-700/20 bg-emerald-50 p-1.5 text-[#065F46] transition hover:bg-emerald-100 active:scale-[0.97]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-emerald-900/10 bg-[#F8FAFC] px-3 py-2 font-mono text-[11px] text-[#0F172A]">
                <span className="text-[#059669]">state</span> = {'{'} synced:{' '}
                <span className="font-semibold text-[#065F46]">true</span>, updates:{' '}
                <span className="font-bold tabular-nums text-[#065F46]">{dispatchCount}</span> {'}'}
              </div>
            </div>
          )}

          {activeTab === 'UI / Motion' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  <span className="font-mono text-[10.5px] font-semibold text-[#065F46]">
                    Spring Physics · 280 / 26
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSpringOn((s) => !s)}
                  className="rounded-lg border border-emerald-700/20 bg-emerald-50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#065F46] transition hover:bg-emerald-100 active:scale-[0.97]"
                >
                  {springOn ? 'Trigger Left' : 'Trigger Right'}
                </button>
              </div>

              <div className="relative h-8 overflow-hidden rounded-lg border border-emerald-900/10 bg-[#F0FDF4] p-1">
                <motion.div
                  animate={{ x: springOn ? '0%' : '105%' }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 280, damping: 24 }
                  }
                  className="flex h-full w-[48%] items-center justify-center rounded-md bg-gradient-to-r from-[#065F46] to-[#059669] font-mono text-[10px] font-semibold text-white shadow-xs"
                >
                  GPU Transform
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compact Core Web Vitals Footer */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-emerald-700/15 bg-white/90 px-3 py-2 text-center">
          <span className="block font-mono text-[10px] font-medium text-[#475569]">CLS</span>
          <span className="font-mono text-xs font-bold tabular-nums text-[#065F46]">0.00</span>
        </div>
        <div className="rounded-xl border border-emerald-700/15 bg-white/90 px-3 py-2 text-center">
          <span className="block font-mono text-[10px] font-medium text-[#475569]">Frame Rate</span>
          <span className="font-mono text-xs font-bold tabular-nums text-[#065F46]">60 FPS</span>
        </div>
        <div className="rounded-xl border border-emerald-700/15 bg-emerald-50/90 px-3 py-2 text-center">
          <span className="block font-mono text-[10px] font-medium text-[#065F46]">WCAG</span>
          <span className="font-mono text-xs font-bold text-[#059669]">Accessible</span>
        </div>
      </div>
    </div>
  );
}

function BackendPreview() {
  const [selectedId, setSelectedId] = useState('users');
  const active = API_ENDPOINTS.find((ep) => ep.id === selectedId) || API_ENDPOINTS[0];
  const pipelineSteps = ['JWT Auth', 'Validation', 'Controller'];

  return (
    <div className="flex h-full min-w-0 flex-col justify-between gap-3.5">
      {/* Explorer Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900/10 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold text-[#065F46]">
            REST API Explorer
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#065F46]">
            {active.status}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold tabular-nums text-[#059669]">
            <Activity className="h-3 w-3" aria-hidden="true" />
            {active.latency}
          </span>
        </div>
      </div>

      {/* Selectable Endpoints */}
      <div className="min-w-0 space-y-2.5">
        <div role="tablist" aria-label="Selectable API endpoints" className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {API_ENDPOINTS.map((ep) => {
            const isSelected = ep.id === active.id;
            return (
              <button
                key={ep.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(ep.id)}
                className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-left font-mono text-[10.5px] transition-all active:scale-[0.98] ${
                  isSelected
                    ? 'border-[#059669]/40 bg-emerald-50/90 text-[#065F46] shadow-xs'
                    : 'border-emerald-900/10 bg-white text-[#475569] hover:border-emerald-600/25 hover:text-[#0F172A]'
                }`}
              >
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                    isSelected ? 'bg-[#065F46] text-white' : 'bg-emerald-100 text-[#065F46]'
                  }`}
                >
                  {ep.method}
                </span>
                <span className="truncate font-semibold">{ep.path}</span>
              </button>
            );
          })}
        </div>

        {/* Middleware Flow */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-600/20 bg-[#F0FDF4]/80 px-3 py-2">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] font-semibold text-[#065F46]">
            {pipelineSteps.map((step, index) => (
              <span key={step} className="inline-flex items-center gap-1.5">
                <span
                  className={`rounded-md px-2 py-0.5 transition-colors ${
                    active.activeStep === step
                      ? 'bg-[#065F46] text-white'
                      : 'bg-white text-[#065F46] border border-emerald-700/15'
                  }`}
                >
                  {step}
                </span>
                {index < pipelineSteps.length - 1 && (
                  <span className="text-[#059669]" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
        </div>

        {/* Formatted JSON Response Preview (Clean Emerald/White Code Surface) */}
        <pre className="max-w-full overflow-x-auto rounded-xl border border-emerald-800/15 bg-[#F8FAFC] p-3 font-mono text-[11px] leading-relaxed text-[#065F46]">
          <code>{active.json}</code>
        </pre>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-emerald-700/15 bg-white/85 px-3.5 py-2 font-mono text-[11px] text-[#475569]">
        <span>Node.js · Express.js · Flask</span>
        <span className="font-semibold text-[#059669]">MVC Layered</span>
      </div>
    </div>
  );
}

function DatabasePreview() {
  const [selectedTable, setSelectedTable] = useState('users');
  const table = DB_TABLES[selectedTable];
  const tableKeys = Object.keys(DB_TABLES);

  return (
    <div className="flex h-full min-w-0 flex-col justify-between gap-3.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900/10 pb-3">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold text-[#065F46]">
            Schema &amp; Query Inspector
          </span>
        </div>
        <span className="rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#065F46]">
          {table.execBadge}
        </span>
      </div>

      {/* Table Selector */}
      <div className="min-w-0 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div role="tablist" aria-label="Selectable database tables" className="flex flex-wrap gap-1.5">
            {tableKeys.map((key) => {
              const active = key === selectedTable;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTable(key)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-all active:scale-[0.97] ${
                    active
                      ? 'bg-[#065F46] text-white shadow-xs'
                      : 'border border-emerald-700/15 bg-white text-[#475569] hover:text-[#065F46]'
                  }`}
                >
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  <span>{key}</span>
                </button>
              );
            })}
          </div>

          <span className="rounded-md border border-emerald-600/20 bg-emerald-50/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#065F46]">
            {table.relation}
          </span>
        </div>

        {/* Normalized Columns */}
        <div className="rounded-xl border border-emerald-700/20 bg-white p-3 shadow-xs">
          <ul className="divide-y divide-emerald-900/10 font-mono text-[11px]">
            {table.columns.map((col) => (
              <li key={col.name} className="flex items-center justify-between py-1.5 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2">
                  <KeyRound
                    className={`h-3 w-3 ${
                      col.badge === 'PK' ? 'text-[#059669]' : 'text-emerald-300'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#0F172A]">{col.name}</span>
                  <span className="text-[10px] text-[#475569]">{col.type}</span>
                </div>
                <span
                  className={`rounded px-1.5 py-0.5 text-[9.5px] font-bold ${
                    col.badge === 'PK'
                      ? 'bg-[#065F46] text-white'
                      : col.badge === 'FK'
                        ? 'bg-emerald-100 text-[#065F46]'
                        : 'border border-emerald-700/15 bg-emerald-50/70 text-[#059669]'
                  }`}
                >
                  {col.badge}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* SQL Query Snippet */}
        <pre className="max-w-full overflow-x-auto rounded-xl border border-emerald-800/15 bg-[#F8FAFC] p-3 font-mono text-[10.5px] leading-relaxed text-[#065F46]">
          <code>{table.sql}</code>
        </pre>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-emerald-700/15 bg-white/85 px-3.5 py-2 font-mono text-[11px] text-[#475569]">
        <span>MySQL · PostgreSQL · 3NF</span>
        <span className="font-semibold text-[#059669]">ACID Compliant</span>
      </div>
    </div>
  );
}

export default function WhatIDo() {
  const [activeId, setActiveId] = useState('frontend');
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="what-i-do"
      className="scroll-mt-24 relative bg-gradient-to-b from-[#F0FDF4]/45 via-[#DCFCE7]/30 to-transparent py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="mb-12 flex flex-col gap-3"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-700/15 bg-white/85 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46]">
            EXPERTISE
          </span>
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Full-Stack Capabilities &amp; Architecture
          </h2>
        </motion.div>

        {/* Split Showcase */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Panel: Dynamic Interactive Architecture Preview */}
          <div className="glass-panel flex min-h-[370px] min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="h-full min-w-0 w-full"
              >
                {activeId === 'frontend' && <FrontendPreview />}
                {activeId === 'backend' && <BackendPreview />}
                {activeId === 'database' && <DatabasePreview />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Panel: 3 Selectable Frosted-White Cards */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
            {WHAT_I_DO.map((item) => {
              const Icon = ICONS[item.id];
              const isActive = activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`group w-full rounded-3xl border p-5 text-left transition-all active:scale-[0.99] sm:p-6 ${
                    isActive
                      ? 'border-[#059669]/45 bg-white/95 shadow-[0_20px_40px_-15px_rgba(6,95,70,0.16)] ring-2 ring-[#10B981]/20'
                      : 'border-emerald-900/12 bg-white/75 backdrop-blur-md hover:border-emerald-600/30 hover:bg-white/90'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
                          isActive
                            ? 'border-emerald-600/20 bg-[#065F46] text-white'
                            : 'border-emerald-700/15 bg-emerald-50 text-[#059669]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-semibold text-[#059669]">
                            {item.index}
                          </span>
                          <h3 className="font-display text-lg font-bold tracking-normal text-[#0F172A]">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 transition-opacity ${
                        isActive ? 'text-[#059669] opacity-100' : 'text-emerald-300 opacity-40'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-2 sm:pl-14">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                          isActive
                            ? 'border border-emerald-600/20 bg-emerald-50 text-[#065F46]'
                            : 'border border-slate-200/80 bg-slate-50 text-[#475569]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  Layout,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { WHAT_I_DO } from '../data/portfolioData';

const ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
};

function FrontendWireframePreview() {
  const [activeTab, setActiveTab] = useState('Components');

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between border-b border-emerald-900/10 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#065F46]">
          App.tsx // React 19 + Tailwind
        </span>
      </div>

      {/* Interactive UI Wireframe */}
      <div className="rounded-2xl border border-emerald-700/15 bg-gradient-to-br from-white to-[#F0FDF4] p-4 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {['Components', 'Hooks', 'Motion'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-all active:scale-[0.97] ${
                activeTab === tab
                  ? 'bg-[#065F46] text-white shadow-xs'
                  : 'border border-emerald-700/15 bg-white text-[#475569] hover:text-[#065F46]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="col-span-2 space-y-2 rounded-xl border border-emerald-700/10 bg-white p-3">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-20 rounded-full bg-emerald-600/20" />
              <span className="font-mono text-[10px] font-semibold text-[#059669]">
                {activeTab}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100" />
            <div className="h-2 w-4/5 rounded-full bg-slate-100" />
            <div className="mt-2 flex gap-2 pt-1">
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] text-[#065F46]">
                Responsive
              </span>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] text-[#065F46]">
                Type-Safe
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-emerald-600/20 bg-emerald-50/70 p-3">
            <span className="font-mono text-[10px] font-semibold text-[#065F46]">CLS</span>
            <span className="font-mono text-lg font-bold text-[#0F172A]">0.00</span>
            <span className="font-mono text-[10px] text-[#059669]">60 FPS</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-emerald-700/15 bg-white/80 px-3.5 py-2.5 font-mono text-[11px] text-[#475569]">
        <span>Bundle: Tree-Shaken ESM</span>
        <span className="font-semibold text-[#059669]">Accessible SPA</span>
      </div>
    </div>
  );
}

function BackendFlowPreview() {
  const [verified, setVerified] = useState(true);

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between border-b border-emerald-900/10 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold text-[#065F46]">
            REST API &amp; JWT Auth Pipeline
          </span>
        </div>
        <button
          type="button"
          onClick={() => setVerified((v) => !v)}
          className="rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#065F46] transition active:scale-[0.97]"
        >
          {verified ? '200 OK' : '401 Guard'}
        </button>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-xl border border-emerald-700/15 bg-white px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#065F46] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              POST
            </span>
            <span className="font-mono text-xs text-[#0F172A]">/api/v1/appointments</span>
          </div>
          <span className="font-mono text-[10px] text-[#059669]">HTTPS</span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-emerald-600/20 bg-emerald-50/75 px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-[#065F46]" aria-hidden="true" />
            <span className="font-mono text-xs font-medium text-[#065F46]">
              verifyJWT() → RBAC Middleware
            </span>
          </div>
          <ShieldCheck className="h-4 w-4 text-[#059669]" aria-hidden="true" />
        </div>

        <div className="rounded-xl border border-emerald-700/15 bg-[#0F172A] p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
          <div>
            {'{'} &quot;status&quot;: {verified ? 200 : 401}, &quot;auth&quot;:{' '}
            {verified ? '"verified"' : '"rejected"'}, &quot;pattern&quot;: &quot;MVC&quot; {'}'}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-emerald-700/15 bg-white/80 px-3.5 py-2.5 font-mono text-[11px] text-[#475569]">
        <span>Node.js • Express.js • Flask</span>
        <span className="font-semibold text-[#059669]">Input Validated</span>
      </div>
    </div>
  );
}

function DatabaseSchemaPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between border-b border-emerald-900/10 pb-3">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold text-[#065F46]">
            Relational ER Schema // MySQL &amp; PostgreSQL
          </span>
        </div>
        <span className="font-mono text-[10px] font-semibold text-[#059669]">3NF</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-emerald-700/20 bg-white p-3 shadow-xs">
          <div className="mb-2 border-b border-emerald-900/10 pb-1 font-mono text-[11px] font-bold text-[#065F46]">
            users
          </div>
          <ul className="space-y-1 font-mono text-[10px] text-[#475569]">
            <li className="flex justify-between">
              <span className="font-semibold text-[#0F172A]">id</span>
              <span className="text-[#059669]">PK UUID</span>
            </li>
            <li className="flex justify-between">
              <span>role</span>
              <span>ENUM</span>
            </li>
            <li className="flex justify-between">
              <span>created_at</span>
              <span>TIMESTAMP</span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-emerald-700/20 bg-emerald-50/75 p-3 shadow-xs">
          <div className="mb-2 border-b border-emerald-900/10 pb-1 font-mono text-[11px] font-bold text-[#065F46]">
            records
          </div>
          <ul className="space-y-1 font-mono text-[10px] text-[#475569]">
            <li className="flex justify-between">
              <span className="font-semibold text-[#0F172A]">id</span>
              <span className="text-[#059669]">PK INT</span>
            </li>
            <li className="flex justify-between">
              <span className="font-semibold text-[#065F46]">user_id</span>
              <span>FK → users</span>
            </li>
            <li className="flex justify-between">
              <span>status</span>
              <span>INDEXED</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-emerald-700/15 bg-white/80 px-3.5 py-2.5 font-mono text-[11px] text-[#475569]">
        <span>JOIN / Indexing Optimization</span>
        <span className="font-semibold text-[#059669]">ACID Compliant</span>
      </div>
    </div>
  );
}

export default function WhatIDo() {
  const [activeId, setActiveId] = useState('frontend');

  return (
    <section
      id="what-i-do"
      className="scroll-mt-24 relative bg-gradient-to-b from-[#F0FDF4]/45 via-[#DCFCE7]/30 to-transparent py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="mb-12 flex flex-col gap-3"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-700/15 bg-white/85 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46]">
            02 // WHAT I DO
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Full-Stack Capabilities &amp; Architecture
          </h2>
        </motion.div>

        {/* Split Showcase */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Panel: Dynamic Interactive Architecture Preview */}
          <div className="glass-panel flex min-h-[340px] flex-col justify-between rounded-3xl p-6 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                {activeId === 'frontend' && <FrontendWireframePreview />}
                {activeId === 'backend' && <BackendFlowPreview />}
                {activeId === 'database' && <DatabaseSchemaPreview />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Panel: 3 Selectable Frosted-White Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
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
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#059669]">
                            {item.index}
                          </span>
                          <h3 className="font-display text-lg font-bold text-[#0F172A]">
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

                  <div className="mt-3.5 flex flex-wrap gap-2 pl-14">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                          isActive
                            ? 'bg-emerald-50 text-[#065F46] border border-emerald-600/20'
                            : 'bg-slate-50 text-[#475569] border border-slate-200/80'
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

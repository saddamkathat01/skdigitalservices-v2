"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Compass,
  Globe,
  ArrowUpRight,
  CheckCircle2,
  Terminal,
  Layers,
  Activity,
} from "lucide-react";

type TabKey = "erp" | "skcad" | "web";

export function HeroStudioPreview() {
  const [activeTab, setActiveTab] = useState<TabKey>("erp");

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/15 via-slate-900/5 to-emerald-500/15 blur-2xl"
      />

      {/* Browser Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 text-slate-100 shadow-2xl shadow-slate-900/15">
        {/* Top Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-mono text-[11px] text-slate-400">
              skdigitalservices.online // production-stack
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            LIVE SYSTEMS
          </span>
        </div>

        {/* Interactive Division Switcher Tabs */}
        <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-900/50 p-1.5 gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("erp")}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
              activeTab === "erp"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Enterprise ERP</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("skcad")}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
              activeTab === "skcad"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
            }`}
          >
            <Compass className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">SKCAD Studio</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("web")}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
              activeTab === "web"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
            }`}
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Client Sites</span>
          </button>
        </div>

        {/* Dynamic Viewport Body */}
        <div className="p-5 sm:p-6 min-h-[300px] flex flex-col justify-between">
          {activeTab === "erp" && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                    BTU Portal
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    Enrollment & SBI ePay Reconciliation Engine
                  </h3>
                </div>
                <Link
                  href="/work/university-enrollment-erp"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors shrink-0"
                >
                  Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <p className="text-[11px] text-slate-400">Active Students</p>
                  <p className="mt-1 text-lg font-bold text-white">5,600+</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <p className="text-[11px] text-slate-400">Reconciled</p>
                  <p className="mt-1 text-lg font-bold text-emerald-400">₹1.85 Cr</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <p className="text-[11px] text-slate-400">Encryption</p>
                  <p className="mt-1 text-lg font-bold text-blue-400">AES-128</p>
                </div>
              </div>

              {/* Terminal Audit Log */}
              <div className="rounded-xl border border-slate-800 bg-black/60 p-3.5 font-mono text-[11px] leading-relaxed text-slate-300">
                <div className="flex items-center gap-1.5 text-slate-500 mb-1.5">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  <span>gateway-webhook-verifier.log</span>
                </div>
                <p className="text-emerald-400">
                  ✓ [200 OK] SBI_EPAY_CALLBACK verified via AES-128-CBC
                </p>
                <p className="text-slate-400">
                  → Ledger lock acquired · Zero duplicate receipt collisions
                </p>
                <p className="text-blue-400">
                  → Python batch reconciliation check: 100.00% matched
                </p>
              </div>
            </div>
          )}

          {activeTab === "skcad" && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                    In-House Software Product
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    SKCAD — Browser-Based 2D Civil & Architectural CAD
                  </h3>
                </div>
                <a
                  href="https://skcad.skdigitalservices.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500 transition-colors shrink-0"
                >
                  Launch App <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Simulated 2D Blueprint Canvas */}
              <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#071324] p-4">
                <svg
                  viewBox="0 0 400 135"
                  className="w-full h-32 text-cyan-400/80"
                  fill="none"
                >
                  {/* Grid Lines */}
                  <defs>
                    <pattern
                      id="cadGrid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        stroke="rgba(56,189,248,0.12)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="400" height="135" fill="url(#cadGrid)" />
                  {/* Architectural Floor Plan Geometry */}
                  <rect
                    x="45"
                    y="22"
                    width="210"
                    height="90"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  <line
                    x1="145"
                    y1="22"
                    x2="145"
                    y2="112"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* Door Arc */}
                  <path
                    d="M 145 78 A 24 24 0 0 1 169 102"
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                  />
                  {/* Dimension Markers */}
                  <line
                    x1="45"
                    y1="12"
                    x2="255"
                    y2="12"
                    stroke="#94a3b8"
                    strokeWidth="1"
                  />
                  <text
                    x="130"
                    y="10"
                    fill="#94a3b8"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    12,400 mm
                  </text>
                  <circle cx="255" cy="112" r="3.5" fill="#10b981" />
                  <text
                    x="266"
                    y="115"
                    fill="#10b981"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    SNAP: ENDPOINT
                  </text>
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-cyan-400" />
                  Next.js · Konva.js Canvas · PostgreSQL
                </span>
                <Link
                  href="/products/skcad"
                  className="text-slate-200 underline underline-offset-4 hover:text-white"
                >
                  View Technical Specs →
                </Link>
              </div>
            </div>
          )}

          {activeTab === "web" && (
            <div className="space-y-3.5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    Verified Production Deployments
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    Live Client Websites & Digital Platforms
                  </h3>
                </div>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors shrink-0"
                >
                  All Work <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    name: "SuptaTech",
                    stack: "Corporate Web Platform · SEO Architecture",
                    status: "Live Production",
                    href: "/work/suptatech",
                  },
                  {
                    name: "SabkaHub",
                    stack: "Multi-Category Content & Discovery Portal",
                    status: "Live Production",
                    href: "/work/sabkahub",
                  },
                  {
                    name: "TechBharta",
                    stack: "Technology Publication & Core Web Vitals",
                    status: "Live Production",
                    href: "/work/techbharta",
                  },
                ].map((site) => (
                  <Link
                    key={site.name}
                    href={site.href}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 hover:border-slate-700 hover:bg-slate-900 transition-all"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {site.name}
                      </p>
                      <p className="text-xs text-slate-400">{site.stack}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> {site.status}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Footer Status Bar */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-blue-400" />
              Zero dummy templates · 100% verifiable engineering
            </span>
            <span className="font-mono text-slate-500">Ajmer, IN</span>
          </div>
        </div>
      </div>
    </div>
  );
}
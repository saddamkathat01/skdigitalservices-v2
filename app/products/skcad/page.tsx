import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Ruler,
  Terminal,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PRODUCTS_DATA, SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: `SKCAD — Browser-Based 2D Civil & Technical CAD Studio | ${SITE_CONFIG.name}`,
  description:
    "SKCAD is a zero-install, browser-based 2D CAD drafting platform engineered by SK Digital Services for civil engineers, architects, and technical drawing students.",
};

export default function SkcadProductPage() {
  const { skcad } = PRODUCTS_DATA;

  return (
    <div className="bg-slate-50">
      {/* 1. HERO SECTION */}
      <section className="border-b border-slate-200 bg-slate-950 pt-10 pb-16 sm:pt-14 sm:pb-24 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Products
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="bg-indigo-600 text-white hover:bg-indigo-600">
                  <Cpu className="mr-1.5 h-3.5 w-3.5" />
                  {skcad.badge}
                </Badge>
                <span className="font-mono text-xs text-slate-400">
                  Engineered by {SITE_CONFIG.name}
                </span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.12]">
                {skcad.name}: Precision 2D CAD Drafting{" "}
                <span className="text-indigo-400">Inside Your Browser.</span>
              </h1>

              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                {skcad.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={skcad.liveAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-indigo-600 hover:bg-indigo-500 text-white font-semibold h-12 px-6"
                  )}
                >
                  Open Live SKCAD Workspace
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>

                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-slate-700 bg-slate-900 text-white hover:bg-slate-800 h-12"
                  )}
                >
                  Request Custom CAD / Web Tool
                </Link>
              </div>
            </div>

            {/* Right Technical Specs Card */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Technical Specifications
                </span>
                <Ruler className="h-4 w-4 text-indigo-400" />
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-slate-800/60 pb-2.5">
                  <dt className="text-slate-400">Platform Type</dt>
                  <dd className="font-semibold text-white">
                    Zero-Install Web Application
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-800/60 pb-2.5">
                  <dt className="text-slate-400">Primary Domain</dt>
                  <dd className="font-semibold text-white">
                    2D Civil & Architectural Drafting
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-800/60 pb-2.5">
                  <dt className="text-slate-400">Core Engine</dt>
                  <dd className="font-semibold text-white">
                    React + HTML5 Canvas Geometry
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Current Release</dt>
                  <dd className="font-semibold text-emerald-400">
                    Public Live Beta
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {skcad.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE FEATURES GRID */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Built for Speed, Precision & Accessibility
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {skcad.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 shrink-0" />
                  <h3 className="text-lg font-bold text-slate-900">
                    {feat.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING PROOF BANNER */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-7 sm:p-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
                <Terminal className="h-4 w-4" />
                Why SKCAD Matters for Our Clients
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                An agency that builds its own CAD engine can handle your
                complex web software.
              </h2>
              <p className="text-sm text-slate-600">
                Building interactive coordinate geometry and state management in
                React requires serious frontend architecture—the same rigor we
                bring to every client web application.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={skcad.liveAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-slate-900 hover:bg-indigo-600 text-white"
                )}
              >
                Launch SKCAD
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
              <Link
                href="/services/custom-web-saas-development"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "bg-white border-slate-300"
                )}
              >
                <Layers className="mr-2 h-4 w-4" />
                Custom SaaS Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
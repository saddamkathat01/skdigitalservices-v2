import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Cpu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { WorkShowcase } from "@/components/work/work-showcase";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Our Work — Verified Case Studies, Live Platforms & Prototypes",
  description:
    "Explore enterprise portals handling 5,600+ users and ₹1.85 Cr+ in transactions, live client websites (SuptaTech, SabkaHub, TechBharta), and UI/UX prototypes.",
};

export default function WorkPage() {
  return (
    <div className="bg-slate-50">
      {/* 1. HERO HEADER */}
      <section className="border-b border-slate-200 bg-white pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              TRANSPARENT EXECUTION LEDGER
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              Real engineering, live deployments &{" "}
              <span className="text-indigo-600">verifiable architecture.</span>
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Most agency portfolios blur the line between paid production
              systems and design mockups. At {SITE_CONFIG.name}, every project
              is categorized transparently—so you can inspect live production
              sites, enterprise backend architecture, and UI/UX concepts with
              complete clarity.
            </p>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FILTERABLE PORTFOLIO */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkShowcase />
        </div>
      </section>

      {/* 3. IN-HOUSE SOFTWARE CROSS-LINK */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                <Cpu className="h-4 w-4" />
                In-House Product Engineering
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Looking for our standalone software & published books?
              </h2>
              <p className="text-sm text-slate-600">
                Explore <strong>SKCAD</strong> (our browser-based 2D CAD
                drafting platform) and our <strong>Salesforce Simplified</strong>{" "}
                technical book series in the Products division.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-slate-900 hover:bg-indigo-600 text-white"
                )}
              >
                <Layers className="mr-2 h-4 w-4" />
                Explore Products & Books
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "bg-white border-slate-300"
                )}
              >
                Start a Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
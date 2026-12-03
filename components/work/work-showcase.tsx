"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Globe,
  Archive,
  Sparkles,
  CheckCircle2,
  Info,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FEATURED_PROJECTS, type ProjectTier } from "@/lib/site-data";

type FilterOption = "all" | ProjectTier;

const FILTER_TABS: { id: FilterOption; label: string; count?: number }[] = [
  { id: "all", label: "All Work" },
  { id: "enterprise", label: "Enterprise Systems" },
  { id: "live", label: "Live Client Sites" },
  { id: "archived", label: "Archived Deployments" },
  { id: "concept", label: "UI/UX Concepts" },
];

function getTierBadgeStyle(tier: ProjectTier) {
  switch (tier) {
    case "enterprise":
      return "bg-indigo-600 text-white hover:bg-indigo-600";
    case "live":
      return "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-50";
    case "archived":
      return "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-50";
    case "concept":
      return "bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-50";
  }
}

function getTierIcon(tier: ProjectTier) {
  switch (tier) {
    case "enterprise":
      return <ShieldCheck className="h-3.5 w-3.5 mr-1" />;
    case "live":
      return <Globe className="h-3.5 w-3.5 mr-1" />;
    case "archived":
      return <Archive className="h-3.5 w-3.5 mr-1" />;
    case "concept":
      return <Sparkles className="h-3.5 w-3.5 mr-1" />;
  }
}

export function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const enterpriseProject = FEATURED_PROJECTS.find(
    (p) => p.tier === "enterprise"
  );

  const filteredProjects = FEATURED_PROJECTS.filter((project) => {
    if (activeFilter === "all") return project.tier !== "enterprise";
    return project.tier === activeFilter;
  });

  return (
    <div className="space-y-12">
      {/* FLAGSHIP ENTERPRISE SPOTLIGHT (Shown on 'all' or 'enterprise') */}
      {(activeFilter === "all" || activeFilter === "enterprise") &&
        enterpriseProject && (
          <div className="rounded-2xl border border-indigo-200 bg-slate-950 p-7 sm:p-10 text-white shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge className="bg-indigo-600 text-white hover:bg-indigo-600">
                  <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
                  Flagship Enterprise Architecture
                </Badge>
                <span className="font-mono text-xs text-slate-400">
                  {enterpriseProject.year} · {enterpriseProject.category}
                </span>
              </div>
              <span className="text-xs font-medium text-emerald-400">
                ● Verified Production Scale
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {enterpriseProject.title}
                </h2>
                <p className="text-sm font-medium text-indigo-300">
                  {enterpriseProject.subtitle}
                </p>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {enterpriseProject.summary}
                </p>

                {/* Metrics Row */}
                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                  {enterpriseProject.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3"
                    >
                      <p className="text-sm font-bold text-white">{metric}</p>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {enterpriseProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: System Pipeline Preview */}
              <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    End-to-End Execution Pipeline
                  </p>
                  <ol className="mt-4 space-y-2.5 text-xs text-slate-300">
                    {enterpriseProject.architectureSteps?.map((step, i) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 font-mono text-[10px] font-bold text-indigo-300">
                          {i + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <Link
                    href={`/work/${enterpriseProject.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    Inspect Full Engineering Breakdown
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* FILTER BAR */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
          Live sites, archived client work & UI concepts are clearly labeled.
        </p>
      </div>

      {/* PROJECT CARDS GRID */}
      {activeFilter !== "enterprise" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card
              key={project.slug}
              className="flex flex-col justify-between border-slate-200 bg-white shadow-sm transition-all hover:border-indigo-300 hover:shadow-md"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge className={getTierBadgeStyle(project.tier)}>
                    {getTierIcon(project.tier)}
                    {project.tierLabel}
                  </Badge>
                  <span className="text-[11px] font-medium text-slate-400">
                    {project.category}
                  </span>
                </div>

                <CardTitle className="mt-3 text-lg text-slate-900">
                  {project.title}
                </CardTitle>
                <p className="text-xs font-medium text-indigo-600">
                  {project.subtitle}
                </p>
                <CardDescription className="pt-2 text-xs leading-relaxed text-slate-600">
                  {project.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="space-y-1.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="border-t border-slate-100 pt-4 flex items-center justify-between gap-2">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                >
                  Case Study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-800 hover:bg-slate-200 transition-colors"
                  >
                    {project.tier === "concept" ? "Live Preview" : "Live Site"}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="text-[11px] font-medium text-slate-400">
                    {project.tier === "archived"
                      ? "Domain Retired"
                      : "Design Showcase"}
                  </span>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  ShieldAlert,
  Terminal,
  Wrench,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { FEATURED_PROJECTS, SITE_CONFIG } from "@/lib/site-data";

interface WorkDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title} — Case Study | ${SITE_CONFIG.name}`,
    description: project.summary,
  };
}

async function WorkDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = FEATURED_PROJECTS.filter(
    (p) => p.slug !== project.slug
  ).slice(0, 3);

  return (
    <div className="bg-slate-50">
      {/* 1. HEADER */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Work
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge className="bg-indigo-600 text-white hover:bg-indigo-600">
              {project.tierLabel}
            </Badge>
            <span className="text-xs font-semibold text-slate-500">
              {project.category} · {project.year}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
            {project.title}
          </h1>

          <p className="mt-3 text-lg font-medium text-indigo-600">
            {project.subtitle}
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {project.summary}
          </p>

          {/* Metrics Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5"
              >
                <p className="text-sm font-bold text-slate-900">{metric}</p>
              </div>
            ))}
          </div>

          {/* Action / Live Link or Transparency Note */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-slate-900 hover:bg-indigo-600 text-white font-semibold"
                )}
              >
                {project.tier === "concept"
                  ? "Open Live Prototype"
                  : "Visit Live Production Website"}
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            ) : (
              project.liveNote && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs font-medium text-amber-900">
                  <Info className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>{project.liveNote}</span>
                </div>
              )
            )}

            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-slate-300 text-slate-800"
              )}
            >
              Build Something Similar
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM & ENGINEERING SOLUTION */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600">
                <ShieldAlert className="h-4 w-4" />
                The Challenge
              </div>
              <h2 className="mt-3 text-xl font-bold text-slate-900">
                Business & Technical Bottleneck
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600">
                <Wrench className="h-4 w-4" />
                The Architecture
              </div>
              <h2 className="mt-3 text-xl font-bold text-slate-900">
                Engineering Resolution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Workflow Pipeline & Tech Stack */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {project.architectureSteps && (
              <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Terminal className="h-4 w-4 text-indigo-600" />
                  System Execution Workflow
                </div>
                <ol className="mt-5 space-y-3.5 text-sm text-slate-700">
                  {project.architectureSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-mono text-xs font-bold text-indigo-700 border border-indigo-200">
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div
              className={
                project.architectureSteps
                  ? "md:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
                  : "md:col-span-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
              }
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-indigo-600" />
                Technology Stack
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Deep Troubleshooting Breakdown (e.g. University ERP AES-128 & SBI ePay) */}
          {project.challenges && project.challenges.length > 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8 text-white">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-400">
                Production Troubleshooting & Security Hardening
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                Real Engineering Challenges Solved
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {project.challenges.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 space-y-3"
                  >
                    <h3 className="text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">
                        Root Cause
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.rootCause}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                        Resolution
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {item.resolution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. MORE CASE STUDIES */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Explore More Case Studies
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/work/${other.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:border-indigo-300 hover:bg-white hover:shadow-sm"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  {other.tierLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {other.title}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                  {other.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                  Read Case Study <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function WorkDetailPage({ params }: WorkDetailProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-20 text-sm text-slate-500">
          Loading case study...
        </div>
      }
    >
      <WorkDetailContent params={params} />
    </Suspense>
  );
}
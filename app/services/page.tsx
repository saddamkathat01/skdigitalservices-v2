import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services — Custom Software, Enterprise Portals & Web Development",
  description:
    "Explore focused software engineering, enterprise portal automation, website redesign, and technical SEO services delivered by SK Digital Services.",
};

const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-Scope Project",
    subtitle: "Best for websites, redesigns & defined MVPs",
    points: [
      "Clear upfront deliverables, milestones & timeline",
      "Transparent payment split (Advance → Staging → Launch)",
      "Full source-code handover upon completion",
    ],
  },
  {
    title: "Enterprise Portal & Integration",
    subtitle: "Best for ERP workflows, fee portals & gateways",
    points: [
      "Database schema & security architecture included",
      "Server-side validation, audit logs & staging QA",
      "Post-launch deployment & live traffic monitoring",
    ],
  },
  {
    title: "Ongoing Maintenance & SEO",
    subtitle: "Best for growing platforms needing continuous care",
    points: [
      "Security patches, uptime checks & dependency updates",
      "Technical SEO & Core Web Vitals optimization",
      "Priority feature additions & content updates",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-slate-50">
      {/* 1. PAGE HERO */}
      <section className="border-b border-slate-200 bg-white pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
              <Wrench className="h-3.5 w-3.5" />
              CORE ENGINEERING CAPABILITIES
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              Practical software & web engineering—built around{" "}
              <span className="text-indigo-600">measurable outcomes.</span>
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              We don&apos;t claim to do everything. {SITE_CONFIG.name} focuses
              on four core disciplines where we have proven production track
              records—from high-concurrency payment portals to fast Next.js
              web platforms.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FOUR CORE SERVICES DETAILED CARDS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service, index) => (
            <Card
              key={service.slug}
              className="overflow-hidden border-slate-200 bg-white shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Column: Overview & Proof */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">
                        0{index + 1}
                      </span>
                      <Badge variant="outline" className="text-slate-600">
                        <Clock className="mr-1.5 h-3 w-3 text-indigo-600" />
                        {service.timeline}
                      </Badge>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold text-slate-900">
                      {service.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-indigo-600">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {service.overview}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {service.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Real Proof Callout */}
                  <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Proven Track Record
                      </p>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">
                        {service.proofReference.title}
                      </p>
                      <p className="text-xs text-slate-600">
                        {service.proofReference.metric}
                      </p>
                    </div>
                    <Link
                      href={service.proofReference.link}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
                    >
                      Verify Proof
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Deliverables & Action */}
                <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/50 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Key Deliverables
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-slate-700">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-slate-200/80 space-y-2 text-xs text-slate-600">
                      <p>
                        <strong className="text-slate-900">Best For:</strong>{" "}
                        {service.idealFor}
                      </p>
                      <p>
                        <strong className="text-slate-900">Engagement:</strong>{" "}
                        {service.startingScope}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "bg-slate-900 hover:bg-indigo-600 text-white"
                      )}
                    >
                      Explore Full Scope
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "bg-white border-slate-300"
                      )}
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. HOW WE WORK / ENGAGEMENT MODELS */}
      <section className="border-t border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Transparent Collaboration
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Clear Engagement Models—No Hidden Surprises
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Every project begins with a written scope document, realistic
              timeline, and milestone checkpoints.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <Card key={model.title} className="border-slate-200 bg-slate-50/60">
                <CardHeader>
                  <CardTitle className="text-lg text-slate-900">
                    {model.title}
                  </CardTitle>
                  <CardDescription className="text-xs font-medium text-indigo-600">
                    {model.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {model.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <ShieldCheck className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              Direct Technical Consultation
            </div>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Not sure which architecture fits your budget and timeline?
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Share your requirements—we&apos;ll recommend the leanest, most
              reliable technical approach without over-engineering.
            </p>
          </div>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
            )}
          >
            Discuss Your Project
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
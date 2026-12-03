import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  MapPin,
  ShieldCheck,
  Terminal,
  UserCheck,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  FOUNDER_PROFILE,
  PROFICIENCY_STACK,
  SITE_CONFIG,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: `About Us — Engineering Story, Founder & Tech Stack | ${SITE_CONFIG.name}`,
  description:
    "Learn about SK Digital Services, founded by Saddam Kathat in Ajmer, India. Discover our 3-pillar ecosystem spanning enterprise portals, SKCAD software, and technical publishing.",
};

const CORE_VALUES = [
  {
    title: "Zero-Trust Engineering",
    desc: "Whether handling ₹1.85 Cr+ in university fee reconciliations or simple contact forms, security, server-side validation, and auditability come first.",
  },
  {
    title: "Proof Over Hype",
    desc: "We never use fake client logos, inflated ratings, or vague buzzwords. Live deployments, archived work, and UI prototypes are labeled transparently.",
  },
  {
    title: "Maintainable Architecture",
    desc: "Clean TypeScript, normalized SQL schemas, and modular React components ensure your software can scale for years without costly rewrites.",
  },
  {
    title: "Direct Builder Accountability",
    desc: "You work directly with the engineer architecting your system—eliminating middleman miscommunication and bloated agency timelines.",
  },
];

const KEY_METRICS = [
  {
    value: "5,600+",
    label: "Enterprise Portal Users",
    sub: "Processed in a single university academic cycle",
  },
  {
    value: "₹1.85 Cr+",
    label: "Transactions Reconciled",
    sub: "Zero discrepancies via AES-128 SBI ePay pipeline",
  },
  {
    value: "3 Divisions",
    label: "Unified Tech Ecosystem",
    sub: "Client Services · SKCAD Software · Publishing",
  },
  {
    value: "4.6 ★",
    label: "Published Author Rating",
    sub: "Salesforce Career Path Series on Amazon",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      {/* 1. HERO & COMPANY POSITIONING */}
      <section className="border-b border-slate-200 bg-white pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
              <Building2 className="h-3.5 w-3.5" />
              ABOUT SK DIGITAL SERVICES
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              A software engineering &{" "}
              <span className="text-indigo-600">digital products company.</span>
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Headquartered in {SITE_CONFIG.location}, {SITE_CONFIG.name} was
              built on a simple conviction: the best technology partners don&apos;t
              just assemble templates for clients—they engineer mission-critical
              software, ship their own products, and share real technical
              knowledge.
            </p>
          </div>

          {/* Verifiable Metrics Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6"
              >
                <p className="text-3xl font-extrabold tracking-tight text-indigo-600">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR STORY & 3-DIVISION ECOSYSTEM */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Story */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Our Story & Vision
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                From high-concurrency institutional systems to a multi-product
                tech studio.
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {SITE_CONFIG.name} started with hands-on software engineering—solving
                complex real-world problems like digitizing university student
                enrollments, building rule-driven late-fee calculators, and
                integrating bank-grade AES-128 encrypted payment gateways.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                As our technical capabilities expanded, we structured{" "}
                {SITE_CONFIG.name} as a parent technology brand operating across
                three distinct divisions—allowing client work, standalone software
                R&D, and technical publishing to reinforce one another.
              </p>

              {/* 3 Divisions Cards */}
              <div className="space-y-3 pt-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3.5">
                  <Code2 className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      1. Client Engineering & Web Platforms
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Custom Next.js applications, enterprise portals, payment
                      integrations, and high-converting business websites.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3.5">
                  <Cpu className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      2. Software Product Lab (SKCAD)
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      In-house browser software including SKCAD—a zero-install 2D
                      civil & architectural CAD drafting platform.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3.5">
                  <BookOpen className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      3. Technical Publishing (TechSaddam)
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Authored step-by-step books on Salesforce CRM and software
                      development published globally on Amazon Kindle.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Principles Grid */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                How We Operate
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Core Engineering Principles
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-1">
                {CORE_VALUES.map((val) => (
                  <Card
                    key={val.title}
                    className="border-slate-200 bg-white shadow-sm"
                  >
                    <CardHeader className="pb-2">
                      <ShieldCheck className="h-5 w-5 text-indigo-600 mb-1" />
                      <CardTitle className="text-base text-slate-900">
                        {val.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-xs leading-relaxed text-slate-600">
                        {val.desc}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDER & LEADERSHIP PROFILE */}
      <section className="border-t border-b border-slate-200 bg-slate-950 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Founder Bio */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3.5 py-1 text-xs font-semibold text-indigo-300">
                <UserCheck className="h-3.5 w-3.5" />
                FOUNDER & TECHNICAL LEADERSHIP
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-extrabold text-white shadow-lg">
                  SK
                </div>
                <div>
                  <h2 className="text-2xl font-bold sm:text-3xl">
                    {FOUNDER_PROFILE.name}
                  </h2>
                  <p className="text-sm font-medium text-indigo-300">
                    {FOUNDER_PROFILE.role} · Pen Name: {FOUNDER_PROFILE.penName}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    {FOUNDER_PROFILE.location}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {FOUNDER_PROFILE.bio}
              </p>

              <ul className="space-y-2.5 pt-1 text-sm text-slate-300">
                {FOUNDER_PROFILE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Social & Verified Profiles Card */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Verified Profiles & Social Links
                </span>
                <Award className="h-4 w-4 text-amber-400" />
              </div>

              <div className="space-y-3">
                {FOUNDER_PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm transition-all hover:border-indigo-500/60 hover:bg-slate-900"
                  >
                    <div>
                      <p className="font-semibold text-white">{social.label}</p>
                      <p className="font-mono text-xs text-slate-400">
                        {social.handle}
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-indigo-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL PROFICIENCY & STACK MATRIX */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600">
              <Layers className="h-4 w-4" />
              Technical Proficiency
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Production-Tested Technology Stack
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Every tool in our stack is chosen for speed, security, and
              long-term maintainability—never for short-lived trends.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROFICIENCY_STACK.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7"
              >
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-lg font-bold text-slate-900">
                    {group.category}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-white border border-slate-200 text-slate-800 font-medium px-3 py-1"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Work directly with our engineering team on your next build.
            </h2>
            <p className="text-sm text-slate-600">
              Inspect our live portfolio, test SKCAD in your browser, or reach
              out to discuss a custom web or portal project.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-slate-900 hover:bg-indigo-600 text-white font-semibold"
              )}
            >
              Start a Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "bg-white border-slate-300"
              )}
            >
              Explore Our Work
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
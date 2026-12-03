import React from "react";
import { HeroStudioPreview } from "@/components/home/hero-studio-preview";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  BookOpen,
  ShieldCheck,
  Layers,
  Terminal,
  ExternalLink,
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
import {
  SERVICES,
  FEATURED_PROJECTS,
  PRODUCTS_DATA,
  SITE_CONFIG,
} from "@/lib/site-data";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture",
    desc: "We audit your workflows, define technical scope, and design relational database and system architecture before writing code.",
  },
  {
    step: "02",
    title: "UI/UX & Prototyping",
    desc: "Clean wireframes and responsive interface systems tailored to your users for clarity and conversion.",
  },
  {
    step: "03",
    title: "Agile Full-Stack Build",
    desc: "Modular engineering in Next.js, React, TypeScript, or PHP/PDO with staging previews and security checks.",
  },
  {
    step: "04",
    title: "Launch, SEO & Support",
    desc: "Zero-downtime deployment, structured metadata, payment and analytics verification, and ongoing support.",
  },
];

export default function HomePage() {
  const homepageProjects = FEATURED_PROJECTS.slice(0, 4);
  const featuredBooks = PRODUCTS_DATA.books.slice(0, 2);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white bg-grid-pattern pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                SOFTWARE ENGINEERING · WEB PLATFORMS · DIGITAL PRODUCTS
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                We build custom software, high-converting websites &amp;{" "}
                <span className="text-indigo-600">real digital products.</span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {SITE_CONFIG.name} partners with enterprises, educational
                institutions, and growing businesses to engineer scalable web
                applications while building in-house software like{" "}
                <strong className="font-semibold text-slate-900">
                  {PRODUCTS_DATA.skcad.name}
                </strong>{" "}
                and publishing technical engineering books.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-slate-900 hover:bg-indigo-600 text-white px-6 h-12 text-sm font-semibold"
                  )}
                >
                  Start a Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/work"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-slate-300 text-slate-800 hover:bg-slate-100 px-6 h-12 text-sm font-semibold"
                  )}
                >
                  Explore Our Work
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  5,600+ Enterprise Portal Users Served
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ₹1.85 Cr+ Gateway Transactions Reconciled
                </span>
              </div>
            </div>

            {/* Right Visual: Authentic System & Product Architecture Card */}
            <div className="lg:col-span-6">
  <HeroStudioPreview />
</div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY STRIP */}
      <section className="border-b border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Audited Payment Flows
                </p>
                <p className="text-xs text-slate-500">
                  AES-128 &amp; zero-trust payment verification
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Code2 className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Modern Full-Stack
                </p>
                <p className="text-xs text-slate-500">
                  Next.js, React, TypeScript &amp; PHP/SQL
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Product Builders
                </p>
                <p className="text-xs text-slate-500">
                  Creators of SKCAD 2D web CAD engine
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Published Authority
                </p>
                <p className="text-xs text-slate-500">
                  Authored technical books &amp; guides
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES (4-CARD GRID) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                What We Do
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Focused Engineering &amp; Web Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Compare all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <Card
                key={service.slug}
                className="flex flex-col justify-between border-slate-200 bg-slate-50/50 transition-all hover:border-indigo-300 hover:bg-white hover:shadow-md"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-indigo-50 text-indigo-700 font-medium"
                    >
                      Typical Timeline: {service.timeline}
                    </Badge>
                  </div>
                  <CardTitle className="mt-3 text-xl text-slate-900">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-slate-600">
                    {service.shortDesc}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Ideal for: {service.idealFor}
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-indigo-600 shrink-0"
                  >
                    Details
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK & CASE STUDIES */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Proven Execution
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Selected Client &amp; Enterprise Work
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Real production deployments, high-volume institutional systems,
                and verified client platforms clearly separated from archived
                deployments and concept prototypes.
              </p>
            </div>
            <Link
              href="/work"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-slate-300 bg-white"
              )}
            >
              View Full Portfolio &amp; Prototypes
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {homepageProjects.map((project) => (
              <Card
                key={project.slug}
                className="flex flex-col justify-between border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      className={
                        project.tier === "enterprise"
                          ? "bg-indigo-600 text-white hover:bg-indigo-600"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-50"
                      }
                    >
                      {project.tierLabel}
                    </Badge>
                    <span className="text-xs font-medium text-slate-500">
                      {project.category}
                    </span>
                  </div>

                  <CardTitle className="mt-3 text-xl text-slate-900">
                    {project.title}
                  </CardTitle>
                  <p className="text-xs font-medium text-indigo-600">
                    {project.subtitle}
                  </p>
                  <CardDescription className="pt-2 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {project.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Read Case Study
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                    >
                      Visit Live Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCTS & TECHNICAL PUBLISHING ECOSYSTEM (DARK CONTRAST SECTION) */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              Beyond Client Services
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Our In-House Software &amp; Publishing Lab
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              We don&apos;t just build software for clients—we engineer and ship
              our own specialized web applications and author technical books
              for learners and developers.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Flagship Product: SKCAD */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge className="bg-indigo-500/20 text-indigo-300 border-0">
                    {PRODUCTS_DATA.skcad.badge}
                  </Badge>
                  <Layers className="h-5 w-5 text-indigo-400" />
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  {PRODUCTS_DATA.skcad.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-indigo-300">
                  {PRODUCTS_DATA.skcad.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {PRODUCTS_DATA.skcad.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                  {PRODUCTS_DATA.skcad.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
                <Link
                  href={PRODUCTS_DATA.skcad.url}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "bg-indigo-600 hover:bg-indigo-500 text-white"
                  )}
                >
                  Explore SKCAD
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <span className="text-xs text-slate-400">
                  {PRODUCTS_DATA.skcad.techStack.join(" · ")}
                </span>
              </div>
            </div>

            {/* Technical Books Division */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <Badge className="bg-amber-500/15 text-amber-300 border-0">
                    Technical Publishing
                  </Badge>
                  <BookOpen className="h-5 w-5 text-amber-400" />
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  Books &amp; Developer Guides
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Practical Salesforce and career guides published by{" "}
                  {PRODUCTS_DATA.authorProfile.name}.
                </p>

                <div className="mt-6 space-y-4">
                  {featuredBooks.map((book) => (
                    <div
                      key={book.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                    >
                      <p className="text-sm font-bold text-white">
                        {book.title}
                      </p>
                      <p className="text-xs font-medium text-amber-400 mt-0.5">
                        {book.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {book.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800">
                <Link
                  href="/products#books"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300"
                >
                  View All Publications
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ENGINEERING PROCESS */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              How We Deliver
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A Transparent, Predictable Build Process
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <span className="font-mono text-sm font-bold text-indigo-600">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CONVERSION CTA */}
      <section className="bg-indigo-600 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to build a serious website or custom software platform?
              </h2>
              <p className="mt-2 text-sm text-indigo-100 sm:text-base">
                Tell us about your project requirements, timeline, and goals—and
                get a clear technical roadmap within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-slate-900 hover:bg-slate-100 font-semibold"
                )}
              >
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/work/university-enrollment-erp"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-indigo-300 bg-transparent text-white hover:bg-indigo-700 hover:text-white font-semibold"
                )}
              >
                <Terminal className="mr-2 h-4 w-4" />
                Read ERP Case Study
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
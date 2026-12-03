import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Quote,
  Sparkles,
  Star,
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
import { PRODUCTS_DATA, SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Products & Technical Publishing — SKCAD & Salesforce Books",
  description:
    "Explore in-house software products engineered by SK Digital Services including SKCAD (browser-based 2D civil CAD studio) and technical books by Saddam Kathat on Amazon.",
};

export default function ProductsPage() {
  const { skcad, books, authorProfile } = PRODUCTS_DATA;

  return (
    <div className="bg-slate-50">
      {/* 1. HERO HEADER */}
      <section className="border-b border-slate-200 bg-white pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              SOFTWARE LAB & TECHNICAL PUBLISHING
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              We build our own software products &{" "}
              <span className="text-indigo-600">author technical books.</span>
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Beyond client engineering, {SITE_CONFIG.name} operates an
              in-house product and publishing division—shipping{" "}
              <strong className="font-semibold text-slate-900">SKCAD</strong>{" "}
              for civil & technical drafting and publishing beginner-friendly
              Salesforce & software books on Amazon.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP SOFTWARE: SKCAD */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-7 sm:p-12 text-white shadow-2xl">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Info */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge className="bg-indigo-600 text-white hover:bg-indigo-600">
                    <Cpu className="mr-1.5 h-3.5 w-3.5" />
                    {skcad.badge}
                  </Badge>
                  <span className="font-mono text-xs text-emerald-400">
                    ● Live Web Application
                  </span>
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {skcad.name} — Browser-Based 2D CAD Studio
                </h2>

                <p className="text-base font-medium text-indigo-300">
                  {skcad.tagline}
                </p>

                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {skcad.description}
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-slate-300">
                  {skcad.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {skcad.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-4">
                  <a
                    href={skcad.liveAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
                    )}
                  >
                    Launch SKCAD Web App
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                  <Link
                    href="/products/skcad"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
                    )}
                  >
                    Product Overview & Specs
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Visual: Simulated CAD Viewport Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-inner">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      SKCAD · 2D Civil Viewport
                    </span>
                  </div>

                  {/* CAD Grid Mockup */}
                  <div
                    className="mt-4 relative h-56 rounded-xl border border-slate-800 bg-slate-950 overflow-hidden flex items-center justify-center"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(99, 102, 241, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.12) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  >
                    <svg
                      viewBox="0 0 260 150"
                      className="w-full h-full p-4 stroke-indigo-400"
                      fill="none"
                      strokeWidth="1.5"
                    >
                      <rect
                        x="30"
                        y="25"
                        width="130"
                        height="85"
                        className="stroke-sky-400"
                      />
                      <line
                        x1="95"
                        y1="25"
                        x2="95"
                        y2="110"
                        strokeDasharray="4 3"
                      />
                      <circle
                        cx="195"
                        cy="68"
                        r="32"
                        className="stroke-emerald-400"
                      />
                      <line
                        x1="163"
                        y1="68"
                        x2="227"
                        y2="68"
                        className="stroke-emerald-400/60"
                      />
                      <line
                        x1="195"
                        y1="36"
                        x2="195"
                        y2="100"
                        className="stroke-emerald-400/60"
                      />
                    </svg>

                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between rounded-md bg-slate-900/90 px-3 py-1.5 font-mono text-[10px] text-slate-400 border border-slate-800">
                      <span>SNAP: ON · ORTHO: ON</span>
                      <span className="text-indigo-400">X: 195.00 Y: 68.00</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                    <span>Zero-install browser engine</span>
                    <a
                      href={skcad.liveAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-indigo-400 hover:text-indigo-300"
                    >
                      Try Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL PUBLISHING & AMAZON BOOKS */}
      <section
        id="books"
        className="border-t border-slate-200 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-600">
                <BookOpen className="h-4 w-4" />
                Technical Publishing Division
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Published Books by {authorProfile.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {authorProfile.bio}
              </p>
            </div>

            <a
              href={authorProfile.amazonAuthorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-slate-300 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 text-slate-900 font-semibold shrink-0"
              )}
            >
              Visit Amazon Author Central
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </div>

          {/* Books Grid */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {books.map((book) => (
              <Card
                key={book.id}
                className="flex flex-col justify-between border-slate-200 bg-slate-50/50 shadow-sm"
              >
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge className="bg-amber-100 text-amber-900 border border-amber-200 hover:bg-amber-100">
                      {book.series}
                    </Badge>
                    <span className="text-xs font-medium text-slate-500">
                      {book.format} · By {book.author}
                    </span>
                  </div>

                  <CardTitle className="mt-3 text-2xl text-slate-900">
                    {book.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium text-indigo-600">
                    {book.subtitle}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {book.description}
                  </p>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Key Concepts Covered
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {book.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Amazon Reader Review Card */}
                  {book.rating && (
                    <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="flex items-center text-amber-500">
                            {[...Array(5)].map((_, idx) => (
                              <Star
                                key={idx}
                                className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                              />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-slate-900">
                            {book.rating.score} out of 5
                          </span>
                          <span className="text-xs text-slate-500">
                            ({book.rating.count} global ratings)
                          </span>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">
                          {book.rating.reviewerLocation}
                        </span>
                      </div>

                      <blockquote className="flex items-start gap-2 text-xs italic leading-relaxed text-slate-700 pt-1">
                        <Quote className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>&ldquo;{book.rating.highlightQuote}&rdquo;</span>
                      </blockquote>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="border-t border-slate-200/80 pt-5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "default" }),
                      "bg-slate-900 hover:bg-amber-600 text-white font-semibold"
                    )}
                  >
                    View on Amazon
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>

                  <a
                    href={authorProfile.amazonAuthorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-slate-600 hover:text-indigo-600"
                  >
                    More by {authorProfile.name} →
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CUSTOM PRODUCT DEVELOPMENT CTA */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
              <Layers className="h-4 w-4" />
              Build Your Own SaaS or Web Tool
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Want us to engineer your custom SaaS or browser application?
            </h2>
            <p className="text-sm text-slate-600">
              We apply the exact same React, Next.js, and Canvas architecture
              used in SKCAD to build custom software products for founders and
              businesses.
            </p>
          </div>
          <Link
            href="/contact?service=custom-web-saas-development"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-slate-900 hover:bg-indigo-600 text-white font-semibold"
            )}
          >
            Discuss Your Software Idea
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
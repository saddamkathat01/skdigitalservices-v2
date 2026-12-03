import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Terminal,
  User,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { INSIGHT_POSTS } from "@/lib/insights-data";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";

interface InsightDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHT_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = INSIGHT_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: `${post.title} | ${SITE_CONFIG.name}`,
    description: post.summary,
  };
}

async function InsightDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INSIGHT_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedService = SERVICES.find(
    (s) => s.slug === post.relatedServiceSlug
  );
  const morePosts = INSIGHT_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    2
  );

  return (
    <article className="bg-slate-50">
      {/* 1. ARTICLE HEADER */}
      <header className="border-b border-slate-200 bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Insights
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge className="bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-50">
              {post.category}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
            <span className="text-xs text-slate-400">· {post.publishedDate}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.18]">
            {post.title}
          </h1>

          <p className="mt-3 text-base font-medium text-indigo-600 sm:text-lg">
            {post.subtitle}
          </p>

          <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
              SK
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-indigo-600" />
                {post.author.name}
              </p>
              <p className="text-xs text-slate-500">{post.author.role}</p>
            </div>
          </div>
        </div>
      </header>

      {/* 2. ARTICLE BODY */}
      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Summary Box */}
          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Executive Summary & Key Takeaways
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-800">
              {post.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  {section.heading}
                </h2>

                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-slate-700"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-1 text-sm text-slate-700">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.codeSnippet && (
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-200 shadow-md">
                    <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                        <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                        {section.codeSnippet.caption}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-indigo-400">
                        {section.codeSnippet.language}
                      </span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Related Service CTA */}
          {relatedService && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Need Implementation Help?
                </p>
                <h3 className="text-lg font-bold text-slate-900">
                  {relatedService.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 max-w-lg">
                  {relatedService.shortDesc}
                </p>
              </div>
              <Link
                href={`/services/${relatedService.slug}`}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "bg-slate-900 hover:bg-indigo-600 text-white shrink-0"
                )}
              >
                Explore Service
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* 3. MORE ARTICLES */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Continue Reading
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {morePosts.map((other) => (
              <Link
                key={other.slug}
                href={`/insights/${other.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:border-indigo-300 hover:bg-white"
              >
                <span className="text-[11px] font-semibold text-indigo-600">
                  {other.category}
                </span>
                <p className="mt-1 text-sm font-bold text-slate-900 line-clamp-2">
                  {other.title}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                  Read Note <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

export default function InsightDetailPage({ params }: InsightDetailProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-slate-500">
          Loading article...
        </div>
      }
    >
      <InsightDetailContent params={params} />
    </Suspense>
  );
}
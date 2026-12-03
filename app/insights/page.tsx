import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  FileCode2,
  Sparkles,
  User,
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
import { INSIGHT_POSTS } from "@/lib/insights-data";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Technical Insights & Engineering Notes",
  description:
    "Deep technical articles on zero-trust payment gateway architecture, React & HTML5 Canvas CAD engineering, Salesforce CRM mental models, and Next.js technical SEO.",
};

export default function InsightsPage() {
  const [featuredPost, ...otherPosts] = INSIGHT_POSTS;

  return (
    <div className="bg-slate-50">
      {/* 1. HERO HEADER */}
      <section className="border-b border-slate-200 bg-white pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
              <FileCode2 className="h-3.5 w-3.5" />
              ENGINEERING NOTES & FIELD GUIDES
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
              Practical engineering insights from{" "}
              <span className="text-indigo-600">real production builds.</span>
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              No generic fluff or AI-spun filler. Read architectural breakdowns
              from {SITE_CONFIG.name} covering payment security, browser CAD
              engines, Salesforce CRM concepts, and Next.js SEO migrations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ARTICLE */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featuredPost && (
            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-7 sm:p-10 text-white shadow-xl">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="bg-indigo-600 text-white hover:bg-indigo-600">
                  Featured Engineering Note
                </Badge>
                <span className="text-xs font-semibold text-indigo-300">
                  {featuredPost.category}
                </span>
                <span className="text-xs text-slate-400">
                  · {featuredPost.publishedDate} · {featuredPost.readTime}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8 space-y-4">
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm font-medium text-indigo-300">
                    {featuredPost.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {featuredPost.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-slate-900/90 p-5 space-y-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    Key Takeaways
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {featuredPost.keyTakeaways.map((point) => (
                      <li key={point} className="leading-relaxed">
                        • {point}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      href={`/insights/${featuredPost.slug}`}
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
                      )}
                    >
                      Read Full Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. ALL ARTICLES GRID */}
          <div className="mt-12">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              More Engineering & Technical Articles
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherPosts.map((post) => (
                <Card
                  key={post.slug}
                  className="flex flex-col justify-between border-slate-200 bg-white shadow-sm transition-all hover:border-indigo-300 hover:shadow-md"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="bg-indigo-50 text-indigo-700 font-medium"
                      >
                        {post.category}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <CardTitle className="mt-3 text-lg leading-snug text-slate-900">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="pt-2 text-xs leading-relaxed text-slate-600">
                      {post.summary}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      <span>{post.author.name}</span>
                      <span>·</span>
                      <span>{post.publishedDate}</span>
                    </div>
                  </CardContent>

                  <CardFooter className="border-t border-slate-100 pt-4">
                    <Link
                      href={`/insights/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                    >
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PUBLISHED BOOKS CROSS-LINK */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
              <BookOpen className="h-4 w-4" />
              Long-Form Technical Books
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Want structured step-by-step guides on Salesforce & Cloud CRM?
            </h2>
            <p className="text-sm text-slate-600">
              Explore our published Kindle books including{" "}
              <strong>Salesforce for Beginners (2026)</strong> in the
              Products & Publishing hub.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/products#books"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-slate-900 hover:bg-indigo-600 text-white font-semibold"
              )}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Explore Published Books
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
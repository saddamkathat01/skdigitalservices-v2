import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE_CONFIG.name}`,
  description:
    "Terms and conditions governing the use of skdigitalservices.online, software tools, and digital service engagements.",
};

export default function TermsPage() {
  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
            <FileText className="h-3.5 w-3.5" />
            TERMS & ENGAGEMENT GUIDELINES
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Terms of Service
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600">
            These Terms of Service govern your access to{" "}
            {SITE_CONFIG.name} (skdigitalservices.online) and outline general
            terms for project consultations, software products, and technical
            publications.
          </p>

          <p className="mt-4 inline-block rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-600">
            Last updated: November 5, 2026
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-slate-700">
            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using{" "}
                <a
                  href={SITE_CONFIG.url}
                  className="font-medium text-indigo-600 hover:underline"
                >
                  https://skdigitalservices.online/
                </a>
                , you agree to comply with these Terms of Service and all
                applicable laws and regulations.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                2. Project Inquiries & Service Proposals
              </h2>
              <p>
                Submitting an inquiry through our website does not create a
                binding service contract. All custom software, web development,
                and automation projects are governed by a separate written
                scope of work, milestone schedule, and mutual agreement.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                3. Intellectual Property & Portfolio Transparency
              </h2>
              <p>
                All original brand assets, articles, UI concepts, and in-house
                software products (including SKCAD) remain the intellectual
                property of {SITE_CONFIG.name} unless explicitly transferred via
                written client agreement. Client deliverables transfer upon
                full completion of agreed project milestones.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                4. Software Products & External Publications
              </h2>
              <p>
                Browser tools such as SKCAD are provided on an &ldquo;as-is&rdquo;
                beta basis for drafting and productivity workflows. Technical
                books linked on our site are sold and fulfilled through Amazon
                under Amazon&apos;s terms of sale.
              </p>
            </section>

            <section className="space-y-2.5 border-t border-slate-100 pt-6">
              <h2 className="text-lg font-bold text-slate-900">
                5. Questions & Contact
              </h2>
              <p>
                For questions regarding these terms, please reach out via our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  Contact Page
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
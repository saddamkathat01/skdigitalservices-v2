import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} — ${SITE_CONFIG.name}`,
    description: service.shortDesc,
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-slate-50">
      {/* 1. HEADER & BREADCRUMB */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Services
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge className="bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-50">
              <Clock className="mr-1.5 h-3 w-3" />
              Timeline: {service.timeline}
            </Badge>
            <span className="text-xs font-medium text-slate-500">
              Ideal for: {service.idealFor}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
            {service.title}
          </h1>

          <p className="mt-3 text-lg font-medium text-indigo-600">
            {service.tagline}
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {service.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={`/contact?service=${service.slug}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-slate-900 hover:bg-indigo-600 text-white font-semibold"
              )}
            >
              Request a Proposal for This Service
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href={service.proofReference.link}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-slate-300 text-slate-800"
              )}
            >
              View Proven Case Study
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. DELIVERABLES & TECH STACK */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Deliverables */}
          <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              What Is Included in Delivery
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Every engagement follows documented engineering standards:
            </p>

            <ul className="mt-6 space-y-4 text-sm text-slate-700">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack & Proof Sidebar */}
          <div className="md:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-indigo-600" />
                Technologies We Use
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
                <ShieldCheck className="h-4 w-4" />
                Verified Execution
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900">
                {service.proofReference.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {service.proofReference.metric}
              </p>
              <Link
                href={service.proofReference.link}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-800"
              >
                Inspect Architecture & Results
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE-SPECIFIC FAQS */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Straight answers before you commit to a project.
          </p>

          <Accordion className="mt-6 w-full">
            {service.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`}>
                <AccordionTrigger className="text-left text-sm font-semibold text-slate-900">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 4. OTHER SERVICES NAVIGATION */}
      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Explore Related Capabilities
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-sm"
              >
                <p className="text-sm font-bold text-slate-900">{other.title}</p>
                <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                  {other.shortDesc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                  Learn more <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-20 text-sm text-slate-500">
          Loading service details...
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
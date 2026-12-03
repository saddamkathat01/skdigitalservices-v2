import React, { Suspense } from "react";
import type { Metadata } from "next";
import { track } from "@vercel/analytics";
import {
  Check,
  MapPin,
  ShieldCheck,
  MessageCircle,
  ArrowUpRight,
  Calendar,
  Globe,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ContactForm } from "@/components/contact/contact-form";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: `Contact Us — Start a Project | ${SITE_CONFIG.name}`,
  description:
    "Share your website, custom web application, or workflow automation requirements with SK Digital Services in Ajmer, Rajasthan. Online consultations across India.",
};

const NEXT_STEPS = [
  {
    step: "01",
    title: "Share your requirements",
    desc: "Tell us about your idea, business, or the issue you want to solve.",
  },
  {
    step: "02",
    title: "Discuss the approach",
    desc: "Review possible solutions, key features and the scope of work.",
  },
  {
    step: "03",
    title: "Plan the next step",
    desc: "If it's a good fit, discuss an estimate and a realistic timeline before proceeding.",
  },
];

const CONTACT_FAQS = [
  {
    question: "Do I need complete requirements before contacting you?",
    answer:
      "No. You can start with an idea, a rough brief, or a workflow problem. We'll help structure the scope, milestones, and technical approach together.",
  },
  {
    question: "Do you work with clients outside India, such as in the US and Europe?",
    answer:
      "Yes. We work with startups, local businesses, and agencies across the US, Europe, and India through async progress updates, Google Meet discovery calls, and overlapping hours across EST/PST, CET/GMT, and IST.",
  },
  {
    question: "How do international billing and payments work?",
    answer:
      "We can scope projects in USD ($), EUR (€), or INR (₹) based on your preference, with milestone-based invoicing via Wise, Payoneer, Stripe, bank transfer, or Indian payment/GST channels as applicable.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "Pricing depends on scope, UI/UX complexity, custom workflows, and integrations. Whether you need a focused landing page, an MVP, or a custom web platform, we share a transparent estimate after understanding your goals.",
  },
  {
    question: "Will I own the source code, and do you sign an NDA?",
    answer:
      "Yes. We are happy to sign an NDA before reviewing sensitive specs, and upon milestone/project completion you receive full ownership of your custom source code, assets, and deployment setup.",
  },
  {
    question: "Can you improve or maintain an existing website?",
    answer:
      "Yes. We help with redesigns, performance optimization, bug fixes, feature additions, and ongoing maintenance after reviewing your current codebase or live site.",
  },
  {
    question: "Can we meet online or in person?",
    answer:
      "Online consultations and Google Meet calls are available globally. In-person meetings can also be arranged in Ajmer by prior appointment at a mutually agreed location, subject to availability.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-slate-50">
      {/* 1. MAIN CONTACT SECTION */}
      <section className="py-14 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Aside */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600">
                  START WITH A CONVERSATION
                </span>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.15]">
                  Good projects start with{" "}
                  <span className="text-indigo-600">clear communication.</span>
                </h1>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  You don&apos;t need every requirement figured out. Share what
                  you know so far and we&apos;ll align on the right architecture,
                  timeline, and transparent scope for your business.
                </p>
              </div>

              {/* Direct 15-Min Discovery Call Card (Cal.com) */}
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Book a 15-Min Discovery Call
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Prefer a live chat first? Pick a Google Meet slot with
                        overlap hours for US (EST/PST), Europe (CET/GMT), and
                        India (IST).
                      </p>
                    </div>
                  </div>
                </div>
                <a
                  href={SITE_CONFIG.calUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
                >
                  Schedule on Cal.com
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Promises */}
              <div className="space-y-4 pt-1">
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Start where you are
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      An early idea, a legacy redesign, or custom automation—we
                      help define the roadmap from day one.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Clear scope &amp; 100% code ownership
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Fixed milestones, NDA readiness, and full GitHub
                      repository handover upon completion.
                    </p>
                  </div>
                </div>
              </div>

              {/* Global & Local Operations Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Serving Clients in US, Europe &amp; India
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Remote-first delivery with international invoicing in USD
                      ($), EUR (€), and INR (₹) via Wise, Payoneer, Stripe, or
                      bank transfer.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Headquartered in Ajmer, Rajasthan
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      In-person consultations in Ajmer available by prior
                      appointment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Link */}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 transition-all hover:border-emerald-300 hover:bg-emerald-50"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Prefer WhatsApp?
                    </p>
                    <p className="text-xs text-slate-600">
                      Start a quick direct message
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-emerald-700" />
              </a>

              {/* Security / Privacy Note */}
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 flex items-start gap-3 text-xs leading-relaxed text-amber-950">
                <ShieldCheck className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Share only the details needed to discuss your project. Please
                  don&apos;t include passwords, payment details or other
                  sensitive personal information.
                </span>
              </div>
            </aside>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT HAPPENS NEXT & FAQS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* 3-Step Next Process */}
          <div>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                A SIMPLE PROCESS
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                What happens{" "}
                <span className="text-indigo-600">next?</span>
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                No pressure to commit. First, we&apos;ll understand what you
                need.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {NEXT_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <span className="font-mono text-sm font-bold text-indigo-600">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Common Questions Accordion */}
          <div className="border-t border-slate-200 pt-16 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              COMMON QUESTIONS
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Before you reach out
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Not sure whether your project is ready? These quick answers may
              help.
            </p>

            <Accordion className="mt-6 w-full">
              {CONTACT_FAQS.map((faq, idx) => (
                <AccordionItem key={idx} value={`contact-faq-${idx}`}>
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
        </div>
      </section>
    </div>
  );
}
import React from "react";
import { Clock, Globe, ShieldCheck, CreditCard } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Clock,
    title: "EST / CET / IST Overlap",
    subtitle: "Async-first updates with live US & EU overlap hours",
  },
  {
    icon: CreditCard,
    title: "USD, EUR & INR Billing",
    subtitle: "Wise, Payoneer, Stripe, Wire & GST invoicing",
  },
  {
    icon: ShieldCheck,
    title: "100% IP & Code Ownership",
    subtitle: "Full GitHub repository handover & NDA ready",
  },
  {
    icon: Globe,
    title: "GDPR & Speed Focused",
    subtitle: "95+ Core Web Vitals & privacy-compliant builds",
  },
];

export function GlobalTrustStrip() {
  return (
    <section
      aria-label="Global engagement standards"
      className="border-y border-slate-200/80 bg-white py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
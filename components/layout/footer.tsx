import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowUpRight, Code2, Cpu, BookOpen } from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
           <Link href="/" className="flex items-center gap-2.5 group">
            <Image
                src="/images/footer.webp"
                alt="sk digital services logo"
                width={400}
                height={400}
                className="h-40 w-60 object-contain transition-transform group-hover:scale-102"
            />
        </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              A software development and digital products company building
              high-performance web platforms, enterprise portals, browser-based
              CAD software, and technical publications.
            </p>
            <div className="space-y-2 pt-2 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-indigo-400 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Client Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & IP Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Products & Publishing
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  href="/products/skcad"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Cpu className="h-3.5 w-3.5 text-indigo-400" />
                  SKCAD — Browser CAD Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/products#books"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                  Salesforce Simplified Series
                </Link>
              </li>
              <li>
                <Link
                  href="/work/university-enrollment-erp"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Code2 className="h-3.5 w-3.5 text-indigo-400" />
                  University ERP Case Study
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About & Process
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Technical Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Start a Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { track } from "@vercel/analytics";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/site-data";

export function HeroCtaButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3.5 pt-2">
      <a
        href={SITE_CONFIG.calUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          track("discovery_call_click", { location: "hero_primary" })
        }
        className={cn(
          buttonVariants({ size: "lg" }),
          "bg-slate-900 hover:bg-indigo-600 text-white px-6 h-12 text-sm font-semibold"
        )}
      >
        <Calendar className="mr-2 h-4 w-4" />
        Book 15-Min Discovery Call
      </a>

      <Link
        href="/contact"
        onClick={() =>
          track("start_project_click", { location: "hero_secondary" })
        }
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "border-slate-300 text-slate-800 hover:bg-slate-100 px-6 h-12 text-sm font-semibold"
        )}
      >
        Start a Project
        <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </div>
  );
}
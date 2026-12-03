"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight, Layers, Cpu, BookOpen } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/site-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/products", label: "Products" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <Image
            src="/images/Main_logo.webp"
            alt="sk digital services logo"
            width={400}
            height={400}
            className="h-9 w-auto sm:h-11 md:h-12 object-contain transition-transform group-hover:scale-105"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${isActive
                    ? "text-indigo-600 font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/products/skcad"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700 transition-colors"
          >
            <Cpu className="h-3.5 w-3.5 text-indigo-600" />
            SKCAD
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-slate-900 hover:bg-indigo-600 text-white transition-colors"
            )}
          >
            Start a Project
            <ArrowUpRight className="ml-1.5 h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Trigger (Base UI compatible) */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" })
              )}
            >
              <Menu className="h-5 w-5 text-slate-800" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[340px]">
              <SheetHeader className="text-left border-b border-slate-100 pb-4">
                <SheetTitle className="flex items-center gap-2 text-slate-900">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                    SK
                  </span>
                  {SITE_CONFIG.name}
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Home
                </Link>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="my-2 border-t border-slate-100 pt-4">
                  <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    In-House Ecosystem
                  </p>
                  <Link
                    href="/products/skcad"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50/70"
                  >
                    <Layers className="h-4 w-4" />
                    SKCAD Web Studio
                  </Link>
                  <Link
                    href="/products#books"
                    onClick={() => setOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <BookOpen className="h-4 w-4" />
                    Technical Books
                  </Link>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "mt-2 w-full bg-slate-900 hover:bg-indigo-600 text-white"
                  )}
                >
                  Start a Project
                  <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
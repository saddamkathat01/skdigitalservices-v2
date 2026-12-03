"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import emailjs from "@emailjs/browser";
import { track } from "@vercel/analytics";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EMAILJS_PUBLIC_KEY = "QW9Y2-eEQNFZKw2QZ";
const EMAILJS_SERVICE_ID = "service_lymndel";
const EMAILJS_TEMPLATE_ID = "template_contact";

const SERVICE_OPTIONS = [
  "Business Website Development",
  "WordPress Website Development",
  "Custom Web Application or Portal",
  "Website Maintenance and Support",
  "Technical SEO and Website Optimization",
  "Workflow Automation",
  "AI-enabled Digital Solution",
  "Other",
  "I'm not sure yet",
];

const SLUG_TO_SERVICE_MAP: Record<string, string> = {
  "custom-web-saas-development": "Custom Web Application or Portal",
  "business-portals-automation": "Workflow Automation",
  "website-redesign-ui-ux": "Business Website Development",
  "technical-seo-digital-growth": "Technical SEO and Website Optimization",
};

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  website_url?: string;
  message?: string;
  consent?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);

  const queryService = searchParams.get("service");
  const initialService =
    queryService && SLUG_TO_SERVICE_MAP[queryService]
      ? SLUG_TO_SERVICE_MAP[queryService]
      : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(initialService);
  const [projectStage, setProjectStage] = useState("");
  const [budget, setBudget] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [message, setMessage] = useState("");
  const [preferredContact, setPreferredContact] = useState("Email");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "info" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }

    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (
      !/^[+0-9() .-]{7,25}$/.test(phone.trim()) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone =
        "Please enter a valid phone number, including the country code if applicable.";
    }

    if (websiteUrl.trim()) {
      try {
        const parsedUrl = new URL(websiteUrl.trim());
        if (
          !["http:", "https:"].includes(parsedUrl.protocol) ||
          !parsedUrl.hostname.includes(".")
        ) {
          throw new Error("Invalid URL");
        }
      } catch {
        nextErrors.website_url =
          "Please enter a valid website URL starting with https:// or http://.";
      }
    }

    if (!service) {
      nextErrors.service =
        "Please choose a service or select “I'm not sure yet”.";
    }

    if (message.trim().length < 20) {
      nextErrors.message =
        "Please add at least 20 characters about your project.";
    }

    if (!consent) {
      nextErrors.consent =
        "Please confirm that we may use these details to respond.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

 const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: "idle", text: "" });

    if (!validate()) {
      setStatus({
        type: "error",
        text: "Please review the highlighted fields and try again.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "info", text: "Sending your inquiry…" });

    const templateParams = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim() || "Not provided",
      website_url: websiteUrl.trim() || "Not provided",
      service,
      project_stage: projectStage || "Not provided",
      budget: budget || "Not decided yet",
      message: message.trim(),
      preferred_contact: preferredContact || "Email",
      time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      track("contact_form_submit", {
        service: service || "not_specified",
        project_stage: projectStage || "not_specified",
        budget: budget || "not_decided",
        preferred_contact: preferredContact || "Email",
      });

      setStatus({
        type: "success",
        text: "Thanks! Your inquiry has been sent successfully. We'll get back to you soon.",
      });

      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setService("");
      setProjectStage("");
      setBudget("");
      setWebsiteUrl("");
      setMessage("");
      setPreferredContact("Email");
      setConsent(false);
      setErrors({});
    } catch (error) {
      console.error("EmailJS submission failed:", error);
      setStatus({
        type: "error",
        text: "We couldn't send your inquiry right now. Please try again or contact us directly on WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Tell us about your project
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          <span className="text-rose-600 font-bold">*</span> Required fields.
          Everything else is optional.
        </p>
      </div>

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-slate-800"
          >
            Full name <span className="text-rose-600">*</span>
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="text-xs font-medium text-rose-600">{errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-slate-800"
          >
            Email address <span className="text-rose-600">*</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="text-xs font-medium text-rose-600">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Row 2: Phone & Company */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-slate-800"
          >
            Mobile number <span className="text-rose-600">*</span>
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            maxLength={25}
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          <p className="text-[11px] text-slate-500">
            Include your country code for international numbers.
          </p>
          {errors.phone && (
            <p className="text-xs font-medium text-rose-600">{errors.phone}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="company"
            className="flex items-center justify-between text-sm font-semibold text-slate-800"
          >
            <span>Business or organization</span>
            <span className="text-xs font-normal text-slate-400">Optional</span>
          </label>
          <Input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
            placeholder="Your business name, if applicable"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
      </div>

      {/* Service Select */}
      <div className="space-y-1.5">
        <label
          htmlFor="service"
          className="block text-sm font-semibold text-slate-800"
        >
          What do you need help with? <span className="text-rose-600">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          aria-invalid={Boolean(errors.service)}
          className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        >
          <option value="">Choose an option</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="text-xs font-medium text-rose-600">{errors.service}</p>
        )}
      </div>

      {/* Row 3: Stage & Budget */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="stage"
            className="flex items-center justify-between text-sm font-semibold text-slate-800"
          >
            <span>Where are you in the process?</span>
            <span className="text-xs font-normal text-slate-400">Optional</span>
          </label>
          <select
            id="stage"
            name="project_stage"
            value={projectStage}
            onChange={(e) => setProjectStage(e.target.value)}
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">Choose project stage (optional)</option>
            <option value="I have a new idea">I have a new idea</option>
            <option value="I need a new website or application">
              I need a new website or application
            </option>
            <option value="I want to improve an existing website">
              I want to improve an existing website
            </option>
            <option value="I need ongoing maintenance or support">
              I need ongoing maintenance or support
            </option>
            <option value="I'm exploring options">
              I&apos;m exploring options
            </option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="budget"
            className="flex items-center justify-between text-sm font-semibold text-slate-800"
          >
            <span>Estimated budget</span>
            <span className="text-xs font-normal text-slate-400">Optional</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">Not decided yet</option>
            <option value="under_500_usd">Under $500 (₹40,000) — Landing Page / Audit</option>
<option value="500_to_1500_usd">$500 – $1,500 (₹40k – ₹1.25L) — Business Site / MVP</option>
<option value="1500_to_5000_usd">$1,500 – $5,000 (₹1.25L – ₹4L) — Custom Web App / Portal</option>
<option value="above_5000_usd">$5,000+ (₹4L+) — Full Platform / Ongoing Retainer</option>

            <option value="I'd like guidance">I&apos;d like guidance</option>
          </select>
        </div>
      </div>

      {/* Row 4: Existing Website & Contact Preference */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="website_url"
            className="flex items-center justify-between text-sm font-semibold text-slate-800"
          >
            <span>Existing website URL</span>
            <span className="text-xs font-normal text-slate-400">Optional</span>
          </label>
          <Input
            id="website_url"
            name="website_url"
            type="url"
            autoComplete="url"
            maxLength={2048}
            placeholder="https://yourwebsite.com"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            aria-invalid={Boolean(errors.website_url)}
          />
          <p className="text-[11px] text-slate-500">
            If you already have a website, share its link.
          </p>
          {errors.website_url && (
            <p className="text-xs font-medium text-rose-600">
              {errors.website_url}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-preference"
            className="flex items-center justify-between text-sm font-semibold text-slate-800"
          >
            <span>Preferred contact method</span>
            <span className="text-xs font-normal text-slate-400">Optional</span>
          </label>
          <select
            id="contact-preference"
            name="preferred_contact"
            value={preferredContact}
            onChange={(e) => setPreferredContact(e.target.value)}
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="Email">Email</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Online meeting">Online meeting</option>
          </select>
        </div>
      </div>

      {/* Project Message */}
      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-slate-800"
        >
          Tell us about your project <span className="text-rose-600">*</span>
        </label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          minLength={20}
          maxLength={5000}
          required
          placeholder="What would you like to build or improve? You can mention goals, features, or any important timeline."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        <p className="text-[11px] text-slate-500">
          A few sentences are enough to get started (at least 20 characters).
        </p>
        {errors.message && (
          <p className="text-xs font-medium text-rose-600">{errors.message}</p>
        )}
      </div>

      {/* Consent Checkbox */}
      <div className="space-y-1">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            id="consent"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>
            I agree that SK Digital Services may use these details to respond to
            my inquiry. Please review our{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-indigo-600 underline hover:text-indigo-700"
            >
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p className="text-xs font-medium text-rose-600">{errors.consent}</p>
        )}
      </div>

      {/* Status Alert */}
      {status.type !== "idle" && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl border p-4 text-xs font-medium ${
            status.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : status.type === "error"
              ? "border-rose-200 bg-rose-50 text-rose-900"
              : "border-indigo-200 bg-indigo-50 text-indigo-900"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : status.type === "error" ? (
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          ) : (
            <Loader2 className="h-4 w-4 animate-spin text-indigo-600 shrink-0 mt-0.5" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        size="lg"
        className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-semibold h-12"
      >
        {isSubmitting ? (
          <>
            Sending inquiry
            <Loader2 className="ml-2 h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Send project inquiry
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
        <Lock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
        <span>
          Your details are used to respond to your inquiry. Don&apos;t include
          passwords or payment information.
        </span>
      </p>
    </form>
  );
}
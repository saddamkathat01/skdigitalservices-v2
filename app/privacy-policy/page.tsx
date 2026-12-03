import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_CONFIG.name}`,
  description:
    "Learn how SK Digital Services collects, uses, processes, and protects your personal information when you visit skdigitalservices.online or submit an inquiry.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50">
      {/* Header */}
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
            <ShieldCheck className="h-3.5 w-3.5" />
            PRIVACY & TRANSPARENCY
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600">
            At {SITE_CONFIG.name}, we respect your privacy and are committed to
            protecting the personal information you share with us. This policy
            explains what information we collect, how we use it, and the
            choices available to you when visiting our website.
          </p>

          <p className="mt-4 inline-block rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-600">
            Last updated: November 5, 2026
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-slate-700">
            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                1. About This Privacy Policy
              </h2>
              <p>
                This Privacy Policy applies to visitors and individuals who
                interact with the {SITE_CONFIG.name} website (
                <a
                  href={SITE_CONFIG.url}
                  className="font-medium text-indigo-600 hover:underline"
                >
                  https://skdigitalservices.online/
                </a>
                ). It describes our practices regarding the collection, use,
                disclosure, and protection of information obtained through our
                website and business communications.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                2. Information We Collect
              </h2>
              <p>
                We may collect information that you voluntarily provide when
                contacting us, requesting a quotation, or discussing a project.
                Depending on your interaction, this information may include:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>Your name and email address.</li>
                <li>Phone number or WhatsApp contact details, if provided.</li>
                <li>Business or organization name.</li>
                <li>Service requirements and project descriptions.</li>
                <li>Other information you choose to include in your message.</li>
              </ul>
              <p>
                Our hosting and security infrastructure may also process
                technical information such as IP addresses, browser details,
                device information, and server request data for security,
                reliability, and troubleshooting purposes.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                3. How We Use Your Information
              </h2>
              <p>
                Information collected through our website may be used for
                legitimate business purposes, including:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>Responding to inquiries and service requests.</li>
                <li>Preparing project estimates and quotations.</li>
                <li>
                  Understanding your business and technical requirements.
                </li>
                <li>Communicating about ongoing or potential projects.</li>
                <li>Providing customer support and project updates.</li>
                <li>Maintaining business records and improving our services.</li>
                <li>
                  Protecting our website against spam, fraud, and unauthorized
                  activity.
                </li>
              </ul>
              <p className="font-medium text-slate-900">
                We do not intend to sell or rent your personal contact
                information to third parties for their independent marketing
                purposes.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                4. Contact Forms and Third-Party Processing
              </h2>
              <p>
                Our website may use EmailJS or another configured
                email-processing service to transmit inquiries submitted through
                our contact form. Information entered into the form may be
                processed by that service and delivered to our business email
                address.
              </p>
              <p>
                The information you submit should only include details relevant
                to your inquiry. Please do not submit passwords, payment card
                information, government identification numbers, or other highly
                sensitive personal information through our contact form.
              </p>
              <p>
                Third-party providers process information according to their own
                privacy policies and applicable terms. We encourage visitors to
                review those policies.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                5. Website Hosting and Infrastructure
              </h2>
              <p>
                Our website is hosted using modern cloud hosting infrastructure
                (such as Cloudflare Pages or Vercel). These providers may
                process technical information associated with website requests
                to deliver content, maintain availability, improve performance,
                and protect against malicious traffic.
              </p>
              <p>
                Such processing is subject to the relevant provider&apos;s
                privacy and data protection practices.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                6. Cookies, Analytics and Similar Technologies
              </h2>
              <p>
                Our website and infrastructure may use cookies, browser storage,
                or similar technologies where required for functionality,
                security, performance measurement, or website analytics.
              </p>
              <p>
                Where privacy-friendly web analytics services are enabled,
                technical usage information may be processed to help us
                understand website traffic and improve the visitor experience.
                You can manage or restrict cookies through your browser
                settings. Disabling certain technologies may affect some website
                features.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                7. Sharing of Information
              </h2>
              <p>
                We do not sell personal information. We may share limited
                information with service providers when reasonably necessary to
                operate our website, process inquiries, provide requested
                services, maintain security, or meet legal obligations.
              </p>
              <p>
                Information may also be disclosed when required by applicable
                law, a valid legal request, or to protect our rights and the
                security of our users and services.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                8. Data Security and Retention
              </h2>
              <p>
                We take reasonable measures to protect information against
                unauthorized access, disclosure, alteration, or destruction.
                However, no internet transmission or electronic storage system
                can be guaranteed to be completely secure.
              </p>
              <p>
                We retain inquiry and communication information only for as long
                as reasonably necessary for responding to requests, managing
                business relationships, maintaining records, and fulfilling
                applicable legal obligations.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                9. Your Privacy Choices and Rights
              </h2>
              <p>Subject to applicable laws, you may contact us to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>
                  Request information about personal data you have shared.
                </li>
                <li>Request correction of inaccurate information.</li>
                <li>
                  Request deletion of information where legally applicable.
                </li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Ask questions about how your information is handled.</li>
              </ul>
              <p>
                We may need to verify your identity before responding to certain
                requests. Some information may need to be retained where
                required by law or for legitimate business purposes.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                10. External Websites and Third-Party Links
              </h2>
              <p>
                Our website may contain links to external websites, social media
                platforms, or third-party services. We do not control the
                privacy practices or content of those websites. Visiting an
                external website is subject to that website&apos;s own terms and
                privacy policy.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                11. Children&apos;s Privacy
              </h2>
              <p>
                Our services are intended for businesses, organizations, and
                individuals seeking professional digital services. Our website
                is not specifically directed at children, and we do not
                knowingly seek to collect children&apos;s personal information.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-slate-900">
                12. Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy when our services, website
                functionality, technology providers, or legal obligations
                change. Updated versions will be published on this page with a
                revised &ldquo;Last updated&rdquo; date.
              </p>
            </section>

            <section className="space-y-2.5 border-t border-slate-100 pt-6">
              <h2 className="text-lg font-bold text-slate-900">
                13. Contact Us
              </h2>
              <p>
                If you have questions, concerns, or requests regarding this
                Privacy Policy or the handling of your personal information,
                please contact {SITE_CONFIG.name} through our website.
              </p>
              <div className="pt-2 space-y-1 text-sm">
                <p>
                  <strong className="text-slate-900">Website:</strong>{" "}
                  <a
                    href={SITE_CONFIG.url}
                    className="text-indigo-600 hover:underline"
                  >
                    skdigitalservices.online
                  </a>
                </p>
                <p>
                  <strong className="text-slate-900">Contact:</strong>{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-indigo-600 hover:underline"
                  >
                    Contact {SITE_CONFIG.name}
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
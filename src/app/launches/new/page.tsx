"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLaunches } from "@/lib/store";
import type { NewLaunchFormData } from "@/lib/types";

const BRAND_VIBES = [
  "Professional & Trustworthy",
  "Modern & Minimalist",
  "Bold & Energetic",
  "Warm & Approachable",
  "Premium & Luxury",
  "Friendly & Casual",
  "Technical & Expert",
  "Clean & Clinical",
];

const INDUSTRIES = [
  "HVAC / Home Services",
  "Plumbing",
  "Electrical",
  "Roofing",
  "Landscaping / Lawn Care",
  "Cleaning Services",
  "Painting",
  "Flooring / Remodeling",
  "Healthcare / Medical",
  "Physical Therapy / Wellness",
  "Dental",
  "Legal Services",
  "Real Estate",
  "Auto Repair",
  "Pet Services",
  "Fitness / Personal Training",
  "Other",
];

const defaultForm: NewLaunchFormData = {
  businessName: "",
  industry: "",
  location: "",
  websiteGoal: "",
  primaryCTA: "",
  servicesOffered: "",
  brandVibe: "",
  contactInfo: "",
  notes: "",
};

interface FieldProps {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, hint, required, children }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-200 mb-1.5">
        {label}
        {required && <span className="text-cyan-400 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
      {children}
    </div>
  );
}

const inputClass =
  "w-full px-3.5 py-2.5 bg-gray-900 border border-gray-700 rounded-lg text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-colors";

export default function NewLaunchPage() {
  const router = useRouter();
  const { createLaunch } = useLaunches();
  const [form, setForm] = useState<NewLaunchFormData>(defaultForm);
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);

  function update(field: keyof NewLaunchFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Small delay for "launch" feel
    setTimeout(() => {
      const launch = createLaunch(form);
      router.push(`/launches/${launch.id}`);
    }, 800);
  }

  const step1Valid = form.businessName && form.industry && form.location;
  const step2Valid = form.websiteGoal && form.primaryCTA && form.servicesOffered;
  const formValid = step1Valid && step2Valid;

  return (
    <div className="min-h-screen grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_50%_-5%,rgba(6,182,212,0.08),transparent)] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-cyan-400 transition-colors">
            Dashboard
          </Link>
          <span>›</span>
          <span className="text-gray-300">New Launch</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🚀</span>
            <h1 className="text-2xl font-bold text-white">Begin New Launch</h1>
          </div>
          <p className="text-gray-400 text-sm">
            Fill out the intake form below to start a new website project.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step >= 1
                  ? "bg-cyan-500 text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                  : "bg-gray-800 text-gray-500"
              }`}
            >
              1
            </div>
            <span
              className={`text-sm font-medium ${
                step === 1 ? "text-white" : "text-gray-500"
              }`}
            >
              Business Intel
            </span>
          </div>
          <div
            className={`flex-1 h-px transition-colors ${
              step >= 2 ? "bg-cyan-500/40" : "bg-gray-800"
            }`}
          />
          <div className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step >= 2
                  ? "bg-cyan-500 text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                  : "bg-gray-800 text-gray-500"
              }`}
            >
              2
            </div>
            <span
              className={`text-sm font-medium ${
                step === 2 ? "text-white" : "text-gray-500"
              }`}
            >
              Project Details
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="card-surface px-6 py-6 space-y-5 mb-5">
            {step === 1 && (
              <>
                <div className="flex items-center gap-2 pb-3 border-b border-gray-800">
                  <span className="text-cyan-400 text-sm">📋</span>
                  <h2 className="text-sm font-semibold text-white">
                    Business Intelligence
                  </h2>
                </div>

                <Field label="Business Name" required>
                  <input
                    className={inputClass}
                    placeholder="e.g. Blue Ridge HVAC"
                    value={form.businessName}
                    onChange={(e) => update("businessName", e.target.value)}
                    required
                  />
                </Field>

                <Field label="Industry" required>
                  <select
                    className={inputClass}
                    value={form.industry}
                    onChange={(e) => update("industry", e.target.value)}
                    required
                  >
                    <option value="">Select industry…</option>
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Location" hint="City, State" required>
                  <input
                    className={inputClass}
                    placeholder="e.g. Asheville, NC"
                    value={form.location}
                    onChange={(e) => update("location", e.target.value)}
                    required
                  />
                </Field>

                <Field label="Contact Info" hint="Email and/or phone for the client">
                  <input
                    className={inputClass}
                    placeholder="e.g. info@business.com | (555) 000-0000"
                    value={form.contactInfo}
                    onChange={(e) => update("contactInfo", e.target.value)}
                  />
                </Field>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!step1Valid}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20"
                  >
                    Next: Project Details →
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex items-center gap-2 pb-3 border-b border-gray-800">
                  <span className="text-cyan-400 text-sm">🎯</span>
                  <h2 className="text-sm font-semibold text-white">
                    Project Details
                  </h2>
                </div>

                <Field
                  label="Website Goal"
                  hint="What should the website accomplish for this business?"
                  required
                >
                  <textarea
                    className={`${inputClass} resize-none`}
                    rows={2}
                    placeholder="e.g. Generate service call leads from local homeowners"
                    value={form.websiteGoal}
                    onChange={(e) => update("websiteGoal", e.target.value)}
                    required
                  />
                </Field>

                <Field
                  label="Primary CTA"
                  hint="The main action you want visitors to take"
                  required
                >
                  <input
                    className={inputClass}
                    placeholder="e.g. Request a Free Estimate"
                    value={form.primaryCTA}
                    onChange={(e) => update("primaryCTA", e.target.value)}
                    required
                  />
                </Field>

                <Field
                  label="Services Offered"
                  hint="List the key services this business provides"
                  required
                >
                  <textarea
                    className={`${inputClass} resize-none`}
                    rows={3}
                    placeholder="e.g. AC repair, heating installation, duct cleaning, maintenance plans"
                    value={form.servicesOffered}
                    onChange={(e) => update("servicesOffered", e.target.value)}
                    required
                  />
                </Field>

                <Field
                  label="Brand Vibe"
                  hint="Select the closest match, or describe in Notes"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {BRAND_VIBES.map((vibe) => (
                      <button
                        key={vibe}
                        type="button"
                        onClick={() => update("brandVibe", vibe)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-all border ${
                          form.brandVibe === vibe
                            ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-400"
                            : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-600 hover:text-gray-300"
                        }`}
                      >
                        {vibe}
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label="Notes" hint="Anything else the AI Crew should know?">
                  <textarea
                    className={`${inputClass} resize-none`}
                    rows={3}
                    placeholder="e.g. Client wants to highlight 20 years in business and 5-star reviews."
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                  />
                </Field>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-gray-200 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={!formValid || submitting}
                    className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating project…
                      </>
                    ) : (
                      <>
                        <span>🚀</span>
                        Initialize Launch
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Checklist preview */}
          <div className="card-surface px-5 py-4 opacity-60">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
              What happens next
            </div>
            <div className="space-y-1.5 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Project created
              </div>
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">◎</span> Stage checklist initialized
              </div>
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">◎</span> AI Agents ready
              </div>
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">◎</span> Intake stage begins
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

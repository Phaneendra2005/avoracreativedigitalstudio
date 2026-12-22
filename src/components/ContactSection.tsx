"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  ENQUIRY_SERVICE_OPTIONS,
  type ServiceOption,
} from "@/data/studioData";
import {
  STUDIO_CONFIG,
  buildWhatsAppUrl,
  isInstagramConfigured,
  isWhatsAppConfigured,
} from "@/config/studio";

interface ContactSectionProps {
  selectedService: ServiceOption;
  onServiceChange: (service: ServiceOption) => void;
}

interface FormState {
  fullName: string;
  businessName: string;
  whatsapp: string;
  service: ServiceOption;
  details: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    businessName: "",
    whatsapp: "",
    service: selectedService,
    details: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [whatsappHandoffUrl, setWhatsappHandoffUrl] = useState<string | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: selectedService }));
  }, [selectedService]);

  const hasWhatsApp = isWhatsAppConfigured();
  const hasInstagram = isInstagramConfigured();
  const directWhatsAppUrl = buildWhatsAppUrl();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    const phoneDigits = form.whatsapp.replace(/\D/g, "");
    if (!form.whatsapp.trim()) {
      nextErrors.whatsapp = "Please enter your WhatsApp number.";
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.whatsapp =
        "Please enter a valid WhatsApp number including country code.";
    }

    if (!form.service) {
      nextErrors.service = "Please select a service.";
    }

    if (!form.details.trim() || form.details.trim().length < 10) {
      nextErrors.details =
        "Please share a few details about your project (at least 10 characters).";
    }

    return nextErrors;
  };

  const buildStructuredBrief = (): string => {
    const lines = [
      "Hello AVORA Creative Digital Studio,",
      "",
      "I would like to start a project enquiry:",
      `• Full Name: ${form.fullName.trim()}`,
      form.businessName.trim()
        ? `• Business Name: ${form.businessName.trim()}`
        : null,
      `• WhatsApp Number: ${form.whatsapp.trim()}`,
      `• Service Required: ${form.service}`,
      "",
      "Project Details:",
      form.details.trim(),
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const brief = buildStructuredBrief();
    setPreparedMessage(brief);
    setCopied(false);

    const waUrl = buildWhatsAppUrl(brief);
    setWhatsappHandoffUrl(waUrl);

    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyBrief = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable; text remains visible in preview box
    }
  };

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (field === "service") {
      onServiceChange(value as ServiceOption);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#0B0B0D] px-5 py-24 text-[#F5F3EF] sm:px-8 md:py-32 lg:px-10"
    >
      {/* Subtle Champagne Gold Studio Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[620px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(200,169,107,0.14)_0%,rgba(11,11,13,0)_68%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-3xl md:mb-18"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A96B]">
            START A CONVERSATION
          </span>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-4xl font-semibold leading-[1.04] text-[#F5F3EF] sm:text-6xl"
          >
            LET&apos;S BUILD SOMETHING GREAT.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#929096] sm:text-lg">
            Have an idea, a business, or a project in mind? Let&apos;s turn it
            into something impactful.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Two Prominent Contact Channels (WhatsApp & Instagram) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            {/* 1. WHATSAPP — Primary Channel */}
            <div className="avora-card-dark avora-card-lift group relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#C8A96B]/45 bg-[#111114] p-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] ring-1 ring-[#25D366]/40">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="inline-block rounded-full bg-[#C8A96B]/18 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D9BD86]">
                        PRIMARY CHANNEL
                      </span>
                      <h3 className="mt-1 text-lg font-semibold tracking-wide text-[#F5F3EF]">
                        WHATSAPP
                      </h3>
                    </div>
                  </div>
                  {hasWhatsApp && directWhatsAppUrl && (
                    <ArrowUpRight className="h-5 w-5 text-[#C8A96B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </div>

                <p className="mt-5 text-base font-medium text-[#D9BD86]">
                  {STUDIO_CONFIG.whatsappDisplay}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#929096]">
                  Fastest way to discuss your project scope, share references,
                  and request a tailored quotation directly with our team.
                </p>
              </div>

              <div className="mt-6">
                {hasWhatsApp && directWhatsAppUrl && (
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="magnetic"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C8A96B] to-[#D9BD86] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] transition-shadow hover:shadow-[0_10px_28px_rgba(200,169,107,0.35)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>CHAT ON WHATSAPP</span>
                  </a>
                )}
              </div>
            </div>

            {/* 2. INSTAGRAM — Official Social Presence */}
            <div className="avora-card-dark avora-card-lift group flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#C8A96B]/25 bg-[#111114] p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C8A96B]/30 bg-[#0B0B0D] text-[#D9BD86]">
                      <Instagram className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#929096]">
                        OFFICIAL SOCIAL MEDIA
                      </span>
                      <h3 className="mt-0.5 text-lg font-semibold tracking-wide text-[#F5F3EF]">
                        INSTAGRAM
                      </h3>
                    </div>
                  </div>
                  {hasInstagram && (
                    <ArrowUpRight className="h-5 w-5 text-[#C8A96B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </div>

                <p className="mt-5 text-base font-medium text-[#D9BD86]">
                  {STUDIO_CONFIG.instagramUsername}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#929096]">
                  Follow our official Instagram profile for studio updates,
                  creative showcases, and direct messages.
                </p>
              </div>

              <div className="mt-6">
                {hasInstagram && (
                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C8A96B]/40 bg-[#0B0B0D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F3EF] transition-all duration-300 hover:border-[#D9BD86] hover:text-[#D9BD86]"
                  >
                    <Instagram className="h-4 w-4 text-[#C8A96B]" />
                    <span>FOLLOW AVORA ON INSTAGRAM</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column — Validated Enquiry Form & WhatsApp Brief Builder */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="avora-card-dark overflow-hidden rounded-3xl border border-[#C8A96B]/25 bg-[#111114] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.5)] sm:p-9 lg:p-10">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#C8A96B]/15 pb-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C8A96B]">
                    PROJECT BRIEF
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F3EF] sm:text-3xl">
                    Tell Us About Your Project
                  </h3>
                </div>
                <span className="text-xs text-[#929096]">
                  * Required fields
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="avora-full-name"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#F5F3EF]/90"
                    >
                      Full Name <span className="text-[#C8A96B]">*</span>
                    </label>
                    <input
                      id="avora-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "error-fullName" : undefined
                      }
                      className={`w-full rounded-xl border bg-[#0B0B0D] px-4 py-3.5 text-sm text-[#F5F3EF] placeholder:text-[#929096]/60 transition-colors focus:outline-none ${
                        errors.fullName
                          ? "border-red-400/80"
                          : "border-[#C8A96B]/25 focus:border-[#C8A96B]"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-fullName"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Business Name (Optional) */}
                  <div>
                    <label
                      htmlFor="avora-business-name"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#F5F3EF]/90"
                    >
                      Business Name{" "}
                      <span className="text-[10px] tracking-normal text-[#929096]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="avora-business-name"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      value={form.businessName}
                      onChange={(e) =>
                        updateField("businessName", e.target.value)
                      }
                      placeholder="Your company or brand"
                      className="w-full rounded-xl border border-[#C8A96B]/25 bg-[#0B0B0D] px-4 py-3.5 text-sm text-[#F5F3EF] placeholder:text-[#929096]/60 transition-colors focus:border-[#C8A96B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* WhatsApp Number */}
                  <div>
                    <label
                      htmlFor="avora-whatsapp"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#F5F3EF]/90"
                    >
                      WhatsApp Number <span className="text-[#C8A96B]">*</span>
                    </label>
                    <input
                      id="avora-whatsapp"
                      name="whatsapp"
                      type="tel"
                      autoComplete="tel"
                      value={form.whatsapp}
                      onChange={(e) => updateField("whatsapp", e.target.value)}
                      placeholder="+CountryCode Phone Number"
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={
                        errors.whatsapp ? "error-whatsapp" : undefined
                      }
                      className={`w-full rounded-xl border bg-[#0B0B0D] px-4 py-3.5 text-sm text-[#F5F3EF] placeholder:text-[#929096]/60 transition-colors focus:outline-none ${
                        errors.whatsapp
                          ? "border-red-400/80"
                          : "border-[#C8A96B]/25 focus:border-[#C8A96B]"
                      }`}
                    />
                    {errors.whatsapp && (
                      <p
                        id="error-whatsapp"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.whatsapp}</span>
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="avora-service"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#F5F3EF]/90"
                    >
                      Service Required <span className="text-[#C8A96B]">*</span>
                    </label>
                    <select
                      id="avora-service"
                      name="service"
                      value={form.service}
                      onChange={(e) =>
                        updateField("service", e.target.value as ServiceOption)
                      }
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? "error-service" : undefined
                      }
                      className="w-full rounded-xl border border-[#C8A96B]/25 bg-[#0B0B0D] px-4 py-3.5 text-sm text-[#F5F3EF] transition-colors focus:border-[#C8A96B] focus:outline-none"
                    >
                      {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#111114]">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p
                        id="error-service"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label
                    htmlFor="avora-details"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#F5F3EF]/90"
                  >
                    Project Details <span className="text-[#C8A96B]">*</span>
                  </label>
                  <textarea
                    id="avora-details"
                    name="details"
                    rows={4}
                    value={form.details}
                    onChange={(e) => updateField("details", e.target.value)}
                    placeholder="Share your goals, deliverables needed, references, or target launch window..."
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={
                      errors.details ? "error-details" : undefined
                    }
                    className={`w-full resize-y rounded-xl border bg-[#0B0B0D] px-4 py-3.5 text-sm text-[#F5F3EF] placeholder:text-[#929096]/60 transition-colors focus:outline-none ${
                      errors.details
                        ? "border-red-400/80"
                        : "border-[#C8A96B]/25 focus:border-[#C8A96B]"
                    }`}
                  />
                  {errors.details && (
                    <p
                      id="error-details"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.details}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  data-cursor="magnetic"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8A96B] to-[#D9BD86] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0B0D] shadow-[0_14px_34px_rgba(200,169,107,0.25)] transition-all duration-300 hover:shadow-[0_16px_42px_rgba(200,169,107,0.42)]"
                >
                  <span>START MY PROJECT</span>
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>

                <p className="text-center text-xs text-[#929096]">
                  Submitting prepares your formatted project brief directly for
                  WhatsApp enquiry handoff.
                </p>
              </form>

              {/* Prepared Enquiry Brief Handoff Panel */}
              {preparedMessage && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#C8A96B]/45 bg-[#0B0B0D] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9BD86]">
                      WhatsApp Enquiry Brief Ready
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A96B]/35 px-3 py-1 text-[11px] font-medium text-[#F5F3EF] transition-colors hover:border-[#D9BD86] hover:text-[#D9BD86]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#25D366]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#929096]">
                    Your WhatsApp enquiry brief is prepared below. If your
                    browser blocked the popup, click Open WhatsApp to send it
                    directly to {STUDIO_CONFIG.whatsappDisplay}.
                  </p>

                  <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-[#C8A96B]/15 bg-[#111114] p-3.5 font-sans-body text-xs leading-relaxed text-[#F5F3EF]/85">
                    {preparedMessage}
                  </pre>

                  {whatsappHandoffUrl && (
                    <div className="mt-4">
                      <a
                        href={whatsappHandoffUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] transition-opacity hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Open WhatsApp</span>
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * AVORA Creative Digital Studio — Central Brand & Contact Configuration
 *
 * Official WhatsApp and Instagram contact channels for AVORA Creative Digital Studio.
 */

const DEFAULT_WHATSAPP_NUMBER = "918247504435";
const DEFAULT_INSTAGRAM_URL = "https://www.instagram.com/avoracreativedigital/";

const configuredSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

const configuredWhatsappDigits = (
  process.env.NEXT_PUBLIC_AVORA_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER
).replace(/\D/g, "");

const configuredInstagramUrl = (
  process.env.NEXT_PUBLIC_AVORA_INSTAGRAM_URL?.trim() || DEFAULT_INSTAGRAM_URL
).trim();

export function formatWhatsAppDisplay(digits: string): string {
  if (!digits) return "";
  if (digits.startsWith("91") && digits.length === 12) {
    return `+91 ${digits.slice(2)}`;
  }
  return `+${digits}`;
}

export function extractInstagramHandle(url: string): string {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    return segment ? `@${segment}` : url;
  } catch {
    return url;
  }
}

export const STUDIO_CONFIG = {
  name: "AVORA",
  fullTitle: "AVORA Creative Digital Studio",
  alternateName: "AVORA Digital Studio",
  subtitle: "CREATIVE DIGITAL STUDIO",
  tagline: "IDEAS INTO IMPACT.",
  copyrightYear: 2026,

  /** Configured production canonical URL (e.g. https://yourdomain.com) */
  siteUrl: configuredSiteUrl,

  /** International WhatsApp number (digits only) */
  whatsappNumber: configuredWhatsappDigits,

  /** Formatted display number */
  whatsappDisplay: formatWhatsAppDisplay(configuredWhatsappDigits),

  /** Direct WhatsApp URL without prefilled text */
  whatsappDirectUrl: configuredWhatsappDigits
    ? `https://wa.me/${configuredWhatsappDigits}`
    : "",

  /** Official Instagram profile URL */
  instagramUrl: configuredInstagramUrl,

  /** Official Instagram username */
  instagramUsername: extractInstagramHandle(configuredInstagramUrl),

  defaultWhatsAppGreeting:
    "Hello AVORA Creative Digital Studio, I would like to discuss a project for my business.",
} as const;

export const isSiteUrlConfigured = (): boolean =>
  /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(STUDIO_CONFIG.siteUrl) &&
  !STUDIO_CONFIG.siteUrl.includes("localhost");

export const isWhatsAppConfigured = (): boolean =>
  STUDIO_CONFIG.whatsappNumber.length >= 7;

export const isInstagramConfigured = (): boolean =>
  /^https?:\/\//i.test(STUDIO_CONFIG.instagramUrl);

export function buildWhatsAppUrl(
  message: string = STUDIO_CONFIG.defaultWhatsAppGreeting
): string | null {
  if (!isWhatsAppConfigured()) return null;
  if (!message) {
    return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;
  }
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

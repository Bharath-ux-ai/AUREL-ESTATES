export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
}

export function formatSqFt(value: number): string {
  return `${new Intl.NumberFormat("en-IN").format(value)} sq ft`;
}

export function formatWhatsAppHref(phoneNumber: string | undefined, text?: string): string | null {
  if (!phoneNumber) return null;
  const cleaned = phoneNumber.replace(/[^\d]/g, "");
  if (cleaned.length < 10) return null;
  const base = `https://wa.me/${cleaned}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

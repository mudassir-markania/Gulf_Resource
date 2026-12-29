import { COMPANY } from './catalog';

export interface CartItem {
  id: string;
  name: string;
  category: string;
  image: string;
  quantity: number;
  subCategory?: string;
}

export interface EnquiryCustomer {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  message: string;
}

export interface EnquiryPayload extends EnquiryCustomer {
  items: CartItem[];
  fallbackCategory?: string;
  fallbackProduct?: string;
  fallbackQuantity?: string;
}

export interface EnquiryResponse {
  ok: boolean;
  referenceId: string;
  salesEmailSent: boolean;
  confirmationEmailSent: boolean;
  emailConfigured: boolean;
  emailError?: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

export function createCartItemId(category: string, name: string): string {
  return `${category}::${name}`
    .toLowerCase()
    .replace(/[^a-z0-9:]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function sanitizeHttpUrl(url: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function formatEnquiryText(params: {
  referenceId: string;
  customer: EnquiryCustomer;
  items: CartItem[];
  fallbackCategory?: string;
  fallbackProduct?: string;
  fallbackQuantity?: string;
}): string {
  const { referenceId, customer, items, fallbackCategory, fallbackProduct, fallbackQuantity } = params;
  const lines: string[] = [
    `Hello Gulf Resource Trading Sales Team,`,
    ``,
    `Product Enquiry Reference: ${referenceId}`,
    ``,
    `Customer Details:`,
    `• Name: ${customer.fullName}`,
    `• Company / Institution: ${customer.companyName}`,
    `• Email: ${customer.email}`,
    `• Phone / WhatsApp: ${customer.phone}`,
    ``,
  ];

  if (items.length > 0) {
    lines.push(`Selected Products (${items.length}):`);
    items.forEach((item, idx) => {
      const catLabel = item.subCategory
        ? `${item.category} — ${item.subCategory}`
        : item.category;
      lines.push(`${idx + 1}. ${item.name} (Qty: ${item.quantity}) [${catLabel}]`);
    });
    const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
    lines.push(`Total Units: ${totalUnits}`);
    lines.push('');
  } else if (fallbackCategory || fallbackProduct) {
    lines.push('Inquiry Details:');
    if (fallbackCategory) lines.push(`• Category: ${fallbackCategory}`);
    if (fallbackProduct) lines.push(`• Product / Item: ${fallbackProduct}`);
    if (fallbackQuantity) lines.push(`• Quantity: ${fallbackQuantity}`);
    lines.push('');
  }

  lines.push('Additional Requirements:');
  lines.push(customer.message);
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const base = COMPANY.whatsappHref;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

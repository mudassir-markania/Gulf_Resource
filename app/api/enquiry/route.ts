import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { COMPANY } from '@/lib/catalog';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  type CartItem,
  type EnquiryResponse,
  formatEnquiryText,
  sanitizeHttpUrl,
} from '@/lib/enquiry';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  if (requestLog.size > 500) {
    for (const [key, list] of requestLog.entries()) {
      const fresh = list.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) requestLog.delete(key);
      else requestLog.set(key, fresh);
    }
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (/[\r\n]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildProductsTableHtml(items: CartItem[]): string {
  if (items.length === 0) return '';
  const rows = items
    .map((item) => {
      const safeImg = sanitizeHttpUrl(item.image);
      const imgCell = safeImg
        ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(item.name)}" width="56" height="56" style="width:56px;height:56px;object-fit:contain;border:1px solid #DDE3EE;border-radius:6px;background:#FFFFFF;padding:4px;" />`
        : '';
      const subLabel = item.subCategory
        ? `<div style="font-size:11px;color:#24A5D5;font-weight:600;text-transform:uppercase;">${escapeHtml(item.subCategory)}</div>`
        : '';
      return `
        <tr>
          <td style="padding:10px;border-bottom:1px solid #DDE3EE;width:68px;vertical-align:middle;">${imgCell}</td>
          <td style="padding:10px;border-bottom:1px solid #DDE3EE;vertical-align:middle;">
            ${subLabel}
            <div style="font-size:14px;font-weight:600;color:#193F83;">${escapeHtml(item.name)}</div>
            <div style="font-size:12px;color:#454B54;">${escapeHtml(item.category)}</div>
          </td>
          <td style="padding:10px;border-bottom:1px solid #DDE3EE;text-align:right;font-family:monospace;font-size:14px;font-weight:700;color:#181C1E;vertical-align:middle;">${item.quantity}</td>
        </tr>`;
    })
    .join('');

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  return `
    <h3 style="margin:24px 0 10px;font-size:15px;color:#193F83;">Selected Products (${items.length} items, ${totalUnits} total units)</h3>
    <table style="width:100%;border-collapse:collapse;border:1px solid #DDE3EE;border-radius:8px;overflow:hidden;">
      <thead>
        <tr style="background:#F4F7FA;">
          <th style="padding:10px;text-align:left;font-size:12px;color:#454B54;border-bottom:1px solid #DDE3EE;">Image</th>
          <th style="padding:10px;text-align:left;font-size:12px;color:#454B54;border-bottom:1px solid #DDE3EE;">Product</th>
          <th style="padding:10px;text-align:right;font-size:12px;color:#454B54;border-bottom:1px solid #DDE3EE;">Qty</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

export async function POST(req: NextRequest) {
  const ipHeader = req.headers.get('x-forwarded-for') ?? 'unknown';
  const ip = ipHeader.split(',')[0].trim();
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid enquiry payload.' },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const fullName = cleanString(body.fullName, 120);
  const companyName = cleanString(body.companyName, 160);
  const email = cleanString(body.email, 160);
  const phone = cleanString(body.phone, 40);
  const message = cleanString(body.message, 4000);
  const fallbackCategory = cleanString(body.fallbackCategory, 120);
  const fallbackProduct = cleanString(body.fallbackProduct, 160);
  const fallbackQuantity = cleanString(body.fallbackQuantity, 80);

  if (!fullName || !companyName || !email || !phone || !message) {
    return NextResponse.json(
      { ok: false, error: 'Please complete all required customer detail fields.' },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  if (phone.replace(/\D/g, '').length < 7) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid contact phone number.' },
      { status: 400 }
    );
  }

  const requestOrigin = req.nextUrl.origin;
  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 100) : [];
  const items: CartItem[] = [];
  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const name = cleanString(obj.name, 160);
    const category = cleanString(obj.category, 120);
    const id = cleanString(obj.id, 200);
    const image = sanitizeHttpUrl(cleanString(obj.image, 600), requestOrigin);
    const subCategory = cleanString(obj.subCategory, 120);
    const qtyNum = Number(obj.quantity);
    if (!name || !category || !Number.isFinite(qtyNum) || qtyNum <= 0) continue;
    items.push({
      id: id || `${category}::${name}`,
      name,
      category,
      image,
      quantity: Math.min(99999, Math.max(1, Math.round(qtyNum))),
      subCategory: subCategory || undefined,
    });
  }

  const referenceId = `GRT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const customer = { fullName, companyName, email, phone, message };

  const plainTextBody = formatEnquiryText({
    referenceId,
    customer,
    items,
    fallbackCategory,
    fallbackProduct,
    fallbackQuantity,
  });

  const subjectLine = stripHeaderNewlines(
    `New Product Enquiry ${referenceId} — ${companyName}${
      items.length > 0 ? ` (${items.length} product${items.length === 1 ? '' : 's'})` : ''
    }`
  );
  const whatsappUrl = buildWhatsAppUrl(plainTextBody);
  const mailtoUrl = buildMailtoUrl(subjectLine, plainTextBody);

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || '587');
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;
  const salesEmail = process.env.SALES_EMAIL?.trim() || COMPANY.salesEmail;
  const smtpFrom =
    process.env.SMTP_FROM?.trim() || `Gulf Resource Trading <${salesEmail}>`;

  const emailConfigured = Boolean(smtpHost && smtpUser && smtpPass);
  let salesEmailSent = false;
  let confirmationEmailSent = false;
  let emailError: string | undefined;

  if (emailConfigured) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number.isFinite(smtpPort) ? smtpPort : 587,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const productsTableHtml = buildProductsTableHtml(items);
      const fallbackDetailsHtml =
        items.length === 0 && (fallbackCategory || fallbackProduct)
          ? `<div style="margin-top:16px;padding:12px;background:#F4F7FA;border-radius:8px;font-size:13px;">
               ${fallbackCategory ? `<div><strong>Category:</strong> ${escapeHtml(fallbackCategory)}</div>` : ''}
               ${fallbackProduct ? `<div><strong>Product:</strong> ${escapeHtml(fallbackProduct)}</div>` : ''}
               ${fallbackQuantity ? `<div><strong>Quantity:</strong> ${escapeHtml(fallbackQuantity)}</div>` : ''}
             </div>`
          : '';

      const salesHtml = `
        <div style="font-family:Arial,sans-serif;color:#181C1E;max-width:640px;margin:0 auto;border:1px solid #DDE3EE;border-radius:12px;overflow:hidden;">
          <div style="background:#193F83;color:#FFFFFF;padding:20px 24px;border-bottom:4px solid #F6A623;">
            <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#F6A623;font-weight:700;">New Product Enquiry</div>
            <h2 style="margin:6px 0 0;font-size:20px;">Reference ${escapeHtml(referenceId)}</h2>
          </div>
          <div style="padding:24px;">
            <h3 style="margin:0 0 10px;font-size:15px;color:#193F83;">Customer Details</h3>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr><td style="padding:4px 0;color:#454B54;width:160px;">Full Name</td><td style="padding:4px 0;font-weight:600;">${escapeHtml(fullName)}</td></tr>
              <tr><td style="padding:4px 0;color:#454B54;">Company / Institution</td><td style="padding:4px 0;font-weight:600;">${escapeHtml(companyName)}</td></tr>
              <tr><td style="padding:4px 0;color:#454B54;">Email</td><td style="padding:4px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#1763A4;">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding:4px 0;color:#454B54;">Phone / WhatsApp</td><td style="padding:4px 0;font-family:monospace;">${escapeHtml(phone)}</td></tr>
            </table>
            ${productsTableHtml}
            ${fallbackDetailsHtml}
            <h3 style="margin:24px 0 8px;font-size:15px;color:#193F83;">Additional Requirements</h3>
            <div style="padding:14px;background:#F4F7FA;border:1px solid #DDE3EE;border-radius:8px;white-space:pre-line;font-size:14px;line-height:1.5;">${escapeHtml(message)}</div>
          </div>
        </div>`;

      await transporter.sendMail({
        from: smtpFrom,
        to: salesEmail,
        replyTo: stripHeaderNewlines(email),
        subject: subjectLine,
        text: plainTextBody,
        html: salesHtml,
      });
      salesEmailSent = true;

      const customerSubject = stripHeaderNewlines(
        `Confirmation: Your Enquiry ${referenceId} — Gulf Resource Trading`
      );
      const customerText = [
        `Dear ${fullName},`,
        ``,
        `Thank you for contacting ${COMPANY.name}. We have received your product enquiry (Reference: ${referenceId}).`,
        `Our Al Jubail sales team will review your requirements and respond shortly.`,
        ``,
        plainTextBody,
        ``,
        `Direct Phone / WhatsApp: ${COMPANY.phoneDisplay}`,
        `Sales Email: ${salesEmail}`,
        `Address: ${COMPANY.address}`,
      ].join('\n');

      const customerHtml = `
        <div style="font-family:Arial,sans-serif;color:#181C1E;max-width:640px;margin:0 auto;border:1px solid #DDE3EE;border-radius:12px;overflow:hidden;">
          <div style="background:#193F83;color:#FFFFFF;padding:20px 24px;border-bottom:4px solid #F6A623;">
            <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#F6A623;font-weight:700;">Enquiry Confirmation</div>
            <h2 style="margin:6px 0 0;font-size:20px;">Thank you, ${escapeHtml(fullName)}</h2>
          </div>
          <div style="padding:24px;">
            <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#454B54;">
              We have received your enquiry for <strong>${escapeHtml(companyName)}</strong> with reference
              <strong style="color:#1763A4;">${escapeHtml(referenceId)}</strong>. Our sales team in Al Jubail will review your selected items and get back to you promptly.
            </p>
            ${productsTableHtml}
            ${fallbackDetailsHtml}
            <h3 style="margin:24px 0 8px;font-size:15px;color:#193F83;">Your Requirements</h3>
            <div style="padding:14px;background:#F4F7FA;border:1px solid #DDE3EE;border-radius:8px;white-space:pre-line;font-size:14px;line-height:1.5;">${escapeHtml(message)}</div>
            <p style="margin:24px 0 0;font-size:12px;color:#454B54;border-top:1px solid #DDE3EE;padding-top:14px;">
              <strong>${escapeHtml(COMPANY.name)}</strong><br/>
              ${escapeHtml(COMPANY.address)}<br/>
              Phone / WhatsApp: ${escapeHtml(COMPANY.phoneDisplay)} &bull; Email: ${escapeHtml(salesEmail)}
            </p>
          </div>
        </div>`;

      await transporter.sendMail({
        from: smtpFrom,
        to: stripHeaderNewlines(email),
        subject: customerSubject,
        text: customerText,
        html: customerHtml,
      });
      confirmationEmailSent = true;
    } catch {
      emailError = 'SMTP delivery failed. Please use WhatsApp or the Email App fallback.';
    }
  }

  const response: EnquiryResponse = {
    ok: true,
    referenceId,
    salesEmailSent,
    confirmationEmailSent,
    emailConfigured,
    emailError,
    whatsappUrl,
    mailtoUrl,
  };

  return NextResponse.json(response);
}

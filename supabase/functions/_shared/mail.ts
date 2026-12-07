// Sending email through the shop's email service (Seller Central → Налаштування → Пошта).
// The API key lives only in Supabase Vault (secret "mail_api_key"); provider in private.mail_settings.
// Both are read here with the service role via public.service_mail_secret(). Used by mail-test (and later automatic emails).
// Hosting mailbox (SMTP): Edge Functions cannot connect to ports 25 and 587, so SMTP works over 465 (SSL) or e.g. 2525.
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.45.4";
import nodemailer from "npm:nodemailer@6.9.16";

export type Mail = { to: string; subject: string; text: string; html?: string };
export type MailFrom = { name: string; email: string; replyTo?: string; bcc?: string };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
export const textToHtml = (t: string) =>
  `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.55;color:#222">${esc(t).replace(/\n/g, "<br>")}</div>`;

export async function mailConfig(db: SupabaseClient) {
  const { data: sec } = await db.rpc("service_mail_secret");
  const { data: st } = await db.from("store_settings").select("data").eq("id", 1).single();
  const s = (st?.data ?? {}) as Record<string, string>;
  const from: MailFrom = {
    name: String(s.mailFromName || s.name || "Shop").slice(0, 80),
    email: String(s.mailFrom || "").trim(),
    replyTo: String(s.mailReplyTo || s.email || "").trim() || undefined,
    bcc: String(s.mailCopy || "").trim() || undefined,
  };
  const smtp = { host: String(sec?.host ?? ""), port: Number(sec?.port ?? 465), user: String(sec?.user ?? "") };
  return { provider: (sec?.provider ?? "") as string, key: (sec?.key ?? "") as string, smtp, from, settings: s };
}

/** → { ok: true } or { ok: false, error } (error text from the provider, without the key) */
export type Smtp = { host: string; port: number; user: string };
export async function sendMail(provider: string, key: string, from: MailFrom, m: Mail, smtp?: Smtp): Promise<{ ok: boolean; error?: string; status?: number }> {
  if (!key || !provider) return { ok: false, error: "NO_KEY" };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(from.email)) return { ok: false, error: "NO_FROM" };
  const html = m.html ?? textToHtml(m.text);
  if (provider === "smtp") {
    if (!smtp?.host || !smtp.user) return { ok: false, error: "NO_SMTP" };
    try {
      const t = nodemailer.createTransport({ host: smtp.host, port: smtp.port, secure: smtp.port === 465, auth: { user: smtp.user, pass: key },
        connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 20000 });
      await t.sendMail({ from: `"${from.name.replace(/"/g, "")}" <${from.email}>`, to: m.to, subject: m.subject, text: m.text, html,
        ...(from.replyTo ? { replyTo: from.replyTo } : {}), ...(from.bcc ? { bcc: from.bcc } : {}) });
      return { ok: true };
    } catch (e) { return { ok: false, error: String((e as Error).message || e).replaceAll(key, "•••").slice(0, 300) }; }
  }
  let url = "", headers: Record<string, string> = { "Content-Type": "application/json", Accept: "application/json" }, body: unknown;
  if (provider === "resend") {
    url = "https://api.resend.com/emails"; headers.Authorization = `Bearer ${key}`;
    body = { from: `${from.name} <${from.email}>`, to: [m.to], subject: m.subject, text: m.text, html,
      ...(from.replyTo ? { reply_to: from.replyTo } : {}), ...(from.bcc ? { bcc: [from.bcc] } : {}) };
  } else if (provider === "brevo") {
    url = "https://api.brevo.com/v3/smtp/email"; headers["api-key"] = key;
    body = { sender: { name: from.name, email: from.email }, to: [{ email: m.to }], subject: m.subject, textContent: m.text, htmlContent: html,
      ...(from.replyTo ? { replyTo: { email: from.replyTo } } : {}), ...(from.bcc ? { bcc: [{ email: from.bcc }] } : {}) };
  } else if (provider === "postmark") {
    url = "https://api.postmarkapp.com/email"; headers["X-Postmark-Server-Token"] = key;
    body = { From: `${from.name} <${from.email}>`, To: m.to, Subject: m.subject, TextBody: m.text, HtmlBody: html, MessageStream: "outbound",
      ...(from.replyTo ? { ReplyTo: from.replyTo } : {}), ...(from.bcc ? { Bcc: from.bcc } : {}) };
  } else if (provider === "sendgrid") {
    url = "https://api.sendgrid.com/v3/mail/send"; headers.Authorization = `Bearer ${key}`;
    body = { personalizations: [{ to: [{ email: m.to }], ...(from.bcc ? { bcc: [{ email: from.bcc }] } : {}) }],
      from: { email: from.email, name: from.name }, ...(from.replyTo ? { reply_to: { email: from.replyTo } } : {}),
      subject: m.subject, content: [{ type: "text/plain", value: m.text }, { type: "text/html", value: html }] };
  } else return { ok: false, error: "BAD_PROVIDER" };
  try {
    const r = await fetch(url, { method: "POST", headers, body: JSON.stringify(body) });
    if (r.ok) return { ok: true, status: r.status };
    const t = await r.text();
    let msg = t;
    try { const j = JSON.parse(t); msg = j.message || j.Message || j.error?.message || (j.errors && j.errors[0]?.message) || t; } catch { /* plain text */ }
    return { ok: false, status: r.status, error: String(msg).replaceAll(key, "•••").slice(0, 300) };
  } catch (e) { return { ok: false, error: String((e as Error).message).slice(0, 300) }; }
}

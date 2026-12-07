// POST (Seller Central → Налаштування → Пошта → «Надіслати тестовий лист»; shop owner only)
// → sends a test email to the owner's own address through the configured email service.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { admin, CORS, env, json } from "../_shared/pay.ts";
import { mailConfig, sendMail } from "../_shared/mail.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "METHOD" }, 405);
  const auth = req.headers.get("authorization") || "";
  const asUser = createClient(env("SUPABASE_URL"), env("SUPABASE_ANON_KEY"), { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
  const [{ data: role }, { data: u }] = await Promise.all([asUser.rpc("my_team_role"), asUser.auth.getUser()]);
  if (role !== "owner" || !u?.user?.email) return json({ error: "NOT_ALLOWED" }, 403);
  const cfg = await mailConfig(admin());
  const shop = cfg.settings.name || "CozyHouseVibe";
  const r = await sendMail(cfg.provider, cfg.key, cfg.from, {
    to: u.user.email,
    subject: `Test email from ${shop}`,
    text: `Hi,\n\nThis is a test email from ${shop} (Seller Central → Налаштування → Пошта).\n\nIf you can read this, emails to customers will be delivered.\nSender: ${cfg.from.name} <${cfg.from.email}>${cfg.from.replyTo ? `\nReplies go to: ${cfg.from.replyTo}` : ""}\n\n${(cfg.settings.mailSignature || "").trim() || `Warm regards,\n${shop}`}`,
  }, cfg.smtp);
  return json({ ...r, to: u.user.email, provider: cfg.provider }, r.ok ? 200 : 400);
});

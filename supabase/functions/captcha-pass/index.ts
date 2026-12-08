// POST {token} → {pass}: checks a Cloudflare Turnstile token (secret TURNSTILE_SECRET in Supabase → Edge Functions → Secrets)
// and stores a one-time pass (private.captcha_passes, valid 10 minutes) that the contact form / art request sends along.
// Without the secret → {pass:null, off:true}: the site keeps working, the database checks passes only when captchaOn = true.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const env = (k: string) => (Deno.env.get(k) ?? "").trim();
const HOSTS = (env("SITE_HOSTS") || "sashaantonyuk2-pixel.github.io,cozyhousevibe.com,www.cozyhousevibe.com").split(",").map((s) => s.trim());

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "METHOD" }, 405);
  const secret = env("TURNSTILE_SECRET");
  if (!secret) return json({ pass: null, off: true });
  let token = "";
  try { token = String((await req.json()).token || ""); } catch { /* empty */ }
  if (!token || token.length > 4096) return json({ error: "NO_TOKEN" }, 400);
  const form = new FormData();
  form.append("secret", secret); form.append("response", token);
  const ip = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  if (ip) form.append("remoteip", ip);
  let v: { success?: boolean; hostname?: string; "error-codes"?: string[] } = {};
  try { v = await (await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form })).json(); }
  catch { return json({ error: "VERIFY_UNAVAILABLE" }, 502); }
  if (!v.success) return json({ error: "CAPTCHA", codes: v["error-codes"] || [] }, 403);
  if (v.hostname && !HOSTS.includes(v.hostname)) return json({ error: "CAPTCHA_HOST" }, 403);
  const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
  const { data, error } = await db.rpc("captcha_pass_new");
  if (error) return json({ error: "STORE", message: error.message }, 500);
  return json({ pass: data });
});

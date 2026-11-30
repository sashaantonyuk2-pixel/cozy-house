// Custom paintings and weaving: files for customers (no account needed). The customer proves ownership with the secret request key.
//   POST {action:"upload", key, type, size} → one-time signed upload URL for r/<key>/<uuid>.<ext> (private bucket art-media); only while
//        the paintings or weaving page is open and the request is not sent yet; images up to 10 MB, 8 uploads per key
//   POST {action:"read", key} → signed URLs (1 hour) of this request's photos and progress photos / videos
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const env = (k: string) => Deno.env.get(k) ?? "";
const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX = 10 * 1024 * 1024;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "METHOD" }, 405);
  let b: { action?: string; key?: string; type?: string; size?: number };
  try { b = await req.json(); } catch { return json({ error: "BAD_JSON" }, 400); }
  const key = String(b?.key || "").toLowerCase();
  if (!UUID.test(key)) return json({ error: "BAD_KEY" }, 400);
  const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
  const bucket = db.storage.from("art-media");
  const { data: r, error: re } = await db.from("art_requests").select("id,photos").eq("key", key).maybeSingle();
  if (re) return json({ error: "DB" }, 500);

  if (b.action === "upload") {
    if (r) return json({ error: "ALREADY_SENT" }, 409);
    const ext = EXT[String(b.type || "")];
    if (!ext) return json({ error: "BAD_TYPE" }, 400);
    if (!(Number(b.size) > 0) || Number(b.size) > MAX) return json({ error: "TOO_BIG" }, 400);
    const { data: st } = await db.from("store_settings").select("art:data->art->on,weave:data->weave->on").eq("id", 1).maybeSingle();
    const s = st as { art?: unknown; weave?: unknown } | null;
    if (s?.art !== true && s?.weave !== true) return json({ error: "ART_OFF" }, 403);
    const { data: list } = await bucket.list("r/" + key, { limit: 20 });
    if ((list || []).length >= 8) return json({ error: "TOO_MANY" }, 429);
    const path = `r/${key}/${crypto.randomUUID()}.${ext}`;
    const { data, error } = await bucket.createSignedUploadUrl(path);
    if (error || !data) return json({ error: "UPLOAD_FAILED" }, 500);
    return json({ path, token: data.token });
  }

  if (b.action === "read") {
    if (!r) return json({ urls: {} });
    const { data: ups } = await db.from("art_updates").select("files").eq("request_id", r.id).limit(200);
    const ok = [...new Set([...(r.photos || []) as string[],
      ...(ups || []).flatMap((u: { files: { path: string }[] }) => (u.files || []).map((f) => f.path)).filter((p: string) => p.startsWith(`u/${r.id}/`))])];
    if (!ok.length) return json({ urls: {} });
    const { data } = await bucket.createSignedUrls(ok, 3600);
    const urls: Record<string, string> = {};
    (data || []).forEach((x) => { if (x.signedUrl && x.path) urls[x.path] = x.signedUrl; });
    return json({ urls });
  }
  return json({ error: "BAD_ACTION" }, 400);
});

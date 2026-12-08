// POST (Seller Central, the store owner with 2FA only) → {files:[{bucket, name, size, url}]}
// Signed links (1 hour) to every uploaded file in Storage, so «Повна копія проєкту» can put them into the ZIP.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const env = (k: string) => (Deno.env.get(k) ?? "").trim();

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "METHOD" }, 405);
  const asUser = createClient(env("SUPABASE_URL"), env("SUPABASE_ANON_KEY"), { global: { headers: { Authorization: req.headers.get("authorization") || "" } }, auth: { persistSession: false } });
  const { data: owner } = await asUser.rpc("am_i_owner");
  if (owner !== true) return json({ error: "NOT_ALLOWED" }, 403);

  const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
  const { data: buckets, error } = await db.storage.listBuckets();
  if (error) return json({ error: "STORAGE", message: error.message }, 500);
  const files: { bucket: string; name: string; size: number; url: string }[] = [];
  for (const b of buckets ?? []) {
    // walk folders (list() returns one level; folders have no id)
    const queue = [""];
    const names: { name: string; size: number }[] = [];
    while (queue.length) {
      const dir = queue.shift()!;
      for (let off = 0; ; off += 1000) {
        const { data: items } = await db.storage.from(b.name).list(dir, { limit: 1000, offset: off });
        if (!items || !items.length) break;
        for (const it of items) {
          const path = dir ? `${dir}/${it.name}` : it.name;
          if (it.id === null) queue.push(path);
          else if (it.name !== ".emptyFolderPlaceholder") names.push({ name: path, size: Number(it.metadata?.size || 0) });
        }
        if (items.length < 1000) break;
      }
    }
    for (let i = 0; i < names.length; i += 100) {
      const part = names.slice(i, i + 100);
      const { data: signed } = await db.storage.from(b.name).createSignedUrls(part.map((x) => x.name), 3600);
      (signed ?? []).forEach((s, k) => { if (s.signedUrl) files.push({ bucket: b.name, name: part[k].name, size: part[k].size, url: s.signedUrl }); });
    }
  }
  return json({ files });
});

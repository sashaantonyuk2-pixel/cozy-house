// POST {key, part: "deposit" | "balance", return_url} → {url}: Stripe Checkout for a custom painting / weaving request.
//   deposit — after the buyer accepted the price (status accepted, deposit not paid yet); = full price when paid in full upfront
//   balance — after the buyer approved the finished piece (status finished, approved, not paid yet)
// The amount is always taken from the database, never from the browser. payments-webhook marks it paid (art_paid_stripe).
import { admin, ALLOWED_ORIGINS, cents, CORS, json, stripe, stripeReady } from "../_shared/pay.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "METHOD" }, 405);
  if (!stripeReady()) return json({ error: "PAYMENTS_NOT_CONFIGURED" }, 503);
  const db = admin();
  const { data: st } = await db.from("store_settings").select("data").eq("id", 1).single();
  if (!(st?.data?.paymentsOn === true || st?.data?.paymentsOn === "1")) return json({ error: "PAYMENTS_OFF" }, 503);

  let body: { key?: string; part?: string; return_url?: string };
  try { body = await req.json(); } catch { return json({ error: "BAD_JSON" }, 400); }
  const key = String(body.key || "").toLowerCase(), part = body.part === "balance" ? "balance" : "deposit";
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(key)) return json({ error: "NOT_FOUND" }, 404);
  let ret: URL;
  try { ret = new URL(String(body.return_url || "")); } catch { return json({ error: "BAD_RETURN_URL" }, 400); }
  if (!ALLOWED_ORIGINS.includes(ret.origin)) return json({ error: "BAD_RETURN_URL" }, 400);
  const base = ret.origin + ret.pathname;

  const { data: r } = await db.from("art_requests")
    .select("id, no, kind, email, status, quote_price, deposit, deposit_paid_at, approved_at, paid_at").eq("key", key).maybeSingle();
  if (!r) return json({ error: "NOT_FOUND" }, 404);
  const P = Number(r.quote_price || 0), D = r.deposit == null ? null : Number(r.deposit);
  let amount = 0;
  if (part === "deposit") {
    if (r.status !== "accepted" || D == null || D <= 0 || r.deposit_paid_at || r.paid_at) return json({ error: "NOT_DUE" }, 409);
    amount = Math.min(D, P);
  } else {
    if (r.status !== "finished" || !r.approved_at || r.paid_at) return json({ error: "NOT_DUE" }, 409);
    amount = Math.round((P - (r.deposit_paid_at && D ? D : 0)) * 100) / 100;
  }
  if (!(amount >= 0.5)) return json({ error: "NOT_DUE" }, 409);

  const weave = r.kind === "weave", path = weave ? "handwoven" : "paintings";
  const full = part === "deposit" && D != null && D >= P;
  const what = full ? "payment in full" : part === "deposit" ? "deposit" : "balance";
  try {
    const s = await stripe("checkout/sessions", {
      mode: "payment", customer_email: r.email || undefined, client_reference_id: `art-${r.id}`,
      line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: cents(amount),
        product_data: { name: `${weave ? "Handwoven piece" : "Custom painting"} ${r.no} — ${what}` } } }],
      metadata: { kind: "art", art_id: String(r.id), part },
      payment_intent_data: { metadata: { kind: "art", art_id: String(r.id), part }, description: `${r.no} ${what}` },
      success_url: `${base}#/${path}/request/${key}?paid=1`, cancel_url: `${base}#/${path}/request/${key}`,
      expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
    }, "POST", `art-${r.id}-${part}-${cents(amount)}-${Math.floor(Date.now() / 600000)}`);
    return json({ url: s.url });
  } catch (_) {
    return json({ error: "STRIPE_ERROR" }, 502);
  }
});

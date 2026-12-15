// Khamsat bot sender: forwards messages to Telegram channel @khamsaaty.
// Token lives ONLY in Vercel env: TELEGRAM_BOT_TOKEN + SEND_SECRET.
const CHANNEL = "@khamsaaty";

export default async function handler(req, res) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secret = process.env.SEND_SECRET;

  if (req.method === "GET") {
    return res.status(200).json({ ok: true, configured: Boolean(token && secret) });
  }
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "method_not_allowed" });
  }
  if (!token || !secret) {
    return res.status(503).json({ ok: false, error: "not_configured" });
  }
  if (req.headers["x-send-secret"] !== secret) {
    return res.status(401).json({ ok: false, error: "unauthorized" });
  }
  const text = req.body && typeof req.body.text === "string" ? req.body.text.trim() : "";
  if (!text) {
    return res.status(400).json({ ok: false, error: "missing_text" });
  }
  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHANNEL,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: false,
      }),
    });
    const data = await tg.json().catch(() => ({}));
    if (!tg.ok || !data.ok) {
      return res.status(502).json({
        ok: false,
        error: "telegram_error",
        telegram_status: tg.status,
        description: data.description || null,
      });
    }
    return res.status(200).json({ ok: true, message_id: data.result && data.result.message_id });
  } catch (err) {
    return res.status(502).json({ ok: false, error: "fetch_failed" });
  }
}

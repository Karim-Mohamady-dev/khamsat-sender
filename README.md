# Khamsat Sender — مُرسِل بوت طلبات خمسات

Tiny Vercel function that forwards messages from the local Khamsat poller
(`~/workspace/khamsat-bot/`) to the Telegram channel **@khamsaaty**.
The bot token lives only in Vercel environment variables.

## خطوات التفعيل (من الموبايل)

1. افتحي مشروع **khamsat-sender** على Vercel.
2. Settings ← Environment Variables.
3. ضيفي متغيرين:
   - `TELEGRAM_BOT_TOKEN` = توكن البوت من @BotFather
   - `SEND_SECRET` = أي كلمة سر طويلة من اختراعك
4. اعملي Redeploy من تبويب Deployments.
5. افتحي الصفحة الرئيسية للمشروع — لازم الحالة تبقى «مُفعَّل ✅».

## API

- `GET /api/send` → `{ok:true, configured:boolean}` (no values exposed)
- `POST /api/send` with header `x-send-secret: <SEND_SECRET>` and JSON `{text}`
  → forwards to Telegram `sendMessage` on @khamsaaty (HTML parse mode).

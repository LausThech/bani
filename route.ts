import { NextResponse } from "next/server";

// Простая защита от спама через заголовки (для serverless)
// В продакшене лучше использовать Redis / Upstash / Cloudflare KV
const RATE_LIMIT_HEADERS = {
  'X-RateLimit-Limit': '10',
  'X-RateLimit-Window': '60',
};
function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "local";
}

async function sendTelegramMessage(
  token: string,
  chatId: string,
  text: string
): Promise<{ ok: boolean; description?: string }> {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
    // Vercel/Next.js автоматически таймаутит через 60с, но ставим свой
    signal: AbortSignal.timeout(15000),
  });

  return res.json();
}
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Неверный запрос" },
        { status: 400, headers: RATE_LIMIT_HEADERS }
      );
    }

    // Honeypot поле для ботов
    if (body.website) {
      return NextResponse.json({ ok: true }, { headers: RATE_LIMIT_HEADERS });
    }

    // TODO: В продакшене добавить реальный rate-limit через Redis/Upstash
    // const ip = clientIp(request);
    // if (await isRateLimited(ip)) return 429...

    const name = String(body.name ?? "").trim().slice(0, 100);
    const phone = String(body.phone ?? "").trim().slice(0, 30);
    const comment = String(body.comment ?? "").trim().slice(0, 1000);
    const model = String(body.model ?? "").trim().slice(0, 100);

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Укажите имя" },
        { status: 400, headers: RATE_LIMIT_HEADERS }
      );
    }

    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Укажите телефон полностью, например +7 900 000-00-00" },
        { status: 400, headers: RATE_LIMIT_HEADERS }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

    if (!token || !chatId) {
      console.error("[order] Не заданы TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID");
        return NextResponse.json(
        { error: "Заявки временно не принимаются. Позвоните нам." },
        { status: 500, headers: RATE_LIMIT_HEADERS }
        );
      }

    const message = [
      "🆕 <b>Новая заявка с сайта «Бани в Пензе»</b>",
      "",
      `<b>Баня:</b> ${model || "не выбрана (общая заявка)"}`,
      `<b>Имя:</b> ${name}`,
      `<b>Телефон:</b> ${phone}`,
      `<b>Комментарий:</b> ${comment || "—"}`,
    ].join("\n");

    console.log(`[order] ${new Date().toISOString()} | ${name} | ${phone} | ${model || "-"}`);

    try {
      const result = await sendTelegramMessage(token, chatId, message);

      console.log("[order] Ответ Telegram:", result);

      if (!result?.ok) {
        console.error("[order] Ошибка Telegram:", result);
        return NextResponse.json(
          { error: "Не удалось отправить заявку. Попробуйте позже или позвоните нам." },
          { status: 502, headers: RATE_LIMIT_HEADERS }
        );
      }
      return NextResponse.json(
        { ok: true, message: "Заявка успешно отправлена" },
        { headers: RATE_LIMIT_HEADERS }
      );
    } catch (err) {
      console.error("[order] Сеть/Telegram недоступен:", err);
    return NextResponse.json(
        { error: "Не удалось отправить заявку. Проверьте интернет и попробуйте позже." },
        { status: 502, headers: RATE_LIMIT_HEADERS }
    );
  }
  } catch (error) {
    console.error("[order] Ошибка API:", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500, headers: RATE_LIMIT_HEADERS }
    );
}
}

import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/lib/site";

const ALERT_INTERVAL_HOURS = 4;
const ALERT_INTERVAL_MS = ALERT_INTERVAL_HOURS * 60 * 60 * 1000;
const RETRY_DELAY_MS = 30_000;
const VISIT_PAGE = /^(?:\/|\/en|\/projetos\/[a-z0-9-]+|\/en\/projects\/[a-z0-9-]+)$/;
const AUTOMATED_AGENT = /bot|crawler|spider|slurp|preview|facebookexternalhit|whatsapp|headless/i;
const visitTime = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  dateStyle: "medium",
  timeStyle: "short",
});

let currentAttempt: {
  windowStart: number;
  result: Promise<boolean>;
  retryAfter: number;
} | undefined;

function reply(status: number) {
  return new NextResponse(null, { status, headers: { "Cache-Control": "no-store" } });
}

function isPortfolioVisit(request: NextRequest) {
  const { headers } = request;
  const origin = headers.get("origin");
  const referer = headers.get("referer");
  if (!origin || !referer ||
    headers.get("sec-fetch-site") !== "same-origin" ||
    headers.get("sec-fetch-mode") !== "same-origin" ||
    headers.get("sec-fetch-dest") !== "empty") {
    return false;
  }

  try {
    const page = new URL(referer);
    if (page.origin !== origin || !VISIT_PAGE.test(page.pathname)) return false;

    if (process.env.VERCEL === "1") {
      const deploymentDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
      return origin === siteConfig.url || (!!deploymentDomain && origin === `https://${deploymentDomain}`);
    }

    return page.protocol === request.nextUrl.protocol && page.host === headers.get("host");
  } catch {
    return false;
  }
}

async function sendVisitAlert(apiKey: string, from: string, windowStart: number) {
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-visit-${ALERT_INTERVAL_HOURS}h/${windowStart}`,
      },
      body: JSON.stringify({
        from,
        to: [process.env.VISIT_ALERT_TO?.trim() || siteConfig.email],
        subject: "Visita ao seu portfólio",
        text: `O portfólio recebeu pelo menos uma visita no intervalo de ${ALERT_INTERVAL_HOURS} horas iniciado em ${visitTime.format(windowStart)} (horário de Brasília).`,
      }),
    });

    if (!result.ok) {
      console.error("Visit alert provider returned status", result.status);
      return false;
    }

    return true;
  } catch {
    console.error("Visit alert provider request failed.");
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!isPortfolioVisit(request)) return reply(403);
  const length = request.headers.get("content-length");
  if ((length !== null && length !== "0") ||
    request.headers.has("transfer-encoding") || request.headers.has("content-type")) return reply(400);

  const agent = request.headers.get("user-agent");
  const purpose = request.headers.get("sec-purpose") ?? request.headers.get("purpose");
  if (!agent || AUTOMATED_AGENT.test(agent) || purpose?.includes("prefetch")) return reply(204);

  if (process.env.VISIT_ALERT_ENABLED?.trim() !== "true" ||
    (process.env.VERCEL === "1" && process.env.VERCEL_ENV !== "production")) return reply(204);

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.VISIT_ALERT_FROM?.trim();
  if (!apiKey || !from) {
    console.error("Visit alert is enabled but Resend is not configured.");
    return reply(503);
  }

  const now = Date.now();
  const windowStart = Math.floor(now / ALERT_INTERVAL_MS) * ALERT_INTERVAL_MS;
  const pending = currentAttempt;
  if (pending?.windowStart === windowStart && now < pending.retryAfter) {
    return reply(await pending.result ? 202 : 503);
  }

  const attempt = {
    windowStart,
    retryAfter: Infinity,
    result: sendVisitAlert(apiKey, from, windowStart),
  };
  currentAttempt = attempt;
  const accepted = await attempt.result;
  if (!accepted) attempt.retryAfter = Date.now() + RETRY_DELAY_MS;
  return reply(accepted ? 202 : 503);
}

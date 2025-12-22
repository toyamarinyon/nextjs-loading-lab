import { NextResponse } from "next/server";
import {
  getProxyConfig,
  PROXY_DELAY_COOKIE,
  PROXY_ENABLED_COOKIE,
} from "~/lib/config";

export async function GET() {
  return NextResponse.json(await getProxyConfig());
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<{
    isEnabled: boolean;
    delayMs: number;
  }>;

  const isEnabled = body.isEnabled === true;
  const delayMsRaw = typeof body.delayMs === "number" ? body.delayMs : 0;
  const delayMs = Number.isFinite(delayMsRaw)
    ? Math.max(0, Math.min(30_000, Math.floor(delayMsRaw)))
    : 0;

  const response = NextResponse.json({ ok: true });
  response.cookies.set(PROXY_ENABLED_COOKIE, isEnabled ? "1" : "0", {
    path: "/",
    sameSite: "lax",
  });
  response.cookies.set(PROXY_DELAY_COOKIE, String(delayMs), {
    path: "/",
    sameSite: "lax",
  });

  return response;
}

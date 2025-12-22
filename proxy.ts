import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { PROXY_DELAY_COOKIE, PROXY_ENABLED_COOKIE } from "./lib/config";

function clampInt(value: number, { min, max }: { min: number; max: number }) {
	return Math.max(min, Math.min(max, value));
}

async function sleep(ms: number) {
	if (ms <= 0) return;
	await new Promise<void>((resolve) => {
		setTimeout(() => resolve(), ms);
	});
}

export async function proxy(request: NextRequest) {
	// Keep the config panel responsive, even when proxy delay is high.
	if (request.nextUrl.pathname.startsWith("/api/config")) {
		return NextResponse.next();
	}

	const enabledCookie = request.cookies.get(PROXY_ENABLED_COOKIE)?.value;
	const isEnabled = enabledCookie === "1";
	if (!isEnabled) {
		return NextResponse.next();
	}

	const delayCookie = request.cookies.get(PROXY_DELAY_COOKIE)?.value;
	const delayMs = clampInt(Number.parseInt(delayCookie ?? "0", 10) || 0, {
		min: 0,
		max: 30_000,
	});

	if (delayMs > 0) {
		await sleep(delayMs);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

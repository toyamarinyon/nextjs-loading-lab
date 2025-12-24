/**
 * Next.js Proxy file convention (formerly `middleware`)
 *
 * @doc-version 16.1.1
 * @last-updated 2025-11-04
 *
 * Note:
 * - The `middleware.{js,ts}` file convention is deprecated in Next.js v16+ and has been renamed to
 *   `proxy.{js,ts}`.
 * - Place this file in the project root (or inside `src/`), at the same level as `app/` or `pages/`.
 * - The file must export a single Proxy function: either `export function proxy(...)` or a default export.
 * - Optionally export `export const config = { matcher: ... }` to scope where Proxy runs.
 *
 * Good to know:
 * - Proxy runs before routes are rendered; avoid relying on shared modules/globals.
 * - Pass information to the app via headers/cookies/rewrites/redirects/URL.
 *
 * Migration:
 * - `npx @next/codemod@canary middleware-to-proxy .`
 *
 * This repo:
 * - Uses Proxy to simulate "request delayed before render" and compare loading UX patterns.
 * - Delay is applied for the lab detail routes (scoped by `config.matcher` below).
 */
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
	// Scope Proxy execution to only the detail pages in this lab.
	matcher: [
		"/optimistic-transition/detail/:path*",
		"/loading/detail/:path*",
		"/streaming/detail/:path*",
	],
};

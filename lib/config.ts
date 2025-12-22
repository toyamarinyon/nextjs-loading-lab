import { cookies } from "next/headers";

export type ProxyConfig = {
	isEnabled: boolean;
	delayMs: number;
};

const DEFAULT_PROXY_CONFIG: ProxyConfig = {
	isEnabled: false,
	delayMs: 0,
};

export const PROXY_ENABLED_COOKIE = "proxy_enabled";
export const PROXY_DELAY_COOKIE = "proxy_delay_ms";

function clampInt(value: number, { min, max }: { min: number; max: number }) {
	return Math.max(min, Math.min(max, value));
}

function parseBooleanCookie(value: string | undefined) {
	if (value === "1") return true;
	if (value === "0") return false;
	return undefined;
}

function parseIntCookie(value: string | undefined) {
	if (!value) return undefined;
	const parsed = Number.parseInt(value, 10);
	if (!Number.isFinite(parsed)) return undefined;
	return parsed;
}

export async function getProxyConfig(): Promise<ProxyConfig> {
	const store = await cookies();
	const enabledRaw = store.get(PROXY_ENABLED_COOKIE)?.value;
	const delayRaw = store.get(PROXY_DELAY_COOKIE)?.value;

	const isEnabled =
		parseBooleanCookie(enabledRaw) ?? DEFAULT_PROXY_CONFIG.isEnabled;
	const delayMs = clampInt(
		parseIntCookie(delayRaw) ?? DEFAULT_PROXY_CONFIG.delayMs,
		{
			min: 0,
			max: 30_000,
		},
	);

	return { isEnabled, delayMs };
}

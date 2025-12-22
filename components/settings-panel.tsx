"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

type ProxyConfig = {
	isEnabled: boolean;
	delayMs: number;
};

async function fetchConfig(): Promise<ProxyConfig> {
	const res = await fetch("/api/config", { cache: "no-store" });
	if (!res.ok) {
		throw new Error("Failed to load config");
	}
	return (await res.json()) as ProxyConfig;
}

async function saveConfig(next: ProxyConfig) {
	const res = await fetch("/api/config", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(next),
	});
	if (!res.ok) {
		throw new Error("Failed to save config");
	}
}

export function SettingsPanel({ initial }: { initial: ProxyConfig }) {
	const router = useRouter();
	const [isEnabled, setIsEnabled] = useState(initial.isEnabled);
	const [delayMs, setDelayMs] = useState(initial.delayMs);
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const isDirty = useMemo(() => {
		return isEnabled !== initial.isEnabled || delayMs !== initial.delayMs;
	}, [delayMs, initial.delayMs, initial.isEnabled, isEnabled]);

	useEffect(() => {
		let cancelled = false;
		// Keep panel in sync if cookies are updated elsewhere.
		void (async () => {
			try {
				const fresh = await fetchConfig();
				if (cancelled) return;
				setIsEnabled(fresh.isEnabled);
				setDelayMs(fresh.delayMs);
			} catch {
				// ignore
			}
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	const onSave = useCallback(async () => {
		setIsSaving(true);
		setError(null);
		try {
			await saveConfig({ isEnabled, delayMs });
			router.refresh();
		} catch (e) {
			setError(e instanceof Error ? e.message : "Failed to save");
		} finally {
			setIsSaving(false);
		}
	}, [delayMs, isEnabled, router]);

	return (
		<section className="rounded-xl border border-white/10 bg-white/5 p-4">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="text-sm font-semibold text-white">Proxy (middleware)</p>
					<p className="mt-1 text-xs text-white/60">
						Delays the request before Next.js can render{" "}
						<code>loading.tsx</code> or stream.
					</p>
				</div>
				<span
					className={[
						"shrink-0 rounded-full px-2 py-0.5 text-xs",
						isEnabled
							? "bg-emerald-500/15 text-emerald-200"
							: "bg-white/10 text-white/70",
					].join(" ")}
				>
					{isEnabled ? "enabled" : "disabled"}
				</span>
			</div>

			<div className="mt-4 space-y-3">
				<label className="flex items-center justify-between gap-3 text-sm text-white/80">
					<span>Enable proxy</span>
					<input
						type="checkbox"
						checked={isEnabled}
						onChange={(e) => setIsEnabled(e.target.checked)}
						className="h-4 w-4 accent-white"
					/>
				</label>

				<div className="space-y-1">
					<div className="flex items-center justify-between gap-3">
						<span className="text-sm text-white/80">Proxy delay</span>
						<span className="text-xs tabular-nums text-white/60">
							{delayMs} ms
						</span>
					</div>
					<input
						type="range"
						min={0}
						max={5000}
						step={100}
						value={delayMs}
						onChange={(e) => setDelayMs(Number(e.target.value))}
						className="w-full"
					/>
					<div className="flex items-center gap-2">
						<input
							type="number"
							min={0}
							max={30000}
							step={100}
							value={delayMs}
							onChange={(e) => setDelayMs(Number(e.target.value))}
							className="w-28 rounded-lg border border-white/10 bg-black/30 px-2 py-1 text-sm text-white outline-none focus:border-white/20"
						/>
						<span className="text-xs text-white/60">ms (0–30000)</span>
					</div>
				</div>

				{error ? (
					<p className="text-xs text-red-200/80">{error}</p>
				) : isDirty ? (
					<p className="text-xs text-white/50">
						Unsaved changes (refresh after save).
					</p>
				) : (
					<p className="text-xs text-white/50">Saved.</p>
				)}

				<button
					type="button"
					onClick={() => void onSave()}
					disabled={isSaving}
					className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-white px-3 py-2 text-sm font-semibold text-black disabled:opacity-60"
				>
					{isSaving ? "Saving…" : "Save"}
				</button>
			</div>
		</section>
	);
}

"use client";

import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DEFAULT_TASK as DEFAULT_DETAIL_TASK } from "~/components/detail-view";
import type { DemoMode } from "~/components/mode";
import { getModeLabel } from "~/components/mode";
import { useOverlay } from "~/components/overlay";
import { TaskShell, type TaskViewModel } from "~/components/task-ui";

const DEFAULT_TASK: TaskViewModel = {
  title: "Wikipedia Summary",
  description:
    "Search a topic and open its summary page.",
  runId: "run_demo_123",
};

const EXAMPLE_KEYWORDS: Record<"en" | "ja", string[]> = {
  en: ["Toyama", "Next.js", "Sushi", "Mount Fuji", "React"],
  ja: ["富山", "Next.js", "寿司", "富士山", "立山連峰"],
};

export function EntranceView({ mode }: { mode: DemoMode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { show } = useOverlay();
  const modeLabel = useMemo(() => getModeLabel(mode), [mode]);
  const [text, setText] = useState("");
  const [lang, setLang] = useState<"en" | "ja">("en");
  const [isTouched, setIsTouched] = useState(false);
  const examples = useMemo(() => EXAMPLE_KEYWORDS[lang], [lang]);

  useEffect(() => {
    const nextText = searchParams.get("text") ?? "";
    const nextLang = searchParams.get("lang") === "ja" ? "ja" : "en";
    setText(nextText);
    setLang(nextLang);
    setIsTouched(false);
  }, [searchParams]);

  const detailHref = useMemo(() => {
    const params = new URLSearchParams();
    if (text.trim().length > 0) params.set("text", text);
    params.set("lang", lang);
    const suffix = params.size > 0 ? `?${params.toString()}` : "";
    return `/${mode}/detail${suffix}`;
  }, [mode, text, lang]);

  const canSubmit = text.trim().length > 0;

  return (
    <TaskShell modeLabel={modeLabel} stageLabel="Entrance">
      <div className="space-y-4">
        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs text-white/60">Wikipedia Summary</p>
              <h2 className="mt-1 text-base font-semibold text-white">
                Search a topic
              </h2>
              <p className="mt-1 text-sm text-white/60">
                Enter a keyword and open the summary page. The UI is identical
                across modes—only the navigation/rendering strategy differs.
              </p>
            </div>
            <div className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/60">
              <span className="font-semibold text-white/70">mode:</span>{" "}
              {modeLabel}
            </div>
          </div>

          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setIsTouched(true);
              if (!canSubmit) return;
              if (mode === "overlay") {
                show({ task: DEFAULT_DETAIL_TASK });
              }
              router.push(detailHref);
            }}
          >
            <div className="space-y-2">
              <div className="flex items-end justify-between gap-3">
                <label
                  className="block text-xs font-medium text-white/70"
                  htmlFor="keyword"
                >
                  Keyword
                </label>
                <button
                  type="button"
                  className="text-xs text-white/50 underline decoration-white/20 underline-offset-4 hover:text-white/70"
                  onClick={() => {
                    setText("");
                    setIsTouched(false);
                  }}
                >
                  Clear
                </button>
              </div>
              <input
                id="keyword"
                className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-white/20"
                placeholder="e.g. Toyama, Next.js, Sushi…"
                value={text}
                onChange={(e) => setText(e.target.value)}
                autoComplete="off"
              />
              {isTouched && !canSubmit ? (
                <p className="text-xs text-red-200/80">
                  Please enter a keyword.
                </p>
              ) : (
                <p className="text-xs text-white/50">
                  Tip: try a proper noun (city, mountain, framework…).
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs text-white/50">Examples:</p>
              {examples.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70 hover:bg-white/10"
                  onClick={() => setText(kw)}
                >
                  {kw}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label
                className="text-xs font-medium text-white/70"
                htmlFor="lang"
              >
                Wikipedia language
              </label>
              <select
                id="lang"
                className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-white/20"
                value={lang}
                onChange={(e) => setLang(e.target.value as "en" | "ja")}
              >
                <option value="en">English</option>
                <option value="ja">Japanese</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={!canSubmit}
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black disabled:opacity-50"
              >
                Open summary
              </button>
              <p className="text-xs text-white/50">
                Lab tip: enable proxy + set 2000–3000ms delay to feel the
                difference.
              </p>
            </div>
          </form>
        </div>
      </div>
    </TaskShell>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { DEFAULT_TASK as DEFAULT_DETAIL_TASK } from "~/components/detail-view";
import type { DemoMode } from "~/components/mode";
import { getModeLabel } from "~/components/mode";
import { useOverlay } from "~/components/overlay";
import {
  TaskHeader,
  TaskShell,
  type TaskViewModel,
} from "~/components/task-ui";

const DEFAULT_TASK: TaskViewModel = {
  title: "Generate weekly report",
  description:
    "Type some text and navigate to detail. Watch what appears first.",
  runId: "run_demo_123",
};

export function EntranceView({ mode }: { mode: DemoMode }) {
  const router = useRouter();
  const { show } = useOverlay();
  const modeLabel = useMemo(() => getModeLabel(mode), [mode]);
  const [text, setText] = useState("");

  const detailHref = useMemo(() => {
    const params = new URLSearchParams();
    if (text.trim().length > 0) params.set("text", text);
    const suffix = params.size > 0 ? `?${params.toString()}` : "";
    return `/${mode}/detail${suffix}`;
  }, [mode, text]);

  return (
    <TaskShell modeLabel={modeLabel} stageLabel="Entrance">
      <div className="space-y-4">
        <TaskHeader task={DEFAULT_TASK} />

        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-white/70">
            Action: navigate to detail. The UI below is intentionally identical
            across modes.
          </p>
          <div className="mt-4 space-y-3">
            <label className="block text-xs font-medium text-white/70">
              Your text
            </label>
            <textarea
              className="w-full rounded-lg border border-white/10 bg-black/30 p-3 text-sm text-white placeholder:text-white/30"
              rows={4}
              placeholder="Type something…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black"
                onClick={() => {
                  if (mode === "overlay") {
                    show({
                      task: DEFAULT_DETAIL_TASK,
                    });
                  }
                  router.push(detailHref);
                }}
              >
                Entrance → Detail
              </button>
              <p className="text-xs text-white/50">
                Tip: enable proxy + set 2000ms delay to feel the difference.
              </p>
            </div>
          </div>
        </div>
      </div>
    </TaskShell>
  );
}

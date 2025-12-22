"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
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
    "Create a task and navigate to detail. Watch what appears first.",
  runId: "run_demo_123",
};

export function EntranceView({ mode }: { mode: DemoMode }) {
  const router = useRouter();
  const { show } = useOverlay();
  const modeLabel = useMemo(() => getModeLabel(mode), [mode]);

  const detailHref = `/${mode}/detail`;

  return (
    <TaskShell modeLabel={modeLabel} stageLabel="Entrance">
      <div className="space-y-4">
        <TaskHeader task={DEFAULT_TASK} />

        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-white/70">
            Action: navigate to detail. The UI below is intentionally identical
            across modes.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {mode === "overlay" ? (
              <button
                type="button"
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black"
                onClick={() => {
                  show({
                    task: DEFAULT_DETAIL_TASK,
                  });
                  router.push(detailHref);
                }}
              >
                Entrance → Detail
              </button>
            ) : (
              <Link
                href={detailHref}
                className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black"
              >
                Entrance → Detail
              </Link>
            )}
            <p className="text-xs text-white/50">
              Tip: enable proxy + set 2000ms delay to feel the difference.
            </p>
          </div>
        </div>
      </div>
    </TaskShell>
  );
}

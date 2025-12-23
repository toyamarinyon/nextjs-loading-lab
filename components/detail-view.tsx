import { Suspense } from "react";
import type { DemoMode } from "~/components/mode";
import { getModeLabel } from "~/components/mode";
import {
  BackLink,
  TaskHeader,
  TaskSection,
  TaskSectionSkeleton,
  TaskSections,
  TaskShell,
  type TaskViewModel,
} from "~/components/task-ui";
import { sleep } from "~/lib/sleep";

export const DETAIL_SERVER_DELAY_MS = 1400;

export const DEFAULT_TASK: TaskViewModel = {
  title: "Generate weekly report",
  description: "This is the exact same detail UI across modes.",
  runId: "run_demo_123",
};

export async function DetailView({
  mode,
  inputText,
}: { mode: DemoMode; inputText?: string }) {
  const modeLabel = getModeLabel(mode);

  // For overlay & loading, the whole page is delayed the same way.
  if (mode !== "streaming") {
    await sleep(DETAIL_SERVER_DELAY_MS);
  }

  return (
    <TaskShell modeLabel={modeLabel} stageLabel="Detail">
      <div className="space-y-4">
        <TaskHeader task={DEFAULT_TASK} />

        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-white/70">Text from Entrance:</p>
          <textarea
            className="mt-3 w-full rounded-lg border border-white/10 bg-black/30 p-3 text-sm text-white"
            rows={4}
            readOnly
            defaultValue={inputText ?? ""}
            placeholder="(no text provided)"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-white/70">
            Detail content is server-delayed by{" "}
            <span className="font-semibold text-white">
              {DETAIL_SERVER_DELAY_MS}ms
            </span>
            . Only the rendering strategy differs by mode.
          </p>
        </div>

        {mode === "streaming" ? (
          <TaskSections
            showSectionA={
              <Suspense fallback={<TaskSectionSkeleton title="Section A" />}>
                <SectionA />
              </Suspense>
            }
            showSectionB={
              <Suspense fallback={<TaskSectionSkeleton title="Section B" />}>
                <SectionB />
              </Suspense>
            }
          />
        ) : (
          <TaskSections
            showSectionA={
              <TaskSection
                title="Section A"
                body="Rendered after full server delay."
                accent="emerald"
              />
            }
            showSectionB={
              <TaskSection
                title="Section B"
                body="Rendered after full server delay."
                accent="blue"
              />
            }
          />
        )}

        <BackLink href={`/${mode}`} />
      </div>
    </TaskShell>
  );
}

async function SectionA() {
  await sleep(900);
  return (
    <TaskSection
      title="Section A"
      body="Streamed after 900ms."
      accent="emerald"
    />
  );
}

async function SectionB() {
  await sleep(1900);
  return (
    <TaskSection
      title="Section B"
      body="Streamed after 1900ms."
      accent="blue"
    />
  );
}

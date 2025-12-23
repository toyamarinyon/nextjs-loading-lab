import { getModeLabel } from "~/components/mode";
import {
  TaskSectionSkeleton,
  TaskSections,
  TaskShell,
} from "~/components/task-ui";

export default function Loading() {
  return (
    <TaskShell
      modeLabel={getModeLabel("loading")}
      stageLabel="Detail"
      subhead="Your query → result"
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <p className="text-sm text-white/70">
            You should see this while navigating… unless proxy/middleware blocks
            the request before Next.js can render <code>loading.tsx</code>.
          </p>
        </div>
        <TaskSections
          showSectionA={<TaskSectionSkeleton title="Section A" />}
          showSectionB={<TaskSectionSkeleton title="Section B" />}
        />
      </div>
    </TaskShell>
  );
}

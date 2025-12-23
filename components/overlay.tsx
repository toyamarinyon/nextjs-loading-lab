"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DETAIL_SERVER_DELAY_MS } from "~/components/detail-view";
import { getModeLabel } from "~/components/mode";
import {
  TaskHeader,
  TaskSectionSkeleton,
  TaskSections,
  TaskShell,
  type TaskViewModel,
} from "~/components/task-ui";

type OverlayState =
  | {
      isVisible: false;
    }
  | {
      isVisible: true;
      task: TaskViewModel;
    };

type OverlayContextValue = {
  state: OverlayState;
  show: (payload: { task: TaskViewModel }) => void;
  hide: () => void;
};

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OverlayState>({ isVisible: false });

  const show = useCallback((payload: { task: TaskViewModel }) => {
    setState({
      isVisible: true,
      task: payload.task,
    });
  }, []);

  const hide = useCallback(() => {
    setState({ isVisible: false });
  }, []);

  const value = useMemo(() => ({ state, show, hide }), [hide, show, state]);

  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  );
}

export function useOverlay() {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    throw new Error("useOverlay must be used within OverlayProvider");
  }
  return ctx;
}

export function OverlayRoot() {
  const { state } = useOverlay();
  if (!state.isVisible) return null;

  return (
    <div className="absolute inset-0 z-50 bg-[#070b12]">
      <TaskShell
        modeLabel={getModeLabel("overlay")}
        stageLabel="Detail"
        subhead="Your query → result"
      >
        <div className="space-y-4">
          <TaskHeader task={state.task} />

          <div className="rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="text-sm text-white/70">
              Detail content is server-delayed by{" "}
              <span className="font-semibold text-white">
                {DETAIL_SERVER_DELAY_MS}ms
              </span>
              . Only the rendering strategy differs by mode.
            </p>
          </div>

          <TaskSections
            showSectionA={<TaskSectionSkeleton title="Section A" />}
            showSectionB={<TaskSectionSkeleton title="Section B" />}
          />
        </div>
      </TaskShell>
    </div>
  );
}

export function OverlayReset() {
  const { hide } = useOverlay();
  useEffect(() => {
    hide();
  }, [hide]);
  return null;
}

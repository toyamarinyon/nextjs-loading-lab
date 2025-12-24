"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getModeLabel } from "~/components/mode";
import {
  TaskSectionSkeleton,
  TaskShell,
} from "~/components/task-ui";

type OverlayState =
  | {
      isVisible: false;
    }
  | {
      isVisible: true;
      query: string;
    };

type OverlayContextValue = {
  state: OverlayState;
  show: (query: string) => void;
  hide: () => void;
};

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OverlayState>({ isVisible: false });

  const show = useCallback((query: string) => {
    setState({
      isVisible: true,
      query,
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

  const query = state.query.trim();
  const subheadQuery =
    query.length > 60 ? `${query.slice(0, 57)}…` : query || "result";

  return (
    <div className="absolute inset-0 z-50 bg-[#070b12]">
      <TaskShell
        modeLabel={getModeLabel("overlay")}
        stageLabel="Detail"
        subhead={`Your query → ${subheadQuery}`}
      >
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="text-sm text-white/70">
              Fetching Wikipedia live (no artificial delay). This optimistic
              transition UI appears immediately on click to provide feedback even
              if navigation is slow. For a deterministic demo, enable{" "}
              <span className="font-semibold text-white">Proxy</span> and add a
              request delay in the left panel.
            </p>
          </div>

          <TaskSectionSkeleton title="Wikipedia" />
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

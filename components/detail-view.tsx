import { Suspense } from "react";
import type { DemoMode } from "~/components/mode";
import { getModeLabel } from "~/components/mode";
import {
  BackLink,
  TaskSection,
  TaskSectionSkeleton,
  TaskSections,
  TaskShell,
  type TaskViewModel,
} from "~/components/task-ui";
import { sleep } from "~/lib/sleep";

export const DETAIL_SERVER_DELAY_MS = 1400;

export const DEFAULT_TASK: TaskViewModel = {
  title: "Wikipedia Summary",
  description: "Loading the result page…",
  runId: "run_demo_123",
};

type WikiLang = "en" | "ja";

type WikipediaSummary = {
  title?: string;
  description?: string;
  extract?: string;
  content_urls?: { desktop?: { page?: string } };
  thumbnail?: { source?: string; width?: number; height?: number };
};

function normalizeWikiLang(input: unknown): WikiLang {
  return input === "ja" ? "ja" : "en";
}

async function fetchWikipediaSummary({
  query,
  lang,
}: {
  query: string;
  lang: WikiLang;
}): Promise<
  | { ok: true; data: WikipediaSummary }
  | { ok: false; status: number; message: string }
> {
  const trimmed = query.trim();
  if (!trimmed) {
    return { ok: false, status: 400, message: "Empty query." };
  }

  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    trimmed,
  )}`;

  const res = await fetch(url, {
    // Demo: always fetch fresh so users feel the request each time.
    cache: "no-store",
    headers: { accept: "application/json" },
  });

  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      message: res.status === 404 ? "Not found." : "Request failed.",
    };
  }

  const data = (await res.json()) as WikipediaSummary;
  return { ok: true, data };
}

function WikipediaCardSkeleton({ lang }: { lang: WikiLang }) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-white/50">Fetching from Wikipedia ({lang})…</p>
      <div className="h-4 w-3/5 rounded bg-white/5 shimmer" />
      <div className="h-4 w-4/5 rounded bg-white/5 shimmer" />
      <div className="h-4 w-2/3 rounded bg-white/5 shimmer" />
    </div>
  );
}

async function WikipediaCard({
  query,
  lang,
}: {
  query: string;
  lang: WikiLang;
}) {
  const result = await fetchWikipediaSummary({ query, lang });

  return (
    <div className="space-y-3">
      {!result.ok ? (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-white">Couldn’t load</p>
          <p className="text-sm text-white/60">
            {result.status}: {result.message}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            {result.data.thumbnail?.source ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={result.data.thumbnail.source}
                alt=""
                className="h-10 w-10 rounded object-cover"
              />
            ) : null}

            <div>
              <p className="text-sm font-semibold text-white">
                {result.data.title ?? query}
              </p>
              {result.data.description ? (
                <p className="text-xs text-white/60">
                  {result.data.description}
                </p>
              ) : null}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-white/70">
            {result.data.extract ?? "(no extract)"}
          </p>

          {result.data.content_urls?.desktop?.page ? (
            <a
              className="inline-block text-xs text-white/60 underline decoration-white/20 underline-offset-4 hover:text-white/80"
              href={result.data.content_urls.desktop.page}
              target="_blank"
              rel="noreferrer"
            >
              Open on Wikipedia →
            </a>
          ) : null}
        </div>
      )}
    </div>
  );
}

export async function DetailView({
  mode,
  inputText,
  wikiLang,
}: {
  mode: DemoMode;
  inputText?: string;
  wikiLang?: string;
}) {
  const modeLabel = getModeLabel(mode);
  const query = (inputText ?? "").trim();
  const subheadQuery =
    query.length > 60 ? `${query.slice(0, 57)}…` : query || "result";
  const lang = normalizeWikiLang(wikiLang);
  const entranceHref = `/${mode}?text=${encodeURIComponent(
    inputText ?? "",
  )}&lang=${encodeURIComponent(lang)}`;

  // For overlay & loading, the whole page is delayed the same way.
  if (mode !== "streaming") {
    await sleep(DETAIL_SERVER_DELAY_MS);
  }

  return (
    <TaskShell
      modeLabel={modeLabel}
      stageLabel="Detail"
      subhead={`Your query → ${subheadQuery}`}
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-white">Wikipedia</p>
            <div className="flex items-center gap-3 text-xs text-white/50">
              <span>
                lang:{" "}
                <span className="font-semibold text-white/70">{lang}</span>
              </span>
              <a
                className="shrink-0 underline decoration-white/20 underline-offset-4 hover:text-white/70"
                href={entranceHref}
              >
                edit →
              </a>
            </div>
          </div>
          <div className="mt-3">
            {query ? (
              mode === "streaming" ? (
                <Suspense fallback={<WikipediaCardSkeleton lang={lang} />}>
                  <WikipediaCard query={query} lang={lang} />
                </Suspense>
              ) : (
                <WikipediaCard query={query} lang={lang} />
              )
            ) : (
              <p className="text-sm text-white/60">
                Enter a keyword on Entrance to see a summary here.
              </p>
            )}
          </div>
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

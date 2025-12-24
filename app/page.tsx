import Link from "next/link";
import { getProxyConfig } from "~/lib/config";

export default async function Page() {
  const proxy = await getProxyConfig();

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold">What this app demonstrates</h2>
        <p className="mt-2 text-sm text-white/60">
          Next.js provides <code>loading.tsx</code> and streaming, but a request
          proxy/middleware can block them from showing. This lab helps you feel
          the difference by hand.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-white/60">Current proxy:</span>
          <span
            className={[
              "rounded-full px-2 py-0.5",
              proxy.isEnabled
                ? "bg-emerald-500/15 text-emerald-200"
                : "bg-white/10 text-white/70",
            ].join(" ")}
          >
            {proxy.isEnabled ? `enabled (${proxy.delayMs}ms)` : "disabled"}
          </span>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card
          title="Optimistic Transition (your pattern)"
          body="Shows a task-like UI immediately on click, without waiting for navigation."
          href="/optimistic-transition"
        />
        <Card
          title="loading.tsx"
          body="Relies on route-level loading UI. Breaks when proxy/middleware is slow."
          href="/loading"
        />
        <Card
          title="Streaming"
          body="Uses Suspense to stream parts of the detail page. Also blocked by slow proxy."
          href="/streaming"
        />
      </section>
    </div>
  );
}

function Card({
  title,
  body,
  href,
}: {
  title: string;
  body: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/8"
    >
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm text-white/60">{body}</p>
      <p className="mt-4 text-xs text-white/50">Open →</p>
    </Link>
  );
}

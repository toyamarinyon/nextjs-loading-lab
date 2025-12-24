import type { Metadata } from "next";
import { OverlayProvider, OverlayRoot } from "~/components/overlay";
import { SettingsPanel } from "~/components/settings-panel";
import { SidebarLink } from "~/components/sidebar-link";
import { getProxyConfig } from "~/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Loading Lab",
  description:
    "Compare overlay vs loading.tsx vs streaming, with proxy (middleware) delay.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const proxyConfig = await getProxyConfig();

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#070b12] text-white">
        <OverlayProvider>
          <div className="min-h-screen">
            <header className="border-b border-white/10 bg-black/20">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <div>
                  <p className="text-xs text-white/60">Next.js Loading Lab</p>
                  <h1 className="text-base font-semibold">
                    Proxy (middleware) vs Loading vs Streaming
                  </h1>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-white/60">proxy:</span>
                  <span
                    className={[
                      "rounded-full px-2 py-0.5",
                      proxyConfig.isEnabled
                        ? "bg-emerald-500/15 text-emerald-200"
                        : "bg-white/10 text-white/70",
                    ].join(" ")}
                  >
                    {proxyConfig.isEnabled
                      ? `enabled (${proxyConfig.delayMs}ms)`
                      : "disabled"}
                  </span>
                </div>
              </div>
            </header>

            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-6 md:grid-cols-[320px_1fr]">
              <aside className="space-y-4">
                <nav className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="px-3 pb-2 text-xs font-semibold text-white/60">
                    Demos
                  </p>
                  <div className="space-y-1">
                    <SidebarLink href="/">Home</SidebarLink>
                    <SidebarLink href="/loading">loading.tsx</SidebarLink>
                    <SidebarLink href="/streaming">Streaming</SidebarLink>
                    <SidebarLink href="/optimistic-transition">
                      Optimistic Transition
                    </SidebarLink>
                  </div>
                </nav>

                <SettingsPanel initial={proxyConfig} />

                <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-white/60">
                  <p className="font-semibold text-white/70">How to observe</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    <li>Set proxy delay to 1500–3000ms.</li>
                    <li>
                      Navigate from Entrance → Detail and watch if feedback
                      appears immediately.
                    </li>
                    <li>
                      Toggle proxy off: loading/streaming should feel much
                      smoother.
                    </li>
                  </ul>
                </div>
              </aside>

              <main className="relative">
                {children}
                <OverlayRoot />
              </main>
            </div>
          </div>
        </OverlayProvider>
      </body>
    </html>
  );
}

import Link from "next/link";

export type TaskViewModel = {
	title: string;
	description: string;
	runId: string;
};

export function TaskShell({
	modeLabel,
	stageLabel,
	subhead,
	children,
}: {
	modeLabel: string;
	stageLabel: "Entrance" | "Detail";
	subhead?: string;
	children: React.ReactNode;
}) {
	return (
		<div className="rounded-2xl border border-white/10 bg-white/5 p-6">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="text-xs text-white/60">{stageLabel}</p>
					<p className="mt-1 text-sm font-semibold text-white">
						Wikipedia Summary Viewer
					</p>
					{subhead ? (
						<p className="mt-1 text-xs text-white/60">{subhead}</p>
					) : null}
				</div>
				<span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
					{modeLabel}
				</span>
			</div>
			<div className="mt-6">{children}</div>
		</div>
	);
}

export function TaskHeader({ task }: { task: TaskViewModel }) {
	return (
		<div className="rounded-xl border border-white/10 bg-black/20 p-4">
			<p className="text-xs text-white/60">Task</p>
			<h2 className="mt-2 text-lg font-semibold text-white">{task.title}</h2>
			<p className="mt-1 text-sm text-white/60">{task.description}</p>
			<div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/60">
				<span className="rounded-md bg-white/5 px-2 py-1">
					runId: {task.runId}
				</span>
			</div>
		</div>
	);
}

export function TaskSections({
	showSectionA,
	showSectionB,
}: {
	showSectionA: React.ReactNode;
	showSectionB: React.ReactNode;
}) {
	return (
		<div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
			{showSectionA}
			{showSectionB}
		</div>
	);
}

export function TaskSection({
	title,
	body,
	accent = "emerald",
}: {
	title: string;
	body: string;
	accent?: "emerald" | "blue";
}) {
	const accentClass =
		accent === "emerald" ? "bg-emerald-500/30" : "bg-sky-500/30";
	return (
		<div className="rounded-xl border border-white/10 bg-black/20 p-4">
			<p className="text-sm font-semibold text-white">{title}</p>
			<p className="mt-2 text-sm text-white/60">{body}</p>
			<div className={`mt-4 h-2 w-24 rounded ${accentClass}`} />
		</div>
	);
}

export function TaskSectionSkeleton({ title }: { title: string }) {
	return (
		<div className="rounded-xl border border-white/10 bg-black/20 p-4">
			<p className="text-sm font-semibold text-white/70">{title}</p>
			<div className="mt-3 space-y-2">
				<div className="h-4 w-4/5 rounded bg-white/5 shimmer" />
				<div className="h-4 w-3/5 rounded bg-white/5 shimmer" />
				<div className="h-4 w-2/3 rounded bg-white/5 shimmer" />
			</div>
		</div>
	);
}

export function BackLink({ href }: { href: string }) {
	return (
		<div className="mt-6">
			<Link
				href={href}
				className="rounded-lg bg-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/15"
			>
				Back to Entrance
			</Link>
		</div>
	);
}

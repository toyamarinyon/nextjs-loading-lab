export type DemoMode = "overlay" | "loading" | "streaming";

export function getModeLabel(mode: DemoMode) {
	switch (mode) {
		case "overlay":
			return "Optimistic Transition";
		case "loading":
			return "loading.tsx";
		case "streaming":
			return "Streaming";
		default: {
			const _exhaustive: never = mode;
			return _exhaustive;
		}
	}
}

export function getModeRouteSegment(mode: DemoMode) {
	switch (mode) {
		case "overlay":
			return "optimistic-transition";
		case "loading":
			return "loading";
		case "streaming":
			return "streaming";
		default: {
			const _exhaustive: never = mode;
			return _exhaustive;
		}
	}
}

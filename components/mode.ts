export type DemoMode = "overlay" | "loading" | "streaming";

export function getModeLabel(mode: DemoMode) {
	switch (mode) {
		case "overlay":
			return "Overlay";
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

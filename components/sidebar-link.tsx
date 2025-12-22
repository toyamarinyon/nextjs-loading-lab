"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	const pathname = usePathname();
	const isActive = pathname === href || pathname.startsWith(`${href}/`);

	return (
		<Link
			href={href}
			className={[
				"block rounded-lg px-3 py-2 text-sm transition-colors",
				isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5",
			].join(" ")}
		>
			{children}
		</Link>
	);
}

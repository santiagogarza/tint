import type { ReactNode } from "react";

export function Card({
	children,
	className = "",
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			className={`border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-sm ${className}`}
			style={{ borderRadius: "var(--radius-card)" }}
		>
			{children}
		</div>
	);
}

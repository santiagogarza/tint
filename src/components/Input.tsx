import type { InputHTMLAttributes } from "react";

export function Input({
	className = "",
	...props
}: InputHTMLAttributes<HTMLInputElement>) {
	return (
		<input
			className={`w-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none transition-shadow placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-400)] focus:ring-2 focus:ring-[var(--accent-200)] ${className}`}
			style={{ borderRadius: "var(--radius-input)" }}
			{...props}
		/>
	);
}

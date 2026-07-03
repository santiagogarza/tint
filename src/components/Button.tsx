import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
	variant = "primary",
	className = "",
	...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
	const styles: Record<Variant, string> = {
		primary:
			"bg-[var(--accent-500)] text-white hover:bg-[var(--accent-600)] disabled:opacity-50",
		secondary:
			"border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:bg-[var(--gray-100)]",
		ghost: "text-[var(--text-secondary)] hover:bg-[var(--gray-100)] hover:text-[var(--text-primary)]",
	};

	return (
		<button
			type="button"
			className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${styles[variant]} ${className}`}
			style={{ borderRadius: "var(--radius-button)" }}
			{...props}
		/>
	);
}

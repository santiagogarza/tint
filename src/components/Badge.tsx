export function Badge({
	children,
	tone = "neutral",
}: {
	children: React.ReactNode;
	tone?: "neutral" | "accent";
}) {
	const toneClass =
		tone === "accent"
			? "bg-[var(--accent-100)] text-[var(--accent-700)]"
			: "bg-[var(--gray-100)] text-[var(--gray-700)]";

	return (
		<span
			className={`inline-flex items-center px-2 py-0.5 text-xs font-medium ${toneClass}`}
			style={{ borderRadius: "999px" }}
		>
			{children}
		</span>
	);
}

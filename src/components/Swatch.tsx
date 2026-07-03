export function Swatch({ color, label }: { color: string; label: string }) {
	return (
		<div className="flex flex-col items-center gap-1">
			<div
				className="h-10 w-10 border border-black/5 shadow-sm"
				style={{ background: color, borderRadius: "8px" }}
				title={label}
			/>
			<span className="text-[10px] text-[var(--text-secondary)]">{label}</span>
		</div>
	);
}

export function SwatchRow({ colors }: { colors: Array<{ color: string; label: string }> }) {
	return (
		<div className="flex flex-wrap gap-3">
			{colors.map((item) => (
				<Swatch key={item.label} color={item.color} label={item.label} />
			))}
		</div>
	);
}

import { Link, useLocation } from "react-router-dom";

const NAV = [
	{ to: "/", label: "Generate" },
	{ to: "/gallery", label: "Gallery" },
	{ to: "/remix", label: "Remix" },
	{ to: "/export", label: "Export" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
	const location = useLocation();

	return (
		<div className="min-h-screen bg-[var(--surface)]">
			<header className="border-b border-[var(--border)] bg-[var(--surface-elevated)]">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
					<div className="flex items-center gap-3">
						<div
							className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-button)] font-display text-sm font-semibold text-white"
							style={{ background: "var(--accent-500)" }}
						>
							T
						</div>
						<div>
							<p className="font-display text-lg font-semibold tracking-tight">Tint</p>
							<p className="text-xs text-[var(--text-secondary)]">Theme studio</p>
						</div>
					</div>
					<nav className="flex items-center gap-1">
						{NAV.map((item) => {
							const active = location.pathname === item.to;
							return (
								<Link
									key={item.to}
									to={item.to}
									className={`rounded-[var(--radius-button)] px-3 py-2 text-sm transition-colors ${
										active
											? "bg-[var(--accent-100)] font-medium text-[var(--accent-700)]"
											: "text-[var(--text-secondary)] hover:bg-[var(--gray-100)] hover:text-[var(--text-primary)]"
									}`}
								>
									{item.label}
								</Link>
							);
						})}
					</nav>
				</div>
			</header>
			<main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
		</div>
	);
}

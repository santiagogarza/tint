import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { ThemeProvider } from "./context/ThemeContext";
import { ExportPage } from "./pages/ExportPage";
import { GalleryPage } from "./pages/GalleryPage";
import { GeneratePage } from "./pages/GeneratePage";
import { RemixStudioPage } from "./pages/RemixStudioPage";

export default function App() {
	return (
		<ThemeProvider>
			<AppShell>
				<Routes>
					<Route path="/" element={<GeneratePage />} />
					<Route path="/gallery" element={<GalleryPage />} />
					<Route path="/export" element={<ExportPage />} />
					<Route path="/remix" element={<RemixStudioPage />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</AppShell>
		</ThemeProvider>
	);
}

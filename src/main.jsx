import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import "@mantine/core/styles.css";
import { createTheme, MantineProvider } from "@mantine/core";
import App from "./App.jsx";

const theme = createTheme({
	// Menggunakan font system untuk performa lebih baik
	fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',

	// Breakpoints untuk responsive design
	breakpoints: {
		xs: "36em",
		sm: "48em",
		md: "62em",
		lg: "75em",
		xl: "88em",
	},

	// Primary color sesuai dengan header
	primaryColor: "cyan",

	// Custom colors
	colors: {
		cyan: [
			"#e0f9fa",
			"#b3f0f1",
			"#80e6e8",
			"#4ddcdf",
			"#26d3d6",
			"#00c9cd",
			"#00bdc1",
			"#4BA3A8",
			"#00918f",
			"#006d6a",
		],
	},

	// Default radius
	defaultRadius: "md",
});

createRoot(document.getElementById("root")).render(
	<Router>
		<MantineProvider theme={theme}>
			<App />
		</MantineProvider>
	</Router>
);

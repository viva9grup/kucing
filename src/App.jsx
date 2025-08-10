import { Routes, Route } from "react-router-dom";
import Layouts from "./pages/Layouts";

function App() {
	return (
		<Routes>
			<Route path="/" element={<Layouts />} exact />
		</Routes>
	);
}

export default App;

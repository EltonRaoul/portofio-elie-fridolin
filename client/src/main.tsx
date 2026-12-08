import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./reference-fidelity.css";

// Site 100 % statique : aucun backend, aucune base de données, aucune API.
createRoot(document.getElementById("root")!).render(<App />);

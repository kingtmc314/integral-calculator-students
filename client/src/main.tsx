import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// The active calculator routes run entirely in the browser.
createRoot(document.getElementById("root")!).render(<App />);

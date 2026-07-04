import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Global CSS
import "./index.css";

// Language Context Provider
import { LanguageProvider } from "./contexts/LanguageContext";

// ADD THIS
import { HelmetProvider } from "react-helmet-async";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </HelmetProvider>
  </React.StrictMode>
);
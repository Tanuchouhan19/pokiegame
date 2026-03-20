import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { PokeProvider } from "./Context/PokeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PokeProvider>
      <App />
    </PokeProvider>
      
   
  </StrictMode>
);

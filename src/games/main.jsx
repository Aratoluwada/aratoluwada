import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "../styles/tokens.css";
import "../styles/base.css";
import "./games.css";
import Games from "./Games.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Games />
  </StrictMode>
);

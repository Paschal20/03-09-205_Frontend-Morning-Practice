import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { CounterStore } from "./Store/Store.ts";

createRoot(document.getElementById("root")!).render(
  <Provider store={CounterStore}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>
);

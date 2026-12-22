import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css";
createRoot(document.getElementById("root")!).render(
  <main>
    <h1>
      Echo <i>Discovery</i>
    </h1>
    <p>Research board　 /　 Organize feedback by theme and effort</p>
    <App />
    <footer>
      Mehul Gupta{" "}
      <a href="https://github.com/mgupta646/echo-discovery">
        Source and methods ↗
      </a>
    </footer>
  </main>,
);

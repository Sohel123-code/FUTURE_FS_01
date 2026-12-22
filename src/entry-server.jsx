import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import App from "./App.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Certificates from "./pages/Certificates.jsx";
import Connect from "./pages/Connect.jsx";
import Contact from "./pages/Contact.jsx";

// renderToString needs synchronous route components, even though the client loads them on demand.
const pages = { About, Projects, Certificates, Connect, Contact };

// Render the actual components, not a separate crawler-only version of the site.
export function render(pathname) {
  return renderToString(
    <StaticRouter location={pathname}>
      <App pages={pages} />
    </StaticRouter>,
  );
}

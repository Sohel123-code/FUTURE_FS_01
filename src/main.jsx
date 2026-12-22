import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Only hydrate when the server returned the requested page, not an SPA fallback.
const canonical = document.querySelector('link[rel="canonical"]');
if (root.firstElementChild && canonical && new URL(canonical.href).pathname === location.pathname) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}



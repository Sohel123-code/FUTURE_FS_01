import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import SEOHead from "./components/SEOHead.jsx";
import Icon from "./components/Icon.jsx";
import { projects, hackathonProjects } from "./data/projects.js";
import { certificates } from "./data/certificates.js";
import "./styles.css";
import "./responsive.css";
import "./motion.css";
import "./template.css";

const lazyPages = {
  About: React.lazy(() => import("./pages/About.jsx")),
  Projects: React.lazy(() => import("./pages/Projects.jsx")),
  Certificates: React.lazy(() => import("./pages/Certificates.jsx")),
  Connect: React.lazy(() => import("./pages/Connect.jsx")),
  Contact: React.lazy(() => import("./pages/Contact.jsx")),
};

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/certificates", label: "Certificates" },
  { to: "/connect", label: "Connect" },
  { to: "/contact", label: "Contact" },
];

const highlights = [
  { value: projects.length, label: "Projects", to: "/projects" },
  { value: hackathonProjects.length, label: "Hackathon builds", to: "/projects" },
  { value: certificates.length, label: "Certificates", to: "/certificates" },
];

function Cover() {
  const name = "Md Khaja Eshaq";
  return (
    <div className="cover">
      <div className="cover-frame">
        <img
          src="/photos/eshaq-speaking.webp"
          width="1672"
          height="941"
          decoding="async"
          alt="Md Khaja Eshaq speaking at a lectern"
          fetchPriority="high"
        />
        <div className="cover-caption">
          Aspiring AI/ML engineer<br />and web developer<br />Visakhapatnam, India
        </div>
        <Link className="cover-contact" to="/contact">Open to collaboration<br />Get in touch ↗</Link>
        <div className="cover-name" aria-label={name} role="img">
          {Array.from(name, (letter, index) => (
            <span key={index} aria-hidden="true" style={{ "--offset": Math.abs(6 - index) + "%" }}>
              {letter}
            </span>
          ))}
        </div>
        <a className="cover-scroll" href="#overview">Scroll ↓</a>
      </div>
      <div className="cover-overview" id="overview">
        <p>I build AI and web applications. <span>My favorite part is turning a complicated problem into something simple to use.</span></p>
        <div className="cover-stats">
          {highlights.map(({ value, label, to }) => (
            <Link key={label} to={to}>
              <strong>{value}</strong>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactDraft() {
  function compose(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Hello Eshaq, I am ${data.get("name")}. I am making ${data.get("project")} and need ${data.get("help")}. Write back to ${data.get("email")}.`;
    window.location.href = `mailto:mdsohel46940@gmail.com?subject=Project%20enquiry&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="contact-draft" aria-label="Email Eshaq">
      <form onSubmit={compose}>
        Hello Eshaq, I am <input aria-label="Your name" name="name" autoComplete="name" placeholder="your name" required />.{" "}
        I am making <input aria-label="Project" name="project" placeholder="a new app" required />{" "}
        and need <input aria-label="Help needed" name="help" placeholder="a developer" required />.{" "}
        Write back to <input aria-label="Your email" type="email" name="email" autoComplete="email" placeholder="your email" required />.
        <button type="submit">Open email draft ↗</button>
      </form>
    </section>
  );
}

// Resolve the new snapshot only after the lazy route has mounted.
function RouteReady({ pending }) {
  useEffect(() => {
    pending.current?.();
    pending.current = null;
  }, [pending]);
  return null;
}

export default function App({ pages = lazyPages }) {
  const { About, Projects, Certificates, Connect, Contact } = pages;
  const location = useLocation();
  const [displayed, setDisplayed] = useState(location);
  const { pathname, key: locationKey } = displayed;
  const pending = useRef(null);
  const [theme, setTheme] = useState("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (location.key === displayed.key) return;
    setMobileOpen(false);
    if (location.pathname === displayed.pathname || !document.startViewTransition ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayed(location);
      return;
    }
    let cancelled = false;
    const transition = document.startViewTransition(() => {
      if (cancelled) return;
      return new Promise((resolve) => {
        pending.current = resolve;
        setDisplayed(location);
      });
    });
    return () => {
      cancelled = true;
      pending.current?.();
      pending.current = null;
      transition.skipTransition();
    };
  }, [location]);

  useEffect(() => {
    try {
      if (localStorage.getItem("eshaq-theme") === "light") setTheme("light");
    } catch {
      /* Storage can be disabled. */
    }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#000000" : "#ffffff");
  }, [theme]);
  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("eshaq-theme", next);
    } catch {
      /* Storage can be disabled. */
    }
  }
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () =>
      document.documentElement.classList.toggle("motion-paused", preference.matches);
    onChange();
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (previousPath.current !== pathname)
      document.getElementById("main-content")?.focus({ preventScroll: true });
    previousPath.current = pathname;
  }, [pathname, locationKey]);
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => {
      document.querySelector(".main-nav a")?.focus();
    });
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const desktop = window.matchMedia("(min-width: 1001px)");
    const onResize = (event) => {
      if (event.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <SEOHead />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="nav-wrap container">
          <Link to="/" className="brand" aria-label="Eshaq home">
            <svg width="66" height="30" viewBox="0 0 66 30" fill="currentColor" aria-hidden="true">
              <path d="M1 15 51 12v6ZM10 11l40-6v5ZM10 19l40 6v-5Z" />
              <circle cx="51" cy="15" r="14" />
            </svg>
          </Link>
          <nav
            className={`main-nav ${mobileOpen ? "is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              <Icon name={theme === "light" ? "moon" : "sun"} size={19} />
            </button>
            <button
              ref={menuButton}
              className="icon-button menu-toggle"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              aria-controls="main-navigation"
              onClick={() => setMobileOpen((value) => !value)}
            >
              <Icon name={mobileOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      {mobileOpen && (
        <button
          className="mobile-nav-scrim"
          tabIndex={-1}
          aria-label="Close navigation"
          onClick={() => {
            setMobileOpen(false);
            menuButton.current?.focus();
          }}
        />
      )}
      <main id="main-content" tabIndex={-1}>
        <div key={pathname}>
          {pathname === "/" && <Cover />}
          <React.Suspense fallback={
            <div className="container interior-page" role="status" style={{ minHeight: "100svh" }}>
              Loading…
            </div>
          }>
          <Routes location={displayed}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/connect" element={<Connect />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="*"
              element={
                <div className="container not-found">
                  <p className="eyebrow">404 / A LITTLE OFF THE PATH</p>
                  <h1>
                    Let’s head <em>home.</em>
                  </h1>
                  <Link to="/" className="button button-dark">
                    Back to the portfolio <Icon name="right" />
                  </Link>
                </div>
              }
            />
          </Routes>
          <RouteReady pending={pending} />
          </React.Suspense>
          <ContactDraft />
        </div>
      </main>
      <footer className="site-footer container">
        <div>
          <Link to="/" className="brand">
            eshaq<span className="brand-dot">.</span>
          </Link>
          <p>Curiosity in mind. Purpose in every line.</p>
        </div>
        <div className="footer-links">
          <a
            href="https://github.com/Sohel123-code"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <Icon name="arrow" size={14} />
          </a>
          <a
            href="https://www.linkedin.com/in/md-khaja-eshaq-8862b532a"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Icon name="arrow" size={14} />
          </a>
          <a href="mailto:mdsohel46940@gmail.com">
            Email <Icon name="arrow" size={14} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Md Khaja Eshaq</span>
          <span>
            Made with curiosity & a little caffeine{" "}
            <span aria-hidden="true">↗</span>
          </span>
          <a href="#main-content">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

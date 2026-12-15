import { Component, lazy, Suspense, useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoadingSpinner from "./components/LoadingSpinner";

// Route-level code splitting — each page loads only when first visited
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const CertificationsPage = lazy(() => import("./pages/CertificationsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

// Catches lazy-load failures (chunk 404, network drop) so the app never goes blank
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            color: "#eef3ff",
          }}
        >
          <p style={{ opacity: 0.7 }}>
            Something went wrong loading this page.
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              window.location.reload();
            }}
            style={{
              padding: "0.6rem 1.4rem",
              borderRadius: "999px",
              border: "1px solid rgba(46,242,255,0.4)",
              background: "rgba(46,242,255,0.08)",
              color: "#eef3ff",
              cursor: "pointer",
            }}
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const titles = {
  "/": "Manoj Reddy — Full Stack in 3D",
  "/about": "Behind the Code · Manoj Reddy",
  "/skills": "Developer Toolkit · Manoj Reddy",
  "/projects": "3D Project Gallery · Manoj Reddy",
  "/certifications": "Credentials · Manoj Reddy",
  "/contact": "Let’s Build · Manoj Reddy",
};

function App() {
  const location = useLocation();
  useLayoutEffect(() => {
    document.title = titles[location.pathname] || titles["/"];
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <div className="app-shell">
      <div className="scroll-progress">
        <span />
      </div>
      <Navbar />

      <main className={location.pathname === "/" ? "landing" : "main-layout"}>
        <section key={location.pathname} className="route-stage">
          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner label="Loading..." />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route
                  path="/certifications"
                  element={<CertificationsPage />}
                />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </section>
      </main>
    </div>
  );
}

export default App;

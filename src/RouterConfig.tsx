import { useLanguage } from "./shared/language/language";
import { useTranslation } from "react-i18next";
import { lazy, Suspense } from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/error-boundary/ErrorBoundary";

const Home = lazy(() => import("./pages/home/Home"));
const About = lazy(() => import("./pages/about/About"));
const Experience = lazy(() => import("./pages/experience/Experience"));
const Projects = lazy(() => import("./pages/projects/Projects"));
const Contact = lazy(() => import("./pages/contact/Contact"));
const Books = lazy(() => import("./pages/books/Books"));
const Tetris = lazy(() => import("./pages/games/tetris/Tetris"));
const Games = lazy(() => import("./pages/games/Games"));
const FroggersRoute = lazy(
  () => import("./pages/games/froggers-game/FroggersRoute"),
);
const Gladius = import.meta.env.DEV
  ? lazy(() => import("./pages/games/gladius/Gladius"))
  : null;
const Project = lazy(() => import("./pages/project/Project"));
const Error = lazy(() => import("./pages/error/Error"));

const RouterConfig = () => {
  const { url } = useLanguage();
  const { t } = useTranslation("common");
  const GameErrorFallback = (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>{t("gameError.title")}</h2>
      <p>{t("gameError.recovery")}</p>
    </div>
  );

  return (
    <Suspense fallback={<div className="loading">{t("loading")}</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route
          path="/portfolio"
          element={<Navigate to={url("/projects")} replace />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/books" element={<Books />} />
        <Route
          path="/other-projects"
          element={<Navigate to={url("/projects#books")} replace />}
        />
        <Route
          path="/tetris"
          element={
            <ErrorBoundary fallback={GameErrorFallback}>
              <Tetris />
            </ErrorBoundary>
          }
        />
        <Route path="/games" element={<Games />} />
        <Route
          path="/froggers"
          element={
            <ErrorBoundary fallback={GameErrorFallback}>
              <FroggersRoute />
            </ErrorBoundary>
          }
        />
        {Gladius && (
          <Route
            path="/gladius"
            element={
              <ErrorBoundary fallback={GameErrorFallback}>
                <Gladius />
              </ErrorBoundary>
            }
          />
        )}
        <Route path="/project/:id" element={<Project />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </Suspense>
  );
};

export default RouterConfig;

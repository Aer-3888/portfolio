import { Routes, Route, Navigate, useLocation } from "react-router";
import { AnimatePresence } from "framer-motion";
import SmoothScroll from "./components/layout/SmoothScroll";
import LangLayout from "./components/layout/LangLayout";
import HomePage from "./pages/home/HomePage";
import ContactPage from "./pages/Contact/ContactPage";
import ProjectsPage from "./pages/Projects/ProjectsPage";
import GalleryPage from "./pages/Gallery/GalleryPage";
import PhotoPage from "./pages/Gallery/PhotoPage";
import WaikiPage from "./pages/Projects/WaikiPage";
import ProjectCaseStudyPage from "./pages/Projects/ProjectCaseStudyPage";
import { getLangFromPath, localizePath } from "./i18n/localizePath";

function WaikiRedirect() {
  const { pathname } = useLocation();
  return <Navigate to={localizePath("/projects/waiki", getLangFromPath(pathname))} replace />;
}

function PageRoutes() {
  return (
    <>
      <Route index element={<HomePage />} />
      <Route path="preview/waiki/:variant" element={<WaikiRedirect />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/waiki" element={<WaikiPage />} />
      <Route path="projects/01" element={<WaikiRedirect />} />
      <Route path="projects/:id" element={<ProjectCaseStudyPage />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="gallery/:slug" element={<PhotoPage />} />
    </>
  );
}

/**
 * What counts as "a different page" for transition purposes.
 *
 * The language prefix is dropped so switching between / and /fr swaps copy in
 * place instead of replaying a full page transition. Each project and photo
 * has its own page and transition key.
 */
function routeKey(pathname) {
  const withoutLang = pathname.replace(/^\/fr(?=\/|$)/, "") || "/";

  if (withoutLang === "/projects/waiki" || withoutLang === "/projects/01") {
    return "/projects/waiki";
  }

  return withoutLang;
}

function App() {
  const location = useLocation();

  return (
    <SmoothScroll>
      {/*
        `initial` is deliberately left on. Setting it to false suppresses the
        initial state of every motion descendant on first load, which silently
        flattens all the whileInView scroll reveals down the page. They have no
        animate state to fall back on, so they simply render already revealed.
        The cost of leaving it on is that the first paint runs PageTransition's
        own fade, which is the page level entrance anyway.
      */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={routeKey(location.pathname)}>
          <Route path="/" element={<LangLayout />}>
            {PageRoutes()}
          </Route>
          <Route path="/fr" element={<LangLayout />}>
            {PageRoutes()}
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </SmoothScroll>
  );
}

export default App;

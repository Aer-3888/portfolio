import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { useScroll } from "framer-motion";
import PageNav from "../../components/layout/PageNav";
import PageTransition from "../../components/layout/PageTransition";
import ProjectGallery from "./ProjectGallery";
import useProjects from "../../hooks/useProjects";
import { getLangFromPath, localizePath } from "../../i18n/localizePath";
import useSeo from "../../hooks/useSeo";
import { PROJECTS } from "../../config/siteData";

export default function ProjectsPage() {
  const { scrollYProgress } = useScroll();
  const { t: tSeo } = useTranslation("seo");
  const location = useLocation();
  const navigate = useNavigate();
  const projects = useProjects();

  useSeo({
    title: tSeo("projects.title"),
    description: tSeo("projects.description"),
    path: "/projects",
    lang: getLangFromPath(location.pathname),
  });

  useEffect(() => {
    const handleHashChange = (value) => {
      const hash = value.replace("#", "");
      const project = PROJECTS.find((item) => item.id === hash);
      if (project) {
        navigate(localizePath(project.casePath, getLangFromPath(location.pathname)), {
          replace: true,
        });
        return;
      }
    };

    handleHashChange(location.hash);
    const onHashChange = () => handleHashChange(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [navigate, location.pathname, location.hash]);

  return (
    <PageTransition className="relative min-h-screen overflow-x-hidden bg-ground font-sans text-ink">
      <PageNav currentPath="/projects" scrollYProgress={scrollYProgress} />

      <ProjectGallery projects={projects} />
    </PageTransition>
  );
}

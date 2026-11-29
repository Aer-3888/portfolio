import { Link, Navigate, useLocation, useParams } from "react-router";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import useProjects from "../../hooks/useProjects";
import useSeo from "../../hooks/useSeo";
import { getLangFromPath, localizePath } from "../../i18n/localizePath";
import LanguageSwitcher from "../../components/layout/LanguageSwitcher";
import PageTransition from "../../components/layout/PageTransition";

const container = "mx-auto w-full max-w-[82rem] px-6 md:px-10";
const linkStyle = "text-link inline-flex min-h-11 items-center text-small";
const headingStyle = "font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.02em]";

function ProjectCaseStudy({ project }) {
  const { t } = useTranslation("projects");
  const { pathname } = useLocation();
  const lang = getLangFromPath(pathname);
  const to = (path) => localizePath(path, lang);
  const study = project.caseStudy ?? {};
  const publicUrl = project.url && !project.isClosedSource ? project.url : null;
  const prefersReducedMotion = useReducedMotion();
  const [previewPlaying, setPreviewPlaying] = useState(true);
  const showPreview = project.previewImg && previewPlaying && !prefersReducedMotion;

  useSeo({
    title: `${project.title} | Théo Phan`,
    description: project.description,
    path: project.casePath,
    lang,
  });

  return (
    <PageTransition className="walden min-h-screen">
      <nav
        aria-label={t("reading.navigation")}
        className={`${container} flex flex-wrap items-center justify-between gap-5 py-5 md:py-7`}
      >
        <Link to={to("/projects")} className={`${linkStyle} text-ash`}>
          {t("reading.back")}
        </Link>
        <LanguageSwitcher />
      </nav>
      <main>
        <header className={`${container} pb-10 pt-8 md:pb-14 md:pt-10`}>
          <div
            className={
              project.img
                ? "grid items-center gap-10 md:grid-cols-2 md:gap-16"
                : "max-w-[50rem]"
            }
          >
            <div className="min-w-0">
              <h1 className="break-words font-display text-[clamp(3.5rem,6vw,6rem)] leading-[0.95] tracking-[-0.03em]">
                {project.title}
              </h1>
              <p className="mt-6 max-w-[48ch] text-body-lg text-ash">{project.description}</p>
              <p className="mt-5 text-caption text-ash">{project.type}</p>
              {publicUrl && (
                <a
                  href={publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkStyle} mt-5`}
                >
                  {project.linkText}
                </a>
              )}
            </div>
            {project.img && (
              <figure className="min-w-0">
                <div className="relative">
                  <img
                    src={showPreview ? project.previewImg : project.img}
                    alt={study.imageAlt ?? t("reading.imageAlt", { title: project.title })}
                    fetchPriority="high"
                    className="aspect-[3/2] w-full bg-paper object-contain"
                  />
                  {project.previewImg && !prefersReducedMotion && (
                    <button
                      type="button"
                      aria-pressed={previewPlaying}
                      onClick={() => setPreviewPlaying((playing) => !playing)}
                      className="absolute bottom-3 right-3 min-h-11 border border-rule bg-ground px-4 text-caption text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {t(previewPlaying ? "reading.pausePreview" : "reading.playPreview")}
                    </button>
                  )}
                </div>
                {study.caption && (
                  <figcaption className="mt-3 text-caption text-ash">{study.caption}</figcaption>
                )}
              </figure>
            )}
          </div>
          <dl className="mt-10 grid gap-6 border-t border-rule pt-6 sm:grid-cols-3 md:mt-14">
            <div>
              <dt className="text-caption text-ash">{t("detail.role")}</dt>
              <dd className="mt-2 text-small">{project.role}</dd>
            </div>
            <div>
              <dt className="text-caption text-ash">{t("reading.year")}</dt>
              <dd className="mt-2 text-small">{project.year}</dd>
            </div>
            {study.status && (
              <div>
                <dt className="text-caption text-ash">{t("reading.status")}</dt>
                <dd className="mt-2 text-small">{study.status}</dd>
              </div>
            )}
          </dl>
        </header>

        <div className={`${container} pb-16 md:pb-24`}>
          <article className="max-w-[65ch]">
            <p className="text-body-lg text-ash">{project.problem}</p>
            <section className="mt-12" aria-labelledby="project-work-title">
              <h2 id="project-work-title" className={headingStyle}>
                {study.workHeading ?? t("reading.work")}
              </h2>
              <p className="mt-5 text-body text-ash">{project.approach}</p>
            </section>
            {project.result && (
              <section className="mt-12" aria-labelledby="project-result-title">
                <h2 id="project-result-title" className={headingStyle}>
                  {study.resultHeading ?? t("detail.result")}
                </h2>
                <p className="mt-5 text-body text-ash">{project.result}</p>
              </section>
            )}

            <section className="mt-12 md:mt-16" aria-labelledby="project-notes-title">
              <h2 id="project-notes-title" className="mb-5 text-caption text-ash">
                {t("reading.notes")}
              </h2>
              {(study.notes ?? []).map(({ title, text }) => (
                <details key={title} className="group border-t border-rule py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-body [&::-webkit-details-marker]:hidden">
                    <span>{title}</span>
                    <span aria-hidden="true" className="text-xl text-ash group-open:hidden">
                      +
                    </span>
                    <span aria-hidden="true" className="hidden text-xl text-ash group-open:block">
                      −
                    </span>
                  </summary>
                  <p className="pb-2 pt-4 text-body text-ash">{text}</p>
                </details>
              ))}
              <details className="group border-t border-rule py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-body [&::-webkit-details-marker]:hidden">
                  <span>{t("reading.stack")}</span>
                  <span aria-hidden="true" className="text-xl text-ash group-open:hidden">
                    +
                  </span>
                  <span aria-hidden="true" className="hidden text-xl text-ash group-open:block">
                    −
                  </span>
                </summary>
                <dl className="space-y-5 pb-2 pt-4 text-body text-ash">
                  <div>
                    <dt className="text-caption">{t("detail.builtWith")}</dt>
                    <dd className="mt-2">{project.tags.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-caption">{t("detail.tools")}</dt>
                    <dd className="mt-2">{project.tools.join(", ")}</dd>
                  </div>
                </dl>
              </details>
              <details className="group border-t border-rule py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-body [&::-webkit-details-marker]:hidden">
                  <span>{t("reading.evidence")}</span>
                  <span aria-hidden="true" className="text-xl text-ash group-open:hidden">
                    +
                  </span>
                  <span aria-hidden="true" className="hidden text-xl text-ash group-open:block">
                    −
                  </span>
                </summary>
                <p className="pb-2 pt-4 text-body text-ash">
                  {study.evidence ?? t("reading.privateEvidence")}
                </p>
                {(study.links ?? []).map(({ label, url }) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkStyle} mt-4 mr-7`}
                  >
                    {label}
                  </a>
                ))}
              </details>
            </section>
          </article>
        </div>
      </main>
      <footer
        className={`${container} flex flex-wrap items-center justify-between gap-6 border-t border-rule py-8 md:py-10`}
      >
        <Link to={to("/projects")} className={linkStyle}>
          {t("reading.back")}
        </Link>
        <Link to={to("/contact")} className={`${linkStyle} text-accent-deep`}>
          {t("reading.contact")}
        </Link>
      </footer>
    </PageTransition>
  );
}

export default function ProjectCaseStudyPage() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const { t } = useTranslation("projects");
  const projects = useProjects();
  const lang = getLangFromPath(pathname);
  const project = projects.find((item) => item.id === id || item.casePath === `/projects/${id}`);
  if (!project)
    return (
      <main className={`${container} walden py-20`}>
        <h1 className={headingStyle}>{t("reading.notFound")}</h1>
        <Link to={localizePath("/projects", lang)} className={`${linkStyle} mt-6`}>
          {t("reading.back")}
        </Link>
      </main>
    );
  if (project.id === id) return <Navigate to={localizePath(project.casePath, lang)} replace />;
  return <ProjectCaseStudy project={project} />;
}

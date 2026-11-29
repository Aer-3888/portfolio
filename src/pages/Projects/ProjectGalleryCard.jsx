import { memo, useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router";
import { getLangFromPath, localizePath } from "../../i18n/localizePath";

const CARD_LAYOUTS = [
  "md:col-span-7",
  "md:col-span-5 md:pt-28",
  "md:col-span-5",
  "md:col-span-7 md:pt-20",
  "md:col-span-6",
  "md:col-span-6 md:pt-20",
  "md:col-span-4",
  "md:col-span-4 md:pt-24",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

function ProjectGalleryCard({ project, index, onSelect }) {
  const { t } = useTranslation("projects");
  const prefersReduced = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const previewImg = project.previewImg ?? project.detailImg;
  const preservePreviewFrame = Boolean(project.previewImg);
  const handleClick = useCallback(() => onSelect(project), [onSelect, project]);
  const { pathname } = useLocation();
  const Action = project.casePath ? Link : "button";
  const actionProps = project.casePath
    ? { to: localizePath(project.casePath, getLangFromPath(pathname)) }
    : { type: "button", onClick: handleClick };

  return (
    <article className={`relative w-full ${CARD_LAYOUTS[index] ?? "md:col-span-6"}`}>
      <Action
        {...actionProps}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        aria-label={t("detail.viewCardAria", { title: project.title })}
        className="group block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-4 focus-visible:ring-offset-ground"
      >
        {project.img && (
          <div className="relative mb-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
              <div className="absolute inset-0">
                <img
                  src={project.img}
                  alt=""
                  loading="lazy"
                  className={
                    preservePreviewFrame
                      ? "h-full w-full object-contain"
                      : "h-full w-full object-contain transition-transform duration-500 ease-site group-hover:scale-[1.015]"
                  }
                />
                {previewImg && !prefersReduced && (isHovered || isFocused) && (
                  <motion.img
                    src={previewImg}
                    alt=""
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        )}

        <div className="border-t border-ink/20 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-xs leading-relaxed text-ash">
            <span>{project.type}</span>
            <span>{project.year}</span>
          </div>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,3vw,3.25rem)] leading-none tracking-[-0.02em] text-ink">
            <span className="underline decoration-rule-strong decoration-1 underline-offset-[0.13em] transition-colors group-hover:text-accent-deep group-hover:decoration-current group-focus-visible:text-accent-deep group-focus-visible:decoration-current">
              {project.title}
            </span>
          </h2>
          {(project.metric || project.services) && (
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ash">
              {project.metric || project.services}
            </p>
          )}
        </div>
      </Action>
    </article>
  );
}

export default memo(ProjectGalleryCard);

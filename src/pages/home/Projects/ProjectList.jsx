import clsx from "clsx";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router";
import { getLangFromPath, localizePath } from "../../../i18n/localizePath";
import useStories from "./useStories";

// `lead` is the image slot the home stage lands on.
function StoryCard({ story, project, index, onSelect, lead }) {
  const { t } = useTranslation("home");
  const featured = index === 0 || index === 3;
  const imageFirst = index === 0;
  const { pathname } = useLocation();
  const Action = project.casePath ? Link : "button";
  const actionProps = project.casePath
    ? { to: localizePath(project.casePath, getLangFromPath(pathname)) }
    : { type: "button", onClick: () => onSelect(project) };

  return (
    <article
      className={clsx(
        "min-w-0 border-t border-rule pt-8",
        featured && "grid items-center gap-8 md:col-span-12 md:gap-[8%]",
        featured &&
          (imageFirst
            ? "md:grid-cols-[minmax(0,1.05fr)_minmax(18rem,.55fr)]"
            : "md:grid-cols-[minmax(18rem,.55fr)_minmax(0,1.05fr)]"),
        index === 1 && "md:col-span-7",
        index === 2 && "md:col-span-5 md:mt-28"
      )}
    >
      <Action
        {...actionProps}
        className={clsx(
          "group block min-w-0 cursor-pointer text-left",
          featured && (imageFirst ? "md:order-1" : "md:order-2")
        )}
        aria-label={t("projects.storyAria", { title: project.title })}
      >
        <figure>
          <motion.div
            ref={lead?.ref}
            style={lead ? { visibility: lead.visibility } : undefined}
            className="overflow-hidden bg-mist"
          >
            <img
              src={project.img}
              alt=""
              loading={lead ? "eager" : "lazy"}
              className={clsx(
                "w-full transition-transform duration-500 ease-site group-hover:scale-[1.015] group-focus-visible:scale-[1.015]",
                index === 0 ? "aspect-[3/2] object-cover" : "aspect-[3/2] object-contain"
              )}
            />
          </motion.div>
          <figcaption className="flex items-baseline justify-between gap-4 pt-3 text-caption text-ash">
            <span>{project.type}</span>
            <span className="shrink-0 tabular-nums">{project.year}</span>
          </figcaption>
        </figure>
      </Action>

      <div className={clsx(featured ? (imageFirst ? "md:order-2" : "md:order-1") : "mt-7")}>
        <h3 className="font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none tracking-[-0.025em]">
          {project.title}
        </h3>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ash md:text-base">{story.note}</p>
        {story.evidence ? (
          <p className="mt-7">
            <span className="block font-display text-5xl leading-none tracking-tight md:text-6xl">
              {story.evidence.value}
            </span>
            <span className="mt-2 block max-w-[28ch] text-caption text-ash">
              {story.evidence.label}
            </span>
          </p>
        ) : (
          story.result && <p className="mt-5 text-sm text-accent-deep">{story.result}</p>
        )}
        <Action
          {...actionProps}
          className="text-link mt-5 inline-flex min-h-11 cursor-pointer items-center text-sm font-medium"
        >
          {t("projects.open", { title: project.title })}
        </Action>
      </div>
    </article>
  );
}

export default function ProjectList({ onSelect, lead, className }) {
  const { t } = useTranslation("home");
  const { pathname } = useLocation();
  const stories = useStories();

  return (
    <section id="projects" className={clsx("bg-ground text-ink", className)}>
      <div className="mx-auto max-w-[100rem] px-6 py-24 md:px-10 md:py-32">
        <h2 className="mb-14 font-display text-[clamp(3.5rem,5.4vw,4.75rem)] leading-none tracking-[-0.025em]">
          {t("projects.heading")}
        </h2>

        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-12 md:gap-y-24">
          {stories.map(({ story, project }, index) => (
            <StoryCard
              key={story.id}
              story={story}
              project={project}
              index={index}
              onSelect={onSelect}
              lead={index === 0 ? lead : undefined}
            />
          ))}
        </div>

        <div className="mt-16 border-t border-rule pt-6 md:mt-24">
          <Link
            to={localizePath("/projects", getLangFromPath(pathname))}
            className="inline-flex min-h-11 items-center bg-ink px-5 py-3 text-sm font-medium text-ground transition-colors hover:bg-accent-deep"
          >
            {t("projects.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}

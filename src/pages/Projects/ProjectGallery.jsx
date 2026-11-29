import { memo, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import ProjectGalleryCard from "./ProjectGalleryCard";

const ease = [0.16, 1, 0.3, 1];

const headerSequence = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.1,
    },
  },
};

const lineReveal = {
  hidden: { opacity: 0, y: "105%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.9, ease },
  },
};

const riseIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
};

function ProjectGallery({ projects = [], onSelect }) {
  const prefersReduced = useReducedMotion();
  const { t } = useTranslation("projects");
  const [entranceReady, setEntranceReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntranceReady(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-24 pt-[calc(var(--safe-top)+var(--mobile-nav-height)+2.5rem)] sm:px-8 md:px-12 md:pb-36 md:pt-48">
      <motion.header
        variants={headerSequence}
        initial={prefersReduced ? false : "hidden"}
        animate={prefersReduced || entranceReady ? "visible" : "hidden"}
        className="mb-14 flex flex-wrap items-end justify-between gap-5 border-b border-rule pb-7 md:mb-20 md:pb-10"
      >
        <h1 className="font-display text-[clamp(4.5rem,10vw,10rem)] leading-[0.9] tracking-[-0.03em]">
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={lineReveal} className="block">
              {t("page.heading")}
            </motion.span>
          </span>
        </h1>
        <motion.p variants={riseIn} className="pb-1 text-caption text-ash">
          {t("page.count", { count: projects.length })}
        </motion.p>
      </motion.header>

      <div className="grid grid-cols-1 gap-x-8 gap-y-20 md:grid-cols-12 md:gap-y-28">
        {projects.map((project, i) => (
          <ProjectGalleryCard key={project.id} project={project} index={i} onSelect={onSelect} />
        ))}
      </div>
    </main>
  );
}

export default memo(ProjectGallery);

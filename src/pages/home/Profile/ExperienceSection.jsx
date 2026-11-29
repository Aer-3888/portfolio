import { memo } from "react";
import { useTranslation } from "react-i18next";

function ExperienceSection() {
  const { t } = useTranslation("home");
  const moments = t("experience.moments", { returnObjects: true });

  return (
    <section
      id="experience"
      className="border-t border-rule bg-ground px-6 py-20 text-ink md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[100rem]">
        <h2 className="font-display text-[clamp(3.5rem,5.4vw,4.75rem)] leading-none tracking-[-0.025em]">
          {t("experience.headline")}
        </h2>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {moments.map((moment) => (
            <li key={moment.title} className="border-t border-rule py-5">
              <p className="text-caption text-accent-deep">{moment.year}</p>
              <h3 className="mt-2 font-sans text-base font-medium">{moment.title}</h3>
              <p className="mt-1 max-w-lg text-sm leading-relaxed text-ash">{moment.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default memo(ExperienceSection);

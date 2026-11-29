import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { getLangFromPath, localizePath } from "../../i18n/localizePath";
import LanguageSwitcher from "../../components/layout/LanguageSwitcher";
import PageTransition from "../../components/layout/PageTransition";
import useSeo from "../../hooks/useSeo";

const PHOTO = `${import.meta.env.BASE_URL}images/optimized/waiki.webp`;
const SCREEN = `${import.meta.env.BASE_URL}images/optimized/waiki-screen.webp`;
const container = "mx-auto w-full max-w-[82rem] px-6 md:px-10";
const linkStyle = "text-link inline-flex min-h-11 items-center text-small";
const headingStyle = "font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.02em]";

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
      {children}
    </a>
  );
}

function TechnicalNote({ title, status, children }) {
  return (
    <details className="group border-t border-rule py-5">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-body [&::-webkit-details-marker]:hidden">
        <span>
          {title}
          {status && <span className="ml-3 inline-block text-caption text-ash">{status}</span>}
        </span>
        <span aria-hidden="true" className="shrink-0 text-xl text-ash group-open:hidden">
          +
        </span>
        <span aria-hidden="true" className="hidden shrink-0 text-xl text-ash group-open:block">
          −
        </span>
      </summary>
      <div className="max-w-[65ch] space-y-5 pb-2 pt-4 text-body text-ash">{children}</div>
    </details>
  );
}

export default function WaikiPage() {
  const { t } = useTranslation("waiki");
  const { t: seo } = useTranslation("seo");
  const { pathname } = useLocation();
  const lang = getLangFromPath(pathname);
  const to = (path) => localizePath(path, lang);
  const copy = (key) => t(`caseStudy.${key}`);
  const facts = t("hero.facts", { returnObjects: true });

  useSeo({
    title: seo("waiki.title"),
    description: seo("waiki.description"),
    path: "/projects/waiki",
    lang,
  });

  return (
    <PageTransition className="walden min-h-screen">
      <nav
        aria-label={t("navigation.label")}
        className={`${container} flex flex-wrap items-center justify-between gap-5 py-5 md:py-7`}
      >
        <Link to={to("/projects")} className={`${linkStyle} text-ash`}>
          {t("navigation.back")}
        </Link>
        <LanguageSwitcher />
      </nav>

      <main>
        <header className={`${container} pb-10 pt-8 md:pb-14 md:pt-10`}>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h1 className="font-display text-[clamp(4.5rem,8vw,8rem)] leading-[0.95] tracking-[-0.03em]">
                Waiki.
              </h1>
              <p className="mt-6 max-w-[48ch] text-body-lg text-ash">{copy("summary")}</p>
              <p className="mt-5 text-caption text-ash">{copy("scope")}</p>
              <div className="mt-5">
                <ExternalLink href="https://waikiup.com/">{t("links.website")}</ExternalLink>
              </div>
            </div>
            <figure>
              <img
                src={PHOTO}
                alt={t("hero.photoAlt")}
                width={1400}
                height={933}
                fetchPriority="high"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="mt-3 text-caption text-ash">
                {t("hero.photoCaption")}
              </figcaption>
            </figure>
          </div>
          <dl className="mt-10 grid gap-6 border-t border-rule pt-6 sm:grid-cols-3 md:mt-14">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-caption text-ash">{label}</dt>
                <dd className="mt-2 text-small">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div
          className={`${container} grid items-start gap-12 pb-16 md:grid-cols-[minmax(0,1.6fr)_minmax(0,.65fr)] md:gap-24 md:pb-24`}
        >
          <article className="min-w-0 max-w-[65ch]">
            <p className="text-body-lg text-ash">{copy("product")}</p>
            <section className="mt-12" aria-labelledby="waiki-role-title">
              <h2 id="waiki-role-title" className={headingStyle}>
                {copy("roleTitle")}
              </h2>
              <p className="mt-5 text-body text-ash">{copy("role")}</p>
            </section>
            <section className="mt-12" aria-labelledby="waiki-fix-title">
              <h2 id="waiki-fix-title" className={headingStyle}>
                {copy("fixTitle")}
              </h2>
              <p className="mt-5 text-body text-ash">{copy("fixProblem")}</p>
              <p className="mt-5 text-body text-ash">{copy("fixAction")}</p>
              <p className="mt-5 text-body text-ash">{copy("tests")}</p>
              <p className="mt-5 text-caption text-ash">{copy("evidence")}</p>
            </section>

            <section aria-labelledby="waiki-notes-title" className="mt-12 md:mt-16">
              <h2 id="waiki-notes-title" className="mb-5 text-caption text-ash">
                {copy("notes")}
              </h2>
              <TechnicalNote title={copy("platformTitle")}>
                <p>{copy("platform")}</p>
              </TechnicalNote>
              <TechnicalNote title={copy("nfcTitle")}>
                <p>{copy("nfc")}</p>
                <p>{copy("nfcLimit")}</p>
              </TechnicalNote>
              <TechnicalNote title={copy("nextTitle")} status={t("next.status")}>
                <p>{copy("next")}</p>
              </TechnicalNote>
            </section>

            <section
              className="mt-12 border-t border-rule pt-8 md:mt-16"
              aria-labelledby="waiki-outcome-title"
            >
              <h2 id="waiki-outcome-title" className="text-body font-medium">
                {copy("outcomeTitle")}
              </h2>
              <p className="mt-4 max-w-[65ch] text-body text-ash">{copy("outcome")}</p>
              <div className="mt-4 flex flex-wrap gap-x-7">
                <ExternalLink href="https://apps.apple.com/app/waiki/id6748041426">
                  {t("links.ios")}
                </ExternalLink>
                <ExternalLink href="https://play.google.com/store/apps/details?id=com.waiki.waiki">
                  {t("links.android")}
                </ExternalLink>
              </div>
            </section>
          </article>
          <figure className="mx-auto w-full max-w-[16rem] md:sticky md:top-24">
            <img
              src={SCREEN}
              alt={t("product.screenAlt")}
              width={646}
              height={1400}
              loading="lazy"
              className="h-auto w-full"
            />
            <figcaption className="mt-4 text-caption text-ash">{copy("screenshot")}</figcaption>
            <div className="mt-3">
              <ExternalLink href="https://waikiup.com/pages/start">{t("links.guide")}</ExternalLink>
            </div>
          </figure>
        </div>
      </main>

      <footer
        className={`${container} flex flex-wrap items-center justify-between gap-6 border-t border-rule py-8 md:py-10`}
      >
        <Link to={to("/projects")} className={linkStyle}>
          {t("navigation.back")}
        </Link>
        <Link to={to("/contact")} className={`${linkStyle} text-accent-deep`}>
          {copy("contact")}
        </Link>
      </footer>
    </PageTransition>
  );
}

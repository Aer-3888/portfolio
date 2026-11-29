import { memo } from "react";
import { useTranslation } from "react-i18next";
import { EMAIL, SOCIALS } from "../../../config/siteData";
import useScrollToElement from "../../../hooks/useScrollToElement";

function Footer() {
  const { t } = useTranslation("home");
  const scrollToElement = useScrollToElement();

  const handleBackToTop = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const home = document.getElementById("home");
    if (!home) return;
    event.preventDefault();
    scrollToElement(home, { behavior: "smooth" });
  };

  return (
    <footer id="contact" className="band bg-band px-6 pb-7 pt-16 text-band-ink md:px-10 md:pt-24">
      <div className="mx-auto max-w-[100rem]">
        <div className="grid gap-8 pb-14 md:grid-cols-[1.3fr_.7fr] md:items-end md:gap-16 md:pb-24">
          <h2 className="max-w-[14ch] font-display text-[clamp(3.25rem,6vw,7rem)] leading-[.95] tracking-[-0.025em]">
            {t("footer.contactHeading")}
          </h2>
          <div>
            <p className="max-w-sm text-base leading-relaxed text-band-ash">
              {t("footer.contactBody")}
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-6 inline-flex min-h-12 items-center break-all text-small underline decoration-band-rule-strong underline-offset-4 transition-colors hover:text-band-ink hover:decoration-current"
            >
              {EMAIL}
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-5 border-t border-band-rule pt-6 text-sm text-band-ash sm:flex-row sm:items-center">
          <span>Théo Phan · {t("footer.location")}</span>
          <nav aria-label={t("footer.socialAria")} className="flex flex-wrap gap-x-7 gap-y-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex min-h-11 items-center transition-colors hover:text-band-ink"
            >
              Email
            </a>
            {SOCIALS.filter((social) => social.label !== "Instagram").map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center transition-colors hover:text-band-ink"
              >
                {social.label}
              </a>
            ))}
            <a
              href="#home"
              onClick={handleBackToTop}
              className="inline-flex min-h-11 items-center transition-colors hover:text-band-ink"
            >
              {t("footer.backToTop")}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);

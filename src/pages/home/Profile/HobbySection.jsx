import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { findPhotoBySlug, formatCaptureDate } from "../../Gallery/galleryPhotos";
import { getLangFromPath, localizePath } from "../../../i18n/localizePath";

const photoSet = ["danube-embankment", "matthias-church-roof"].map(findPhotoBySlug);

export default function HobbySection() {
  const { t } = useTranslation("home");
  const { pathname } = useLocation();
  const lang = getLangFromPath(pathname);
  const galleryPath = localizePath("/gallery", lang);

  return (
    <section
      id="hobbies"
      className="border-t border-rule bg-ground px-6 py-20 text-ink md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-[100rem] items-center gap-12 md:grid-cols-[.7fr_1.3fr] md:gap-[9%]">
        <div>
          <h2 className="font-display text-[clamp(3.5rem,5.4vw,4.75rem)] leading-none tracking-[-0.025em]">
            {t("hobbies.heading")}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ash">{t("hobbies.body")}</p>
          <Link
            to={galleryPath}
            className="text-link mt-5 inline-flex min-h-11 items-center text-sm font-medium"
          >
            {t("hobbies.viewPhotos")}
          </Link>
        </div>

        <div className="grid grid-cols-[1.15fr_.85fr] items-start gap-4 md:gap-6">
          {photoSet.map((photo, index) => (
            <figure key={photo.slug} className={index === 1 ? "mt-16" : ""}>
              <Link to={localizePath(`/gallery/${photo.slug}`, lang)} className="group block">
                <img
                  src={photo.src.mid}
                  srcSet={`${photo.src.thumb} 400w, ${photo.src.mid} 1200w`}
                  sizes="(min-width: 1800px) 450px, (min-width: 768px) 30vw, 55vw"
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  alt={index === 0 ? t("hobbies.alt1") : t("hobbies.alt2")}
                  className="h-auto w-full transition-opacity duration-200 group-hover:opacity-85"
                />
              </Link>
              <figcaption className="mt-3 text-xs leading-relaxed text-ash">
                <span className="block">{photo.place}</span>
                <span>{formatCaptureDate(photo.exif.taken, lang)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

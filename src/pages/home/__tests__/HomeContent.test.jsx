import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithI18n } from "../../../test-utils";
import i18n from "../../../i18n";
import HomePage from "../HomePage";
import HobbySection from "../Profile/HobbySection";
import Footer from "../Footer/Footer";
import { EMAIL } from "../../../config/siteData";
import ScrollProvider from "../../../components/layout/ScrollProvider";

vi.mock("../../../components/layout/PageNav", () => ({ default: () => <nav /> }));
vi.mock("../../../components/layout/PageTransition", () => ({
  default: ({ children }) => <>{children}</>,
}));
vi.mock("../../../hooks/useMediaQuery", () => ({ default: () => false }));

afterEach(async () => {
  await i18n.changeLanguage("en");
  vi.unstubAllGlobals();
});

describe("back to top", () => {
  it("uses the active smooth-scroll controller instead of a native anchor jump", () => {
    const scrollTo = vi.fn();
    renderWithI18n(
      <ScrollProvider lenisRef={{ current: { scrollTo } }}>
        <section id="home" />
        <Footer />
      </ScrollProvider>
    );

    const nativeClick = fireEvent.click(screen.getByRole("link", { name: "Back to top" }));
    expect(nativeClick).toBe(false);
    expect(scrollTo).toHaveBeenCalledWith(document.getElementById("home"), { offset: 0 });
  });

  it.each([false, true])("uses native scrolling on touch, with reduced motion = %s", (reduced) => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: reduced }))
    );
    const scrollIntoView = vi.fn();
    renderWithI18n(
      <>
        <section
          id="home"
          ref={(el) => {
            if (el) el.scrollIntoView = scrollIntoView;
          }}
        />
        <Footer />
      </>
    );

    fireEvent.click(screen.getByRole("link", { name: "Back to top" }));
    expect(scrollIntoView).toHaveBeenCalledWith({
      block: "start",
      behavior: reduced ? "auto" : "smooth",
    });
  });
});

describe.each([
  {
    lang: "en",
    route: "/",
    prefix: "",
    experience: "Experience & education",
    contact: "Summer 2027 internship",
  },
  {
    lang: "fr",
    route: "/fr",
    prefix: "/fr",
    experience: "Expérience et formation",
    contact: "Stage d’été 2027",
  },
])("home content in $lang", ({ lang, route, prefix, experience, contact }) => {
  it("takes the About anchor directly to experience and education", async () => {
    await i18n.changeLanguage(lang);
    const { container } = renderWithI18n(<HomePage />, { route });
    expect(container.querySelector("#about h2")).toHaveTextContent(experience);
  });

  it("opens each preview at its own localized photograph", async () => {
    await i18n.changeLanguage(lang);
    renderWithI18n(<HobbySection />, { route });
    const photos = screen.getAllByRole("img");
    expect(photos[0].closest("a")).toHaveAttribute("href", `${prefix}/gallery/danube-embankment`);
    expect(photos[1].closest("a")).toHaveAttribute(
      "href",
      `${prefix}/gallery/matthias-church-roof`
    );
    expect(screen.getByText("Matthias Church, Budapest")).toBeInTheDocument();
  });

  it("offers a direct email destination at the end of the page", async () => {
    await i18n.changeLanguage(lang);
    renderWithI18n(<Footer />, { route });
    expect(screen.getByRole("heading", { name: contact })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: EMAIL })).toHaveAttribute("href", `mailto:${EMAIL}`);
  });
});

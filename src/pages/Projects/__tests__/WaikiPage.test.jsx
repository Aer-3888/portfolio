import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import App from "../../../App";
import i18n from "../../../i18n";
import { renderWithI18n } from "../../../test-utils";

vi.mock("../../../components/layout/SmoothScroll", () => ({
  default: ({ children }) => <>{children}</>,
}));
vi.mock("../../../components/layout/PageTransition", () => ({
  default: ({ children, className }) => <div className={className}>{children}</div>,
}));
vi.mock("../../../components/layout/PageNav", () => ({ default: () => <nav /> }));

afterEach(async () => {
  await i18n.changeLanguage("en");
  window.history.replaceState(null, "", "/");
});

describe("Waiki case study routes", () => {
  it("renders the English case with public product evidence and its own canonical URL", () => {
    renderWithI18n(<App />, { route: "/projects/waiki" });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Waiki.");
    expect(screen.getAllByRole("link", { name: "App Store" })[0]).toHaveAttribute(
      "href",
      "https://apps.apple.com/app/waiki/id6748041426"
    );
    expect(screen.getAllByRole("link", { name: "Google Play" })[0]).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=com.waiki.waiki"
    );
    expect(screen.getByText("In development")).toBeInTheDocument();
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://aerworks.net/projects/waiki"
    );
  });

  it("loads French copy and localized return links on a direct French visit", async () => {
    renderWithI18n(<App />, { route: "/fr/projects/waiki" });
    expect(
      await screen.findByRole("heading", { name: "Ce que j'ai développé" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /tous les projets/i })[0]).toHaveAttribute(
      "href",
      "/fr/projects"
    );
    expect(screen.getByRole("link", { name: /me contacter/i })).toHaveAttribute(
      "href",
      "/fr/contact"
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://aerworks.net/fr/projects/waiki"
    );
    expect(document.documentElement.lang).toBe("fr");
  });

  it.each([
    ["/projects/01", "/projects/waiki"],
    ["/fr/projects/01", "/fr/projects/waiki"],
    ["/projects#01", "/projects/waiki"],
    ["/fr/projects#01", "/fr/projects/waiki"],
    ["/preview/waiki/reading", "/projects/waiki"],
    ["/fr/preview/waiki/reading", "/fr/projects/waiki"],
  ])("redirects the old link %s while preserving its language", async (route, target) => {
    renderWithI18n(<App />, { route });
    expect(await screen.findByRole("heading", { level: 1, name: "Waiki." })).toBeInTheDocument();
    await waitFor(() =>
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://aerworks.net${target}`
      )
    );
  });

  it("opens the dedicated page from the gallery instead of retaining the gallery route", async () => {
    renderWithI18n(<App />, { route: "/projects" });
    const link = screen.getByRole("link", { name: "View Waiki details" });
    expect(link).toHaveAttribute("href", "/projects/waiki");
    fireEvent.click(link);
    expect(await screen.findByRole("heading", { level: 1, name: "Waiki." })).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps technical detail collapsed until the reader opens it", () => {
    const { container } = renderWithI18n(<App />, { route: "/projects/waiki" });
    const note = [...container.querySelectorAll("details")].find((element) =>
      element.querySelector("summary").textContent.includes("Checking a scan")
    );
    expect(note).not.toHaveAttribute("open");
    expect(screen.getByText(/A fallback lets users recover/)).not.toBeVisible();
    fireEvent.click(note.querySelector("summary"));
    expect(note).toHaveAttribute("open");
    expect(screen.getByText(/A fallback lets users recover/)).toBeVisible();
  });
});

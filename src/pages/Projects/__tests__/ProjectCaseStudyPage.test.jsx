import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import App from "../../../App";
import i18n from "../../../i18n";
import { PROJECTS } from "../../../config/siteData";
import { renderWithI18n } from "../../../test-utils";

const motionPreference = vi.hoisted(() => ({ reduced: false }));
vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal()),
  useReducedMotion: () => motionPreference.reduced,
}));

vi.mock("../../../components/layout/SmoothScroll", () => ({
  default: ({ children }) => <>{children}</>,
}));
vi.mock("../../../components/layout/PageTransition", () => ({
  default: ({ children, className }) => <div className={className}>{children}</div>,
}));
vi.mock("../../../components/layout/PageNav", () => ({ default: () => <nav /> }));

afterEach(async () => {
  motionPreference.reduced = false;
  await i18n.changeLanguage("en");
  window.history.replaceState(null, "", "/");
});

const cases = PROJECTS.filter((project) => project.id !== "01");

describe("Reading project pages", () => {
  it.each(cases)("opens $title directly with project-specific metadata", async (project) => {
    renderWithI18n(<App />, { route: project.casePath });
    expect(
      await screen.findByRole("heading", { level: 1, name: project.title })
    ).toBeInTheDocument();
    expect(document.title).toBe(`${project.title} | Théo Phan`);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://aerworks.net${project.casePath}`
    );
    expect(screen.getByRole("heading", { name: "Technical details" })).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it.each(cases)("keeps $title localized on a direct French visit", async (project) => {
    renderWithI18n(<App />, { route: `/fr${project.casePath}` });
    expect(await screen.findByRole("heading", { name: "Détails techniques" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Tous les projets" })[0]).toHaveAttribute(
      "href",
      "/fr/projects"
    );
    expect(screen.getByRole("link", { name: "Me contacter" })).toHaveAttribute(
      "href",
      "/fr/contact"
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://aerworks.net/fr${project.casePath}`
    );
  });

  it.each([
    ["/projects/09", "/projects/gardefou", "GardeFou"],
    ["/fr/projects/04", "/fr/projects/campus-hub", "Campus Hub"],
    ["/projects#03", "/projects/plant-detection", "Plant Detection"],
    ["/fr/projects#02", "/fr/projects/safewalk", "SafeWalk"],
  ])("redirects the legacy link %s", async (route, path, title) => {
    renderWithI18n(<App />, { route });
    expect(await screen.findByRole("heading", { level: 1, name: title })).toBeInTheDocument();
    await waitFor(() =>
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://aerworks.net${path}`
      )
    );
  });

  it("navigates between two case studies through the gallery", async () => {
    renderWithI18n(<App />, { route: "/projects" });
    fireEvent.click(screen.getByRole("link", { name: "View GardeFou details" }));
    expect(await screen.findByRole("heading", { level: 1, name: "GardeFou" })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("link", { name: "All projects" })[0]);
    fireEvent.click(await screen.findByRole("link", { name: "View Plant Detection details" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: "Plant Detection" })
    ).toBeInTheDocument();
  });

  it("does not offer a dead repository link for private work", () => {
    renderWithI18n(<App />, { route: "/projects/accountant-aut" });
    expect(screen.getByText("Private project")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /source|repository/i })).not.toBeInTheDocument();
  });

  it("omits the file manager placeholder from the detail page", () => {
    renderWithI18n(<App />, { route: "/projects/file-manager" });
    expect(screen.getByText("Prototype · no public demo")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Personal Project" })).not.toBeInTheDocument();
  });

  it("shows a useful return path for an unknown project", () => {
    renderWithI18n(<App />, { route: "/projects/unknown" });
    expect(screen.getByRole("heading", { name: "Project not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "All projects" })).toHaveAttribute("href", "/projects");
  });

  it("lets readers pause and restart the Portfolio preview", () => {
    renderWithI18n(<App />, { route: "/projects/portfolio" });
    const project = PROJECTS.find((item) => item.id === "08");
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", project.previewImg);
    fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
    expect(image).toHaveAttribute("src", project.img);
    fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
    expect(image).toHaveAttribute("src", project.previewImg);
  });

  it("keeps the Portfolio preview still when reduced motion is requested", () => {
    motionPreference.reduced = true;
    renderWithI18n(<App />, { route: "/projects/portfolio" });
    const project = PROJECTS.find((item) => item.id === "08");
    expect(screen.getByRole("img")).toHaveAttribute("src", project.img);
    expect(screen.queryByRole("button", { name: /animation/i })).not.toBeInTheDocument();
  });

  it.each([false, true])("respects reduced motion %s on gallery hover", (reduced) => {
    motionPreference.reduced = reduced;
    const { container } = renderWithI18n(<App />, { route: "/projects" });
    const card = screen.getByRole("link", { name: "View Portfolio details" });
    const preview = () => container.querySelector('img[src$="portfolio-preview.webp"]');
    expect(preview()).toBeNull();
    fireEvent.pointerEnter(card);
    if (reduced) expect(preview()).toBeNull();
    else expect(preview()).toBeInTheDocument();
    fireEvent.pointerLeave(card);
    expect(preview()).toBeNull();
  });
});

import { describe, it, expect, afterEach } from "vitest";
import { act, screen, waitFor } from "@testing-library/react";
import { motionValue } from "framer-motion";
import { renderWithI18n } from "../../../../test-utils";
import i18n from "../../../../i18n";
import HomeStage from "../HomeStage";
import ProjectList from "../../Projects/ProjectList";

afterEach(async () => {
  await i18n.changeLanguage("en");
});

describe("HomeStage", () => {
  it("hides the destination image until the handoff and hides it again on reverse scroll", async () => {
    const visibility = motionValue("hidden");
    renderWithI18n(<ProjectList lead={{ visibility }} />);
    const destination = screen
      .getByRole("link", { name: /open waiki case study/i })
      .querySelector("figure > div");

    expect(destination).toHaveStyle({ visibility: "hidden" });

    act(() => visibility.set("visible"));
    await waitFor(() => expect(destination).toHaveStyle({ visibility: "visible" }));

    act(() => visibility.set("hidden"));
    await waitFor(() => expect(destination).toHaveStyle({ visibility: "hidden" }));
  });

  it("keeps the hero and the CV download", () => {
    renderWithI18n(<HomeStage onSelect={() => {}} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Théo Phan");
    expect(screen.getByRole("link", { name: /download cv/i })).toHaveAttribute(
      "href",
      "/cv_en.pdf"
    );
  });

  it("presents the four selected projects in order", () => {
    renderWithI18n(<HomeStage onSelect={() => {}} />);

    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(["Waiki", "TourDeParole", "IAJ Evades", "Network Dissection"]);
  });

  it("links each selected project's caption to its Reading page", () => {
    renderWithI18n(<HomeStage />);
    for (const [title, slug] of [
      ["TourDeParole", "tour-de-parole"],
      ["IAJ Evades", "iaj-evades"],
      ["Network Dissection", "network-dissection"],
    ]) {
      expect(screen.getByRole("link", { name: `Open ${title}` })).toHaveAttribute(
        "href",
        `/projects/${slug}`
      );
    }
  });

  it("links the first project's image and caption to its shareable case study", () => {
    renderWithI18n(<HomeStage onSelect={() => {}} />);
    expect(screen.getByRole("link", { name: /open waiki case study/i })).toHaveAttribute(
      "href",
      "/projects/waiki"
    );
    expect(screen.getByRole("link", { name: "Open Waiki" })).toHaveAttribute(
      "href",
      "/projects/waiki"
    );
  });

  it("keeps the French case study link localized before language synchronization", () => {
    renderWithI18n(<HomeStage onSelect={() => {}} />, { route: "/fr" });
    expect(screen.getByRole("link", { name: /open waiki case study/i })).toHaveAttribute(
      "href",
      "/fr/projects/waiki"
    );
  });

  it("keeps the section anchors the nav scrolls to", () => {
    const { container } = renderWithI18n(<HomeStage onSelect={() => {}} />);

    expect(container.querySelector("#home")).not.toBeNull();
    expect(container.querySelector("#projects")).not.toBeNull();
  });
});

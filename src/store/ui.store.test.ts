import { describe, expect, it } from "vitest";
import { SIDEBAR_WIDTH } from "@/constants/sidebar";
import { applyTheme, useUiStore } from "./ui.store";

describe("ui.store", () => {
  it("тема: явный выбор — data-theme, системная — без атрибута", () => {
    applyTheme("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    applyTheme("system");
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it("ширина сайдбара ограничена и сохраняется в localStorage", () => {
    const { setSidebarWidth } = useUiStore.getState();
    setSidebarWidth(320);
    expect(useUiStore.getState().sidebarWidth).toBe(320);
    expect(localStorage.getItem("eam:ui")).toContain('"sidebarWidth":320');

    setSidebarWidth(10);
    expect(useUiStore.getState().sidebarWidth).toBe(SIDEBAR_WIDTH.min);
    setSidebarWidth(5000);
    expect(useUiStore.getState().sidebarWidth).toBe(SIDEBAR_WIDTH.max);
    setSidebarWidth(SIDEBAR_WIDTH.initial);
  });
});

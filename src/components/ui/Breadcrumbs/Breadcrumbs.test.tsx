import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Breadcrumbs from "./Breadcrumbs";

describe("Breadcrumbs", () => {
  it("родительские разделы — ссылки, текущая страница — без ссылки, aria-current", () => {
    render(
      <MemoryRouter>
        <Breadcrumbs
          items={[
            { label: "Команда", to: "/team" },
            { label: "Мельников Роман Игоревич", to: "/employees/e05" },
          ]}
        />
      </MemoryRouter>,
    );
    const nav = screen.getByRole("navigation", { name: "Навигационная цепочка" });
    expect(within(nav).getByRole("link", { name: "Команда" })).toHaveAttribute("href", "/team");
    expect(within(nav).queryByRole("link", { name: /Мельников/ })).toBeNull();
    expect(within(nav).getByText("Мельников Роман Игоревич")).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});

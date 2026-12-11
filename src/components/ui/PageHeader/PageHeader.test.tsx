import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PageHeader from "./PageHeader";

describe("PageHeader", () => {
  it("заголовок — h1, подзаголовок и действия внутри шапки", () => {
    render(
      <PageHeader
        title="Отпуска"
        description="Баланс и заявки"
        meta={<span>2026</span>}
        actions={<button type="button">Новая заявка</button>}
      >
        <p>Сейчас у Громова</p>
      </PageHeader>,
    );
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("heading", { level: 1, name: "Отпуска" })).toBeInTheDocument();
    expect(header).toHaveTextContent("Баланс и заявки");
    expect(header).toHaveTextContent("2026");
    expect(within(header).getByRole("button", { name: "Новая заявка" })).toBeInTheDocument();
    expect(header).toHaveTextContent("Сейчас у Громова");
  });

  it("без подзаголовка и действий — только заголовок", () => {
    render(<PageHeader title="Сроки" />);
    const header = screen.getByRole("banner");
    expect(header.querySelectorAll("p")).toHaveLength(0);
    expect(within(header).queryByRole("button")).toBeNull();
  });
});

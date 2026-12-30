import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

beforeAll(() => {
  if (!window.matchMedia) {
    window.matchMedia = (query) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    });
  }
  window.scrollTo = () => {};
  if (!global.IntersectionObserver) {
    global.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

test("renders redesigned architecture home page", () => {
  render(
    <MemoryRouter initialEntries={["/"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: /where every design has a breath of life/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /switch to (dark|light) mode/i })
  ).toBeInTheDocument();
});

test("renders archive route with custom sort control", () => {
  render(
    <MemoryRouter initialEntries={["/portfolio"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("heading", { name: /selected works/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /sort archive/i })).toBeInTheDocument();
});

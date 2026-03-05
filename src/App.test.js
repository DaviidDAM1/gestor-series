import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders login form", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { name: /iniciar sesión|crear cuenta/i });
  expect(heading).toBeInTheDocument();
});

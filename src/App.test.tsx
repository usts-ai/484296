import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la page d accueil SaveursLive", () => {
  render(<App />);
  expect(screen.getByText("Stock live du menu")).toBeInTheDocument();
});

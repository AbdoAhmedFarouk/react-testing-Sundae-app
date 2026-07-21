import { fireEvent, render, screen } from "@testing-library/react";
import SummaryForm from "../SummaryForm";

test("testing checkbox", () => {
  render(<SummaryForm />);

  const checkbox = screen.getByRole("checkbox", { name: /terms/i });
  const button = screen.getByRole("button", { name: /order/i });
  expect(checkbox).not.toBeChecked();
  expect(button).toBeDisabled();

  fireEvent.click(checkbox);
  expect(checkbox).toBeChecked();
  expect(button).toBeEnabled();
});

test("Checkbox toggling button on clicking", () => {
  render(<SummaryForm />);

  const checkbox = screen.getByRole("checkbox", { name: /terms/i });
  const button = screen.getByRole("button", { name: /order/i });
  fireEvent.click(checkbox);
  expect(checkbox).toBeChecked();
  fireEvent.click(checkbox);
  expect(button).toBeDisabled();
});

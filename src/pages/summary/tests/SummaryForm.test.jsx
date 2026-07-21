import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SummaryForm from "../SummaryForm";

test("testing checkbox", async () => {
  render(<SummaryForm />);

  const checkbox = screen.getByRole("checkbox", { name: /terms/i });
  const button = screen.getByRole("button", { name: /order/i });
  const user = userEvent.setup();

  expect(checkbox).not.toBeChecked();
  expect(button).toBeDisabled();

  await user.click(checkbox);
  expect(checkbox).toBeChecked();
  expect(button).toBeEnabled();
});

test("Checkbox toggling button on clicking", async () => {
  render(<SummaryForm />);

  const checkbox = screen.getByRole("checkbox", { name: /terms/i });
  const button = screen.getByRole("button", { name: /order/i });
  const user = userEvent.setup();

  await user.click(checkbox);
  expect(checkbox).toBeChecked();
  await user.click(checkbox);
  expect(button).toBeDisabled();
});

test("popover response to hover", async () => {
  const user = userEvent.setup();
  render(<SummaryForm />);

  const nullPopover = screen.queryByText(
    /no ice cream will actually be delivered/i,
  );
  expect(nullPopover).not.toBeInTheDocument();

  const termsAndConditions = screen.getByText(/terms and conditions/i);
  await user.hover(termsAndConditions);

  const popover = screen.getByText(/no ice cream will actually be delivered/i);
  expect(popover).toBeInTheDocument();

  await user.unhover(termsAndConditions);
  expect(popover).not.toBeInTheDocument();
});

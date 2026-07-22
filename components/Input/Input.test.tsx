import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Input from "./Input";

describe("Input", () => {
  it("renders successfully with a label", () => {
    render(<Input label="Email" name="email" />);

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("associates the label with the input via name when id is omitted", () => {
    render(<Input label="Password" name="password" type="password" />);

    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("id", "password");
    expect(input).toHaveAttribute("type", "password");
  });

  it("uses an explicit id when provided", () => {
    render(<Input label="Email" id="login-email" name="email" />);

    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "login-email");
  });

  it("shows an error message and accessibility attributes when error is set", () => {
    render(
      <Input
        label="Email"
        name="email"
        error="Email is required."
        defaultValue=""
      />,
    );

    const input = screen.getByLabelText("Email");
    const error = screen.getByRole("alert");

    expect(error).toHaveTextContent("Email is required.");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "email-error");
  });

  it("does not render an error message when error is omitted", () => {
    render(<Input label="Email" name="email" />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "false",
    );
  });

  it("forwards user input changes", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(
      <Input label="Email" name="email" onChange={handleChange} />,
    );

    await user.type(screen.getByLabelText("Email"), "a");

    expect(handleChange).toHaveBeenCalled();
  });

  it("respects the disabled state", () => {
    render(<Input label="Email" name="email" disabled />);

    expect(screen.getByLabelText("Email")).toBeDisabled();
  });
});

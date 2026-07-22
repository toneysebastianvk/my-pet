import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import SignupForm from "./SignupForm";

describe("SignupForm", () => {
  async function fillValidSignupForm(user: ReturnType<typeof userEvent.setup>) {
    await user.type(screen.getByLabelText("First Name"), "Taylor");
    await user.type(screen.getByLabelText("Last Name"), "Morgan");
    await user.type(screen.getByLabelText("Email"), "owner@example.com");
    await user.type(screen.getByLabelText("Password"), "securepass");
    await user.type(screen.getByLabelText("Confirm Password"), "securepass");
    await user.selectOptions(screen.getByLabelText("Age Group"), "25–34");
    await user.type(screen.getByLabelText("Phone Number"), "555-123-4567");
  }

  it("renders all signup fields", () => {
    render(<SignupForm />);

    expect(screen.getByLabelText("First Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Last Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Age Group")).toBeInTheDocument();
    expect(screen.getByLabelText("Phone Number")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign up" })).toBeInTheDocument();
  });

  it("shows validation errors for empty fields", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);

    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(screen.getByText("First name is required.")).toBeInTheDocument();
    expect(screen.getByText("Last name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Password is required.")).toBeInTheDocument();
    expect(
      screen.getByText("Confirm password is required."),
    ).toBeInTheDocument();
    expect(screen.getByText("Age group is required.")).toBeInTheDocument();
    expect(screen.getByText("Phone number is required.")).toBeInTheDocument();
  });

  it("shows an error for an invalid email", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);

    await user.type(screen.getByLabelText("First Name"), "Taylor");
    await user.type(screen.getByLabelText("Last Name"), "Morgan");
    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.type(screen.getByLabelText("Password"), "securepass");
    await user.type(screen.getByLabelText("Confirm Password"), "securepass");
    await user.selectOptions(screen.getByLabelText("Age Group"), "25–34");
    await user.type(screen.getByLabelText("Phone Number"), "555-123-4567");
    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(
      screen.getByText("Enter a valid email address."),
    ).toBeInTheDocument();
  });

  it("shows an error when passwords do not match", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);

    await user.type(screen.getByLabelText("First Name"), "Taylor");
    await user.type(screen.getByLabelText("Last Name"), "Morgan");
    await user.type(screen.getByLabelText("Email"), "owner@example.com");
    await user.type(screen.getByLabelText("Password"), "securepass");
    await user.type(screen.getByLabelText("Confirm Password"), "different");
    await user.selectOptions(screen.getByLabelText("Age Group"), "25–34");
    await user.type(screen.getByLabelText("Phone Number"), "555-123-4567");
    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
  });

  it("shows an error for an invalid phone number", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);

    await user.type(screen.getByLabelText("First Name"), "Taylor");
    await user.type(screen.getByLabelText("Last Name"), "Morgan");
    await user.type(screen.getByLabelText("Email"), "owner@example.com");
    await user.type(screen.getByLabelText("Password"), "securepass");
    await user.type(screen.getByLabelText("Confirm Password"), "securepass");
    await user.selectOptions(screen.getByLabelText("Age Group"), "25–34");
    await user.type(screen.getByLabelText("Phone Number"), "123");
    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(
      screen.getByText("Enter a valid phone number."),
    ).toBeInTheDocument();
  });

  it("shows success status when inputs are valid", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);

    await fillValidSignupForm(user);
    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(screen.getByRole("status")).toHaveTextContent(/Looks good/i);
  });

  it("links to the login page", () => {
    render(<SignupForm />);

    expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute(
      "href",
      "/login",
    );
  });
});

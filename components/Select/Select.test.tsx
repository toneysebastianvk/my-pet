import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Select from "./Select";

describe("Select", () => {
  it("renders successfully with a label", () => {
    render(
      <Select label="Age Group" name="ageGroup" defaultValue="">
        <option value="">Select age group</option>
        <option value="25–34">25–34</option>
      </Select>,
    );

    expect(screen.getByLabelText("Age Group")).toBeInTheDocument();
  });

  it("associates the label with the select via name when id is omitted", () => {
    render(
      <Select label="Age Group" name="ageGroup" defaultValue="">
        <option value="">Select age group</option>
      </Select>,
    );

    expect(screen.getByLabelText("Age Group")).toHaveAttribute(
      "id",
      "ageGroup",
    );
  });

  it("uses an explicit id when provided", () => {
    render(
      <Select label="Age Group" id="signup-age" name="ageGroup" defaultValue="">
        <option value="">Select age group</option>
      </Select>,
    );

    expect(screen.getByLabelText("Age Group")).toHaveAttribute(
      "id",
      "signup-age",
    );
  });

  it("shows an error message and accessibility attributes when error is set", () => {
    render(
      <Select
        label="Age Group"
        name="ageGroup"
        error="Age group is required."
        defaultValue=""
      >
        <option value="">Select age group</option>
      </Select>,
    );

    const select = screen.getByLabelText("Age Group");
    const error = screen.getByRole("alert");

    expect(error).toHaveTextContent("Age group is required.");
    expect(select).toHaveAttribute("aria-invalid", "true");
    expect(select).toHaveAttribute("aria-describedby", "ageGroup-error");
  });

  it("does not render an error message when error is omitted", () => {
    render(
      <Select label="Age Group" name="ageGroup" defaultValue="">
        <option value="">Select age group</option>
      </Select>,
    );

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Age Group")).toHaveAttribute(
      "aria-invalid",
      "false",
    );
  });

  it("forwards user selection changes", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(
      <Select
        label="Age Group"
        name="ageGroup"
        onChange={handleChange}
        defaultValue=""
      >
        <option value="">Select age group</option>
        <option value="25–34">25–34</option>
      </Select>,
    );

    await user.selectOptions(screen.getByLabelText("Age Group"), "25–34");

    expect(handleChange).toHaveBeenCalled();
  });

  it("respects the disabled state", () => {
    render(
      <Select label="Age Group" name="ageGroup" disabled defaultValue="">
        <option value="">Select age group</option>
      </Select>,
    );

    expect(screen.getByLabelText("Age Group")).toBeDisabled();
  });
});

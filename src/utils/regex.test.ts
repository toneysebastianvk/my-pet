import { EMAIL_REGEX, PHONE_REGEX } from "./regex";

describe("EMAIL_REGEX", () => {
  it("matches a standard email address", () => {
    expect(EMAIL_REGEX.test("owner@example.com")).toBe(true);
  });

  it("rejects values without an @ domain", () => {
    expect(EMAIL_REGEX.test("not-an-email")).toBe(false);
  });
});

describe("PHONE_REGEX", () => {
  it("matches a phone number with formatting characters", () => {
    expect(PHONE_REGEX.test("+1 (555) 123-4567")).toBe(true);
  });

  it("rejects values with letters", () => {
    expect(PHONE_REGEX.test("555-CALL-ME")).toBe(false);
  });
});

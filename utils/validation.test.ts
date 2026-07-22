import {
  EMAIL_REGEX,
  PASSWORD_MIN_LENGTH,
  isValidEmail,
  isValidPassword,
  validateEmail,
  validatePassword,
} from "./validation";

describe("EMAIL_REGEX", () => {
  it("matches a standard email address", () => {
    expect(EMAIL_REGEX.test("owner@example.com")).toBe(true);
  });

  it("rejects values without an @ domain", () => {
    expect(EMAIL_REGEX.test("not-an-email")).toBe(false);
  });
});

describe("isValidEmail", () => {
  it("returns true for a valid email", () => {
    expect(isValidEmail("pet@my-pet.app")).toBe(true);
  });

  it("trims whitespace before validating", () => {
    expect(isValidEmail("  pet@my-pet.app  ")).toBe(true);
  });

  it("returns false for an empty string", () => {
    expect(isValidEmail("")).toBe(false);
  });

  it("returns false for an invalid email", () => {
    expect(isValidEmail("owner@")).toBe(false);
  });
});

describe("isValidPassword", () => {
  it("returns true when the password meets the minimum length", () => {
    expect(isValidPassword("a".repeat(PASSWORD_MIN_LENGTH))).toBe(true);
  });

  it("returns false when the password is too short", () => {
    expect(isValidPassword("short")).toBe(false);
  });
});

describe("validateEmail", () => {
  it("returns an error when email is empty", () => {
    expect(validateEmail("")).toBe("Email is required.");
  });

  it("returns an error when email is only whitespace", () => {
    expect(validateEmail("   ")).toBe("Email is required.");
  });

  it("returns an error when email is invalid", () => {
    expect(validateEmail("bad-email")).toBe("Enter a valid email address.");
  });

  it("returns null when email is valid", () => {
    expect(validateEmail("owner@example.com")).toBeNull();
  });
});

describe("validatePassword", () => {
  it("returns an error when password is empty", () => {
    expect(validatePassword("")).toBe("Password is required.");
  });

  it("returns an error when password is too short", () => {
    expect(validatePassword("1234567")).toBe(
      `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`,
    );
  });

  it("returns null when password is valid", () => {
    expect(validatePassword("securepass")).toBeNull();
  });
});

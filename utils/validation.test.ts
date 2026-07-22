import {
  AGE_GROUPS,
  EMAIL_REGEX,
  PASSWORD_MIN_LENGTH,
  PHONE_REGEX,
  isValidAgeGroup,
  isValidEmail,
  isValidPassword,
  isValidPhone,
  validateAgeGroup,
  validateConfirmPassword,
  validateEmail,
  validatePassword,
  validatePhone,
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

describe("validateConfirmPassword", () => {
  it("returns an error when confirm password is empty", () => {
    expect(validateConfirmPassword("securepass", "")).toBe(
      "Confirm password is required.",
    );
  });

  it("returns an error when passwords do not match", () => {
    expect(validateConfirmPassword("securepass", "different")).toBe(
      "Passwords do not match.",
    );
  });

  it("returns null when passwords match", () => {
    expect(validateConfirmPassword("securepass", "securepass")).toBeNull();
  });
});

describe("AGE_GROUPS", () => {
  it("includes the expected age group options", () => {
    expect(AGE_GROUPS).toEqual([
      "Under 18",
      "18–24",
      "25–34",
      "35–44",
      "45–54",
      "55+",
    ]);
  });
});

describe("isValidAgeGroup", () => {
  it("returns true for a known age group", () => {
    expect(isValidAgeGroup("25–34")).toBe(true);
  });

  it("returns false for an unknown value", () => {
    expect(isValidAgeGroup("teen")).toBe(false);
  });
});

describe("validateAgeGroup", () => {
  it("returns an error when age group is empty", () => {
    expect(validateAgeGroup("")).toBe("Age group is required.");
  });

  it("returns an error when age group is invalid", () => {
    expect(validateAgeGroup("teen")).toBe("Select a valid age group.");
  });

  it("returns null when age group is valid", () => {
    expect(validateAgeGroup("35–44")).toBeNull();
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

describe("isValidPhone", () => {
  it("returns true for a valid formatted phone number", () => {
    expect(isValidPhone("+1 (555) 123-4567")).toBe(true);
  });

  it("returns false when there are too few digits", () => {
    expect(isValidPhone("12345")).toBe(false);
  });

  it("returns false for an empty string", () => {
    expect(isValidPhone("")).toBe(false);
  });
});

describe("validatePhone", () => {
  it("returns an error when phone is empty", () => {
    expect(validatePhone("")).toBe("Phone number is required.");
  });

  it("returns an error when phone is only whitespace", () => {
    expect(validatePhone("   ")).toBe("Phone number is required.");
  });

  it("returns an error when phone is invalid", () => {
    expect(validatePhone("123")).toBe("Enter a valid phone number.");
  });

  it("returns null when phone is valid", () => {
    expect(validatePhone("555-123-4567")).toBeNull();
  });
});

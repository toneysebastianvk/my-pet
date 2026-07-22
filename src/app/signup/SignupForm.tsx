"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import Link from "next/link";

import Button from "@/components/Button/Button";
import Input from "@/components/Input/Input";
import Select from "@/components/Select/Select";
import {
  AGE_GROUPS,
  validateAgeGroup,
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
  validatePhone,
} from "@/utils/validation";

import styles from "./SignupForm.module.scss";

interface SignupFormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  ageGroup: string;
  phoneNumber: string;
}

interface SignupFormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  ageGroup?: string;
  phoneNumber?: string;
}

export default function SignupForm() {
  const [values, setValues] = useState<SignupFormValues>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    ageGroup: "",
    phoneNumber: "",
  });
  const [errors, setErrors] = useState<SignupFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSubmitted(false);

    if (errors[name as keyof SignupFormErrors]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: SignupFormErrors = {
      firstName: validateName(values.firstName, "First name") ?? undefined,
      lastName: validateName(values.lastName, "Last name") ?? undefined,
      email: validateEmail(values.email) ?? undefined,
      password: validatePassword(values.password) ?? undefined,
      confirmPassword:
        validateConfirmPassword(values.password, values.confirmPassword) ??
        undefined,
      ageGroup: validateAgeGroup(values.ageGroup) ?? undefined,
      phoneNumber: validatePhone(values.phoneNumber) ?? undefined,
    };

    setErrors(nextErrors);

    const hasErrors = Object.values(nextErrors).some(Boolean);
    setSubmitted(!hasErrors);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Input
        label="First Name"
        name="firstName"
        type="text"
        autoComplete="given-name"
        value={values.firstName}
        onChange={handleChange}
        error={errors.firstName}
        required
      />

      <Input
        label="Last Name"
        name="lastName"
        type="text"
        autoComplete="family-name"
        value={values.lastName}
        onChange={handleChange}
        error={errors.lastName}
        required
      />

      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        required
      />

      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        required
      />

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        value={values.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        required
      />

      <Select
        label="Age Group"
        name="ageGroup"
        value={values.ageGroup}
        onChange={handleChange}
        error={errors.ageGroup}
        required
      >
        <option value="">Select age group</option>
        {AGE_GROUPS.map((group) => (
          <option key={group} value={group}>
            {group}
          </option>
        ))}
      </Select>

      <Input
        label="Phone Number"
        name="phoneNumber"
        type="tel"
        autoComplete="tel"
        value={values.phoneNumber}
        onChange={handleChange}
        error={errors.phoneNumber}
        required
      />

      {submitted ? (
        <p className={styles.success} role="status">
          Looks good. Account creation will connect once the API is ready.
        </p>
      ) : null}

      <Button type="submit" className={styles.submit}>
        Sign up
      </Button>

      <p className={styles.footer}>
        Already have an account?{" "}
        <Link href="/login" className={styles.link}>
          Log in
        </Link>
      </p>
    </form>
  );
}

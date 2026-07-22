"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import Link from "next/link";

import Button from "@/components/Button/Button";
import Input from "@/components/Input/Input";
import { validateEmail, validatePassword } from "@/utils/validation";

import styles from "./LoginForm.module.scss";

interface LoginFormValues {
  email: string;
  password: string;
}

interface LoginFormErrors {
  email?: string;
  password?: string;
}

export default function LoginForm() {
  const [values, setValues] = useState<LoginFormValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSubmitted(false);

    if (errors[name as keyof LoginFormErrors]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: LoginFormErrors = {
      email: validateEmail(values.email) ?? undefined,
      password: validatePassword(values.password) ?? undefined,
    };

    setErrors(nextErrors);

    const hasErrors = Boolean(nextErrors.email || nextErrors.password);
    setSubmitted(!hasErrors);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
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
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        required
      />

      {submitted ? (
        <p className={styles.success} role="status">
          Looks good. Authentication will connect once the API is ready.
        </p>
      ) : null}

      <Button type="submit" className={styles.submit}>
        Log in
      </Button>

      <p className={styles.footer}>
        New here?{" "}
        <Link href="/signup" className={styles.link}>
          Create an account
        </Link>
      </p>
    </form>
  );
}

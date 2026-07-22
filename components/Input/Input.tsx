import type { ComponentPropsWithoutRef } from "react";

import styles from "./Input.module.scss";

export interface InputProps extends ComponentPropsWithoutRef<"input"> {
  label: string;
  error?: string;
}

export default function Input({
  label,
  error,
  id,
  className,
  ...rest
}: InputProps) {
  const inputId = id ?? rest.name;
  const errorId = inputId ? `${inputId}-error` : undefined;
  const classes = [styles.input, error ? styles.invalid : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className={classes}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

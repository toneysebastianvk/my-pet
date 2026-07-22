import type { ComponentPropsWithoutRef, ReactNode } from "react";

import styles from "./Select.module.scss";

export interface SelectProps extends ComponentPropsWithoutRef<"select"> {
  label: string;
  error?: string;
  children: ReactNode;
}

export default function Select({
  label,
  error,
  id,
  className,
  children,
  ...rest
}: SelectProps) {
  const selectId = id ?? rest.name;
  const errorId = selectId ? `${selectId}-error` : undefined;
  const classes = [styles.select, error ? styles.invalid : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={selectId}>
        {label}
      </label>
      <select
        id={selectId}
        className={classes}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      >
        {children}
      </select>
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

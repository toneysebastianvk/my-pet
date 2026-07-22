import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import styles from "./Button.module.scss";

type ButtonVariant = "primary" | "secondary";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type LinkOwnProps = Omit<
  ComponentPropsWithoutRef<typeof Link>,
  "href" | "className" | "children"
>;

type NativeButtonOwnProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "className" | "children"
>;

export type ButtonProps =
  | (ButtonBaseProps & { href: string } & LinkOwnProps)
  | (ButtonBaseProps & { href?: undefined } & NativeButtonOwnProps);

export default function Button(props: ButtonProps) {
  const { variant = "primary", className, children, href, ...rest } = props;
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} {...(rest as LinkOwnProps)}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as NativeButtonOwnProps;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}

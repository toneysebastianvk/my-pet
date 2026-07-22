import type { Metadata } from "next";

import LoginForm from "./LoginForm";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Log in | My Pet",
  description: "Log in to track vaccinations, weight, and boarding for your pet.",
};

export default function LoginPage() {
  return (
    <main className={styles.page}>
      <section className={styles.panel} aria-labelledby="login-heading">
        <h1 id="login-heading" className={styles.heading}>
          Welcome back
        </h1>
        <p className={styles.subtitle}>
          Log in to manage vaccines, weight history, and boarding.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}

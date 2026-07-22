import type { Metadata } from "next";

import SignupForm from "./SignupForm";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Sign up | My Pet",
  description:
    "Create an account to track vaccinations, weight, and boarding for your pet.",
};

export default function SignupPage() {
  return (
    <main className={styles.page}>
      <section className={styles.panel} aria-labelledby="signup-heading">
        <h1 id="signup-heading" className={styles.heading}>
          Create your account
        </h1>
        <p className={styles.subtitle}>
          Join My Pet to track vaccines, weight, and boarding.
        </p>
        <SignupForm />
      </section>
    </main>
  );
}

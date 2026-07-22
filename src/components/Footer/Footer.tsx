import Link from "next/link";

import styles from "./Footer.module.scss";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>
        &copy; {year} My Pet. All rights reserved.
      </p>

      <nav className={styles.links} aria-label="Legal">
        <Link href="#" className={styles.link}>
          Privacy
        </Link>
        <Link href="#" className={styles.link}>
          Terms
        </Link>
      </nav>
    </footer>
  );
}

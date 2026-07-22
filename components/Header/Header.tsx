import Link from "next/link";

import Button from "@/components/Button/Button";
import PawIcon from "@/components/PawIcon/PawIcon";

import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <span className={styles.badge} aria-hidden="true">
          <PawIcon size={20} />
        </span>
        My Pet
      </Link>

      <nav className={styles.nav} aria-label="Primary">
        <Link href="/login" className={styles.loginLink}>
          Login
        </Link>
        <Button href="/signup">Sign Up</Button>
      </nav>
    </header>
  );
}

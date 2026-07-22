import Button from "@/components/Button/Button";
import PawIcon from "@/components/PawIcon/PawIcon";

import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <span className={styles.badge} aria-hidden="true">
        <PawIcon size={40} />
      </span>

      <h1 className={styles.heading}>
        My Pet
        <span className={styles.headingDot} aria-hidden="true" />
      </h1>

      <span className={styles.underline} aria-hidden="true" />

      <p className={styles.tagline}>
        Track vaccines, weight &amp; boarding in one place.
      </p>

      <Button>Get Started</Button>
    </div>
  );
}

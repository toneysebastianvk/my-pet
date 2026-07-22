import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <span className={styles.badge} aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="7" cy="8" r="2.2" />
          <circle cx="12" cy="5.5" r="2.2" />
          <circle cx="17" cy="8" r="2.2" />
          <path d="M12 10.5c-3 0-6 2.3-6 5.2 0 1.8 1.6 3.3 3.6 3.3.9 0 1.5-.4 2.4-.4s1.5.4 2.4.4c2 0 3.6-1.5 3.6-3.3 0-2.9-3-5.2-6-5.2z" />
        </svg>
      </span>

      <h1 className={styles.heading}>
        My Pet
        <span className={styles.headingDot} aria-hidden="true" />
      </h1>

      <span className={styles.underline} aria-hidden="true" />

      <p className={styles.tagline}>
        Track vaccines, weight &amp; boarding in one place.
      </p>

      <button type="button" className={styles.cta}>
        Get Started
      </button>
    </div>
  );
}

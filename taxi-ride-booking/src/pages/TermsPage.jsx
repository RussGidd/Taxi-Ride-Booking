import styles from "./TermsPage.module.css";

function TermsPage() {
  return (
    <section className={styles.pageSection}>
      <h1 className={styles.pageTitle}>Terms of Service</h1>
      <p className={styles.pageText}>
        These terms describe basic usage expectations for booking rides and delivery services with Book_A_Taxi.
      </p>

      <h2 className={styles.sectionTitle}>Booking Estimates</h2>
      <p className={styles.pageText}>
        This app submits booking requests and does not guarantee instant dispatch. Estimates are preview values based
        on selected service type, time, and passenger count.
      </p>

      <h2 className={styles.sectionTitle}>Final Fare</h2>
      <p className={styles.pageText}>
        Final fare may vary from the estimate due to route conditions, waiting time, or requested trip adjustments.
      </p>

      <h2 className={styles.sectionTitle}>Cancellation Policy</h2>
      <p className={styles.pageText}>
        Cancellation terms are a project placeholder and may be updated in a future release.
      </p>

      <h2 className={styles.sectionTitle}>Rider Responsibilities</h2>
      <p className={styles.pageText}>
        Riders should provide accurate pickup and contact details, comply with local laws, and follow driver safety
        instructions.
      </p>

      <h2 className={styles.sectionTitle}>Safety</h2>
      <p className={styles.pageText}>
        If any trip condition feels unsafe, contact support and local emergency services as appropriate.
      </p>
    </section>
  );
}

export default TermsPage;

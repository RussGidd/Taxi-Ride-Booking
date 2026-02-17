import styles from "./PrivacyPage.module.css";

function PrivacyPage() {
  return (
    <section className={styles.pageSection}>
      <h1 className={styles.pageTitle}>Privacy Policy</h1>
      <p className={styles.pageText}>
        This project page explains what information Book_A_Taxi collects and how it is used for booking and support.
      </p>

      <h2 className={styles.sectionTitle}>Information We Collect</h2>
      <p className={styles.pageText}>
        We collect details you submit in forms, including full name, email address or phone number, pickup and
        drop-off details, ride date and time, and optional notes.
      </p>

      <h2 className={styles.sectionTitle}>Why We Collect It</h2>
      <p className={styles.pageText}>
        We use this information to review booking requests, confirm details, and reply to customer support questions.
      </p>

      <h2 className={styles.sectionTitle}>How We Handle Your Data</h2>
      <p className={styles.pageText}>
        We do not sell personal information. This demo app does not store real payment card data.
      </p>

      <h2 className={styles.sectionTitle}>Data Retention</h2>
      <p className={styles.pageText}>
        We retain request details only as needed to provide support and maintain service records.
      </p>

      <h2 className={styles.sectionTitle}>Privacy Questions</h2>
      <p className={styles.pageText}>
        For privacy questions, contact us at{" "}
        <a className={styles.inlineLink} href="mailto:support@book_a_taxi.com">
          support@book_a_taxi.com
        </a>
        .
      </p>
    </section>
  );
}

export default PrivacyPage;

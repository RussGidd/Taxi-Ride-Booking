import styles from "./AboutPage.module.css";

function AboutPage() {
  return (
    <section className={styles.pageSection}>
      <h1 className={styles.pageTitle}>About Book_A_Taxi</h1>
      <p className={styles.pageText}>
        We are a Denver-based transportation team focused on reliable local rides, airport pickups, and professional
        service across the Denver Metro Area. Our mission is to make booking a taxi simple for everyone.
      </p>
      <p className={styles.pageText}>
        Every ride is handled by licensed drivers and supported by a small operations team that cares about
        punctuality, safety, and comfort throughout Denver and nearby communities.
      </p>
    </section>
  );
}

export default AboutPage;

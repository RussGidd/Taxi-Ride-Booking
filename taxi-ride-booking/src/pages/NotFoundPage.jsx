import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <section className={styles.pageSection}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>The page you are looking for does not exist.</p>
      <Link className={styles.homeLink} to="/">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;

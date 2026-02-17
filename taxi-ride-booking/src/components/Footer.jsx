import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <section className={styles.brand}>
          <h3 className={styles.logo}>Book_A_Taxi</h3>
          <p className={styles.tagline}>
            Denver-ready rides for airport runs, local commutes, and Front Range schedules.
          </p>
        </section>

        <section>
          <h4 className={styles.columnTitle}>Explore</h4>
          <ul className={styles.links}>
            <li><Link className={styles.link} to="/services">Services</Link></li>
            <li><Link className={styles.link} to="/book">Book a Ride</Link></li>
            <li><Link className={styles.link} to="/contact">Contact</Link></li>
          </ul>
        </section>

        <section>
          <h4 className={styles.columnTitle}>Company</h4>
          <ul className={styles.links}>
            <li><Link className={styles.link} to="/about">About</Link></li>
            <li><Link className={styles.link} to="/privacy">Privacy</Link></li>
            <li><Link className={styles.link} to="/terms">Terms</Link></li>
          </ul>
        </section>
      </div>

      <div className={styles.bottomRow}>
        <span>Copyright {new Date().getFullYear()} Book_A_Taxi</span>
        <span>Support: 24/7</span>
      </div>
    </footer>
  );
}

export default Footer;

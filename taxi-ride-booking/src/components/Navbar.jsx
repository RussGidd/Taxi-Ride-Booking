import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <header className={styles.navbar}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to content
      </a>

      <NavLink to="/" className={styles.logo}>
        Book_A_Taxi
      </NavLink>

      <nav className={styles.navLinks}>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? `${styles.navLink} ${styles.active}`
              : styles.navLink
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) =>
            isActive
              ? `${styles.navLink} ${styles.active}`
              : styles.navLink
          }
        >
          Services
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? `${styles.navLink} ${styles.active}`
              : styles.navLink
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? `${styles.navLink} ${styles.active}`
              : styles.navLink
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/book"
          className={({ isActive }) =>
            isActive
              ? `${styles.navLink} ${styles.active}`
              : styles.navLink
          }
        >
          Book a Ride
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;

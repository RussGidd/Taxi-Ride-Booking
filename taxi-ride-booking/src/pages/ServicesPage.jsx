import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services";
import styles from "./ServicesPage.module.css";

function ServicesPage() {
  return (
    <section className={styles.pageSection}>
      <h1 className={styles.pageTitle}>Our Services</h1>
      <p className={styles.pageText}>Choose the ride style that matches your trip.</p>

      <div className={styles.servicesGrid}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            serviceTitle={service.title}
            serviceDescription={service.description}
            startingPrice={service.startingPrice}
          />
        ))}
      </div>

      <Link className={styles.bookButton} to="/book">
        Book a Ride
      </Link>
    </section>
  );
}

export default ServicesPage;

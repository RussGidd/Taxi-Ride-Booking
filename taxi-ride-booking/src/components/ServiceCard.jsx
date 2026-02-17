import { formatStartingPrice } from "../utils/formatters";
import styles from "./ServiceCard.module.css";

function ServiceCard({ serviceTitle, serviceDescription, startingPrice }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.serviceTitle}>{serviceTitle}</h3>
      <p className={styles.serviceDescription}>{serviceDescription}</p>
      <p className={styles.startingPrice}>{formatStartingPrice(startingPrice)}</p>
    </article>
  );
}

export default ServiceCard;

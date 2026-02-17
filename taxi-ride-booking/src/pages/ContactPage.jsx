import { useEffect, useRef, useState } from "react";
import styles from "./ContactPage.module.css";

const initialContactValues = {
  fullName: "",
  emailAddress: "",
  message: "",
};

function isValidEmail(emailValue) {
  // Beginner-friendly email check (not perfect, but good for projects)
  const emailPattern = /^\S+@\S+\.\S+$/;
  return emailPattern.test(String(emailValue || "").trim());
}

function validateContactForm(formValues) {
  const errors = {};

  const fullName = String(formValues.fullName || "").trim();
  const emailAddress = String(formValues.emailAddress || "").trim();
  const message = String(formValues.message || "").trim();

  if (!fullName) {
    errors.fullName = "Your name is required.";
  }

  if (!emailAddress) {
    errors.emailAddress = "Your email address is required.";
  } else if (!isValidEmail(emailAddress)) {
    errors.emailAddress = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "A message is required.";
  }

  return errors;
}

function ContactPage() {
  const [contactFormValues, setContactFormValues] = useState(initialContactValues);
  const [contactFormErrors, setContactFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const successMessageRef = useRef(null);

  useEffect(() => {
    if (successMessage && successMessageRef.current) {
      successMessageRef.current.focus();
    }
  }, [successMessage]);

  function handleInputChange(event) {
    const { name, value } = event.target;

    setContactFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));

    setContactFormErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    const errors = validateContactForm(contactFormValues);
    setContactFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setSuccessMessage("");
      return;
    }

    setSuccessMessage("Thanks! Your message was sent. We will reply soon.");
    setContactFormValues(initialContactValues);
    setContactFormErrors({});
  }

  return (
    <section className={styles.pageSection}>
      <h1 className={styles.pageTitle}>Contact Us</h1>
      <p className={styles.pageText}>Questions, support, or corporate requests.</p>

      <div className={styles.contactGrid}>
        <article className={styles.contactCard}>
          <h2>Email</h2>
          <p>support@book_a_taxi.com</p>
        </article>

        <article className={styles.contactCard}>
          <h2>Phone</h2>
          <p>(555) 111-7788</p>
        </article>

        <article className={styles.contactCard}>
          <h2>Office Hours</h2>
          <p>Mon-Sun, 24/7 Rider Support</p>
        </article>
      </div>

      <div className={styles.formSection}>
        <h2 className={styles.formTitle}>Send a Message</h2>

        {successMessage && (
          <p className={styles.successMessage} ref={successMessageRef} tabIndex="-1">
            {successMessage}
          </p>
        )}

        <form className={styles.contactForm} onSubmit={handleFormSubmit} noValidate>
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={contactFormValues.fullName}
            onChange={handleInputChange}
            placeholder="Your name"
            aria-invalid={Boolean(contactFormErrors.fullName)}
            aria-describedby={contactFormErrors.fullName ? "fullName-error" : undefined}
          />
          {contactFormErrors.fullName && (
            <p className={styles.errorText} id="fullName-error" role="alert">
              {contactFormErrors.fullName}
            </p>
          )}

          <label htmlFor="emailAddress">Email Address</label>
          <input
            id="emailAddress"
            name="emailAddress"
            type="email"
            value={contactFormValues.emailAddress}
            onChange={handleInputChange}
            placeholder="you@example.com"
            aria-invalid={Boolean(contactFormErrors.emailAddress)}
            aria-describedby={contactFormErrors.emailAddress ? "emailAddress-error" : undefined}
          />
          {contactFormErrors.emailAddress && (
            <p className={styles.errorText} id="emailAddress-error" role="alert">
              {contactFormErrors.emailAddress}
            </p>
          )}

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={contactFormValues.message}
            onChange={handleInputChange}
            placeholder="How can we help?"
            aria-invalid={Boolean(contactFormErrors.message)}
            aria-describedby={contactFormErrors.message ? "message-error" : undefined}
          />
          {contactFormErrors.message && (
            <p className={styles.errorText} id="message-error" role="alert">
              {contactFormErrors.message}
            </p>
          )}

          <button className={styles.submitButton} type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactPage;

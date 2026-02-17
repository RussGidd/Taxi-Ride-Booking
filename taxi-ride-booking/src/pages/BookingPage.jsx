import { useMemo, useRef, useState } from "react";
import services from "../data/services";
import { validateBooking } from "../utils/validators";
import styles from "./BookingPage.module.css";

const initialFormValues = {
  serviceType: "",
  pickupLocation: "",
  dropoffLocation: "",
  rideDate: "",
  rideTime: "",
  passengerCount: "1",
  fullName: "",
  emailAddress: "",
  phoneNumber: "",
  flightNumber: "",
  specialInstructions: "",
};

function getHourNumberFromTimeString(timeString) {
  // timeString usually looks like "17:30"
  if (!timeString) return null;
  const [hourText] = timeString.split(":");
  const hourNumber = Number(hourText);
  return Number.isInteger(hourNumber) ? hourNumber : null;
}

function isPeakHour(timeString) {
  const hourNumber = getHourNumberFromTimeString(timeString);
  if (hourNumber === null) return false;
  return hourNumber >= 17 && hourNumber <= 19;
}

function BookingPage() {
  const [bookingFormValues, setBookingFormValues] = useState(initialFormValues);
  const [bookingErrors, setBookingErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);

  const formTopRef = useRef(null);

  const selectedService = useMemo(() => {
    return services.find((service) => service.title === bookingFormValues.serviceType) || null;
  }, [bookingFormValues.serviceType]);

  const isCourierService = selectedService?.title === "Courier Delivery";
  const isAccessibleService = selectedService?.title === "Accessible Ride";
  const isAirportService = selectedService?.title === "Airport Transfer";

  const passengerCountNumber = Number(bookingFormValues.passengerCount);
  const basePrice = selectedService?.startingPrice ?? 0;
  const peakHourApplied = isPeakHour(bookingFormValues.rideTime);

  const estimatedPrice = useMemo(() => {
    if (!selectedService) return null;

    const extraPassengers = Math.max(0, (Number.isFinite(passengerCountNumber) ? passengerCountNumber : 1) - 1);
    const extraPassengerFee = extraPassengers * 3;
    const peakHourFee = peakHourApplied ? 5 : 0;

    return basePrice + extraPassengerFee + peakHourFee;
  }, [selectedService, basePrice, passengerCountNumber, peakHourApplied]);

  function handleInputChange(event) {
    const { name, value } = event.target;

    // If they are changing fields after a failed submit, we keep field-level errors clearing as you already do.
    // But if they change the service type, treat it like "estimate browsing" and hide the error summary again.
    if (name === "serviceType") {
      setHasTriedSubmit(false);
      setIsSubmitted(false);
      setBookingErrors({});
    } else {
      // Clear field error while user is fixing input
      setBookingErrors((previousErrors) => ({ ...previousErrors, [name]: "" }));
    }

    setBookingFormValues((previousValues) => {
      // If user switches to Courier Delivery, passenger count should be 1 (simple rule for a starter app)
      if (name === "serviceType") {
        const nextValues = { ...previousValues, [name]: value };

        if (value === "Courier Delivery") {
          nextValues.passengerCount = "1";
        }

        // Clear flight number if they leave Airport Transfer
        if (value !== "Airport Transfer") {
          nextValues.flightNumber = "";
        }

        return nextValues;
      }

      return { ...previousValues, [name]: value };
    });

  }

  function handleFormSubmit(event) {
    event.preventDefault();
    setHasTriedSubmit(true);

    const currentErrors = validateBooking(bookingFormValues);

    // If Courier Delivery, we keep passengerCount locked to 1 and ignore passenger validation edge cases
    if (isCourierService) {
      delete currentErrors.passengerCount;
    }

    setBookingErrors(currentErrors);

    if (Object.keys(currentErrors).length > 0) {
      setIsSubmitted(false);

      // “Real app” feel: scroll user to the top where errors start
      if (formTopRef.current) {
        formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    setIsSubmitted(true);
    setBookingFormValues(initialFormValues);
    setBookingErrors({});
    setHasTriedSubmit(false);

    if (formTopRef.current) {
      formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const pickupLabel = isCourierService ? "Pickup Address" : "Pickup Location";
  const dropoffLabel = isCourierService ? "Delivery Address" : "Drop-off Location";
  const specialInstructionsLabel = isCourierService ? "Package Details" : "Special Instructions";
  const hasFormErrors = Object.keys(bookingErrors).length > 0;

  const errorFieldDetails = [
    { name: "serviceType", inputId: "serviceType", label: "Service Type" },
    { name: "pickupLocation", inputId: "pickupLocation", label: pickupLabel },
    { name: "dropoffLocation", inputId: "dropoffLocation", label: dropoffLabel },
    { name: "rideDate", inputId: "rideDate", label: isCourierService ? "Pickup Date" : "Ride Date" },
    { name: "rideTime", inputId: "rideTime", label: isCourierService ? "Pickup Time" : "Ride Time" },
    { name: "passengerCount", inputId: "passengerCount", label: "Passenger Count" },
    { name: "fullName", inputId: "fullName", label: "Full Name" },
    { name: "emailAddress", inputId: "emailAddress", label: "Email Address" },
    { name: "phoneNumber", inputId: "phoneNumber", label: "Phone Number" },
  ];

  const visibleErrorLinks = errorFieldDetails
    .filter((fieldDetail) => {
      if (isCourierService && fieldDetail.name === "passengerCount") return false;
      return Boolean(bookingErrors[fieldDetail.name]);
    })
    .slice(0, 3);

  return (
    <section className={styles.pageSection} ref={formTopRef}>
      <h1 className={styles.pageTitle}>{isCourierService ? "Schedule a Delivery" : "Book a Ride"}</h1>

      {isSubmitted && (
        <p className={styles.successMessage}>
          {isCourierService
            ? "Delivery request sent. We will confirm pickup details shortly."
            : "Booking request sent. A team member will contact you shortly."}
        </p>
      )}

      {hasTriedSubmit && hasFormErrors && (
        <div className={styles.errorSummary} role="alert" aria-live="polite">
          <p className={styles.errorSummaryTitle}>Please fix the fields below:</p>
          <ul className={styles.errorSummaryList}>
            {visibleErrorLinks.map((fieldDetail) => (
              <li key={fieldDetail.name}>
                <a
                  className={styles.errorSummaryLink}
                  href={`#${fieldDetail.inputId}`}
                  onClick={(event) => {
                    event.preventDefault();
                    const targetElement = document.getElementById(fieldDetail.inputId);
                    if (targetElement) targetElement.focus();
                  }}
                >
                  {fieldDetail.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.pageGrid}>
        <form className={styles.bookingForm} onSubmit={handleFormSubmit} noValidate>
          <label htmlFor="serviceType">Service Type <span className={styles.requiredMark}>*</span></label>
          <select
            id="serviceType"
            name="serviceType"
            value={bookingFormValues.serviceType}
            onChange={handleInputChange}
            className={bookingErrors.serviceType ? styles.invalidInput : ""}
            aria-invalid={Boolean(bookingErrors.serviceType)}
            aria-describedby={bookingErrors.serviceType ? "serviceType-error" : undefined}
            aria-required="true"
          >
            <option value="">Select a service...</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {bookingErrors.serviceType && (
            <p className={styles.errorText} id="serviceType-error" role="alert">
              {bookingErrors.serviceType}
            </p>
          )}

          <label htmlFor="pickupLocation">{pickupLabel} <span className={styles.requiredMark}>*</span></label>
          <input
            id="pickupLocation"
            name="pickupLocation"
            type="text"
            value={bookingFormValues.pickupLocation}
            onChange={handleInputChange}
            className={bookingErrors.pickupLocation ? styles.invalidInput : ""}
            placeholder={isCourierService ? "Where should we pick up the package?" : "Where should we pick you up?"}
            aria-invalid={Boolean(bookingErrors.pickupLocation)}
            aria-describedby={bookingErrors.pickupLocation ? "pickupLocation-error" : undefined}
            aria-required="true"
          />
          {bookingErrors.pickupLocation && (
            <p className={styles.errorText} id="pickupLocation-error" role="alert">
              {bookingErrors.pickupLocation}
            </p>
          )}

          <label htmlFor="dropoffLocation">{dropoffLabel} <span className={styles.requiredMark}>*</span></label>
          <input
            id="dropoffLocation"
            name="dropoffLocation"
            type="text"
            value={bookingFormValues.dropoffLocation}
            onChange={handleInputChange}
            className={bookingErrors.dropoffLocation ? styles.invalidInput : ""}
            placeholder={isCourierService ? "Where should we deliver it?" : "Where are you going?"}
            aria-invalid={Boolean(bookingErrors.dropoffLocation)}
            aria-describedby={bookingErrors.dropoffLocation ? "dropoffLocation-error" : undefined}
            aria-required="true"
          />
          {bookingErrors.dropoffLocation && (
            <p className={styles.errorText} id="dropoffLocation-error" role="alert">
              {bookingErrors.dropoffLocation}
            </p>
          )}

          <div className={styles.twoColumnRow}>
            <div className={styles.fieldBlock}>
              <label htmlFor="rideDate">{isCourierService ? "Pickup Date" : "Ride Date"} <span className={styles.requiredMark}>*</span></label>
              <input
                id="rideDate"
                name="rideDate"
                type="date"
                value={bookingFormValues.rideDate}
                onChange={handleInputChange}
                className={bookingErrors.rideDate ? styles.invalidInput : ""}
                aria-invalid={Boolean(bookingErrors.rideDate)}
                aria-describedby={bookingErrors.rideDate ? "rideDate-error" : undefined}
                aria-required="true"
              />
              {bookingErrors.rideDate && (
                <p className={styles.errorText} id="rideDate-error" role="alert">
                  {bookingErrors.rideDate}
                </p>
              )}
            </div>

            <div className={styles.fieldBlock}>
              <label htmlFor="rideTime">{isCourierService ? "Pickup Time" : "Ride Time"} <span className={styles.requiredMark}>*</span></label>
              <input
                id="rideTime"
                name="rideTime"
                type="time"
                value={bookingFormValues.rideTime}
                onChange={handleInputChange}
                className={bookingErrors.rideTime ? styles.invalidInput : ""}
                aria-invalid={Boolean(bookingErrors.rideTime)}
                aria-describedby={bookingErrors.rideTime ? "rideTime-error" : undefined}
                aria-required="true"
              />
              {bookingErrors.rideTime && (
                <p className={styles.errorText} id="rideTime-error" role="alert">
                  {bookingErrors.rideTime}
                </p>
              )}
            </div>
          </div>

          {!isCourierService && (
            <>
              <label htmlFor="passengerCount">Passenger Count <span className={styles.requiredMark}>*</span></label>
              <input
                id="passengerCount"
                name="passengerCount"
                type="number"
                min="1"
                max="6"
                value={bookingFormValues.passengerCount}
                onChange={handleInputChange}
                className={bookingErrors.passengerCount ? styles.invalidInput : ""}
                aria-invalid={Boolean(bookingErrors.passengerCount)}
                aria-describedby={bookingErrors.passengerCount ? "passengerCount-error" : undefined}
                aria-required="true"
              />
              {bookingErrors.passengerCount && (
                <p className={styles.errorText} id="passengerCount-error" role="alert">
                  {bookingErrors.passengerCount}
                </p>
              )}
            </>
          )}

          {isAirportService && (
            <>
              <label htmlFor="flightNumber">Flight Number (optional)</label>
              <input
                id="flightNumber"
                name="flightNumber"
                type="text"
                value={bookingFormValues.flightNumber}
                onChange={handleInputChange}
                placeholder="Example: DL1234"
              />
              <p className={styles.helperText}>
                Optional, but helpful for tracking delays and arrival time.
              </p>
            </>
          )}

          <label htmlFor="fullName">Full Name <span className={styles.requiredMark}>*</span></label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={bookingFormValues.fullName}
            onChange={handleInputChange}
            className={bookingErrors.fullName ? styles.invalidInput : ""}
            placeholder="First and last name"
            aria-invalid={Boolean(bookingErrors.fullName)}
            aria-describedby={bookingErrors.fullName ? "fullName-error" : undefined}
            aria-required="true"
          />
          {bookingErrors.fullName && (
            <p className={styles.errorText} id="fullName-error" role="alert">
              {bookingErrors.fullName}
            </p>
          )}

          <div className={styles.twoColumnRow}>
            <div className={styles.fieldBlock}>
              <label htmlFor="emailAddress">Email Address</label>
              <input
                id="emailAddress"
                name="emailAddress"
                type="email"
                value={bookingFormValues.emailAddress}
                onChange={handleInputChange}
                className={bookingErrors.emailAddress ? styles.invalidInput : ""}
                placeholder="you@example.com"
                aria-invalid={Boolean(bookingErrors.emailAddress)}
                aria-describedby={bookingErrors.emailAddress ? "emailAddress-error" : undefined}
              />
              {bookingErrors.emailAddress && (
                <p className={styles.errorText} id="emailAddress-error" role="alert">
                  {bookingErrors.emailAddress}
                </p>
              )}
            </div>

            <div className={styles.fieldBlock}>
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                value={bookingFormValues.phoneNumber}
                onChange={handleInputChange}
                className={bookingErrors.phoneNumber ? styles.invalidInput : ""}
                placeholder="(555) 111-7788"
                aria-invalid={Boolean(bookingErrors.phoneNumber)}
                aria-describedby={bookingErrors.phoneNumber ? "phoneNumber-error" : undefined}
              />
              {bookingErrors.phoneNumber && (
                <p className={styles.errorText} id="phoneNumber-error" role="alert">
                  {bookingErrors.phoneNumber}
                </p>
              )}
            </div>
          </div>

          <label htmlFor="specialInstructions">{specialInstructionsLabel}</label>
          <textarea
            id="specialInstructions"
            name="specialInstructions"
            rows="4"
            value={bookingFormValues.specialInstructions}
            onChange={handleInputChange}
            placeholder={
              isCourierService
                ? "Size, weight, fragile items, or delivery instructions..."
                : "Gate codes, luggage notes, meeting point, etc..."
            }
          />

          {isAccessibleService && (
            <p className={styles.helperText}>
              Tip: Include accessibility details (wheelchair type, ramp needs, extra boarding time).
            </p>
          )}

          <button className={styles.submitButton} type="submit">
            {isCourierService ? "Submit Delivery Request" : "Submit Booking"}
          </button>
        </form>

        <aside className={styles.estimateCard}>
          <h2 className={styles.estimateTitle}>
            {isCourierService ? "Delivery Estimate" : "Fare Estimate"}
          </h2>
          <p className={styles.estimateMuted}>Updates instantly as you edit.</p>

          {!selectedService ? (
            <p className={styles.estimateMuted}>Choose a service to see an estimate.</p>
          ) : (
            <>
              <p className={styles.estimateBig}>
                {estimatedPrice === null ? "-" : `$${estimatedPrice.toFixed(2)}`}
              </p>

              <ul className={styles.estimateList}>
                <li>Base: ${basePrice.toFixed(2)}</li>
                {!isCourierService && (
                  <li>Extra passengers: +$3 each (after the first)</li>
                )}
                <li>
                  {peakHourApplied
                    ? "Peak hour fee applied: +$5"
                    : "Peak hour fee: +$5 (only 5-7pm)"}
                </li>
              </ul>

              <p className={styles.estimateFootnote}>
                This is an estimate only. Final price may vary.
              </p>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

export default BookingPage;

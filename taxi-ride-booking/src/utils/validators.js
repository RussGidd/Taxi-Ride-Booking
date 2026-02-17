function hasText(value) {
  return String(value || "").trim().length > 0;
}

function getTodayDateString() {
  const todayDate = new Date();
  const yearNumber = todayDate.getFullYear();
  const monthNumber = String(todayDate.getMonth() + 1).padStart(2, "0");
  const dayNumber = String(todayDate.getDate()).padStart(2, "0");
  return `${yearNumber}-${monthNumber}-${dayNumber}`;
}

export function validateBooking(formValues) {
  const bookingErrors = {};

  const serviceType = String(formValues.serviceType || "").trim();
  const pickupLocation = String(formValues.pickupLocation || "").trim();
  const dropoffLocation = String(formValues.dropoffLocation || "").trim();
  const rideDate = String(formValues.rideDate || "").trim();
  const rideTime = String(formValues.rideTime || "").trim();
  const passengerCount = Number(formValues.passengerCount);
  const fullName = String(formValues.fullName || "").trim();
  const emailAddress = String(formValues.emailAddress || "").trim();
  const phoneNumber = String(formValues.phoneNumber || "").trim();

  if (!hasText(serviceType)) {
    bookingErrors.serviceType = "Please select a service type.";
  }

  if (!hasText(pickupLocation)) {
    bookingErrors.pickupLocation = "Pickup location is required.";
  }

  if (!hasText(dropoffLocation)) {
    bookingErrors.dropoffLocation = "Dropoff location is required.";
  }

  if (hasText(pickupLocation) && hasText(dropoffLocation)) {
    if (pickupLocation.toLowerCase() === dropoffLocation.toLowerCase()) {
      bookingErrors.dropoffLocation = "Drop-off must be different from pickup.";
    }
  }

  if (!hasText(rideDate)) {
    bookingErrors.rideDate = "Ride date is required.";
  } else if (rideDate < getTodayDateString()) {
    bookingErrors.rideDate = "Ride date cannot be in the past.";
  }

  if (!hasText(rideTime)) {
    bookingErrors.rideTime = "Ride time is required.";
  }

  if (!Number.isInteger(passengerCount)) {
    bookingErrors.passengerCount = "Passenger count is required.";
  } else if (passengerCount < 1 || passengerCount > 6) {
    bookingErrors.passengerCount = "Passenger count must be between 1 and 6.";
  }

  if (!hasText(fullName)) {
    bookingErrors.fullName = "Full name is required.";
  }

  if (!hasText(emailAddress) && !hasText(phoneNumber)) {
    bookingErrors.emailAddress = "Email or phone number is required.";
    bookingErrors.phoneNumber = "Phone number or email is required.";
  }

  return bookingErrors;
}

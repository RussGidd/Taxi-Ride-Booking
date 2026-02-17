export function formatStartingPrice(priceValue) {
  return `Starting at $${Number(priceValue).toFixed(2)}`;
}

export function formatPassengerLabel(passengerCount) {
  return `${passengerCount} passenger${passengerCount === 1 ? "" : "s"}`;
}

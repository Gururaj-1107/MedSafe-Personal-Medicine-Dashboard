export function getExpiryStatus(expiryDate) {
  const today = new Date();
  const expiry = new Date(expiryDate);

  const diffTime = expiry - today;
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (daysLeft < 0) {
    return { label: "Expired", type: "expired" };
  }
  if (daysLeft <= 7) {
    return { label: "Expiring in 7 days", type: "danger" };
  }
  if (daysLeft <= 30) {
    return { label: "Expiring in 30 days", type: "warning" };
  }
  return { label: "Safe", type: "safe" };
}

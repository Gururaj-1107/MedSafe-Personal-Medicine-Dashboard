import { getExpiryStatus } from "../utils/expiryUtils";

export default function ExpiryBanner({ medicines }) {
  const alerts = medicines.filter((m) => {
    const s = getExpiryStatus(m.expiry);
    return s.type === "expired" || s.type === "danger";
  });

  if (alerts.length === 0) return null;

  return (
    <div className="alert-banner">
      ⚠️ You have {alerts.length} medicine(s) that are expired or expiring soon.
    </div>
  );
}

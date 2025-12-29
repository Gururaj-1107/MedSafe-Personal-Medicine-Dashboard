export function openGoogleCalendarEvent(medicineName, expiryDate) {
  // Convert YYYY-MM-DD → YYYYMMDD
  const date = expiryDate.replace(/-/g, "");

  const title = `Medicine Expiry: ${medicineName}`;
  const details = "Medicine expiry reminder added by MedSafe";

  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&dates=${date}/${date}&details=${encodeURIComponent(details)}`;

  // Open Google Calendar in new tab
  window.open(url, "_blank");
}

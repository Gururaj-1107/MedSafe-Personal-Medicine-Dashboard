export async function createCalendarEvent({ title, description, date }) {
  const token = localStorage.getItem("googleAccessToken");
  if (!token) return;

  const event = {
    summary: title,
    description,
    start: {
      date,
    },
    end: {
      date,
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: "popup", minutes: 60 * 24 * 30 }, // 30 days
        { method: "popup", minutes: 60 * 24 * 7 }, // 7 days
        { method: "popup", minutes: 60 * 24 }, // 1 day
      ],
    },
  };

  await fetch(
    "https://www.googleapis.com/calendar/v3/calendars/primary/events",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(event),
    }
  );
}

import { useState } from "react";
import { useMedicines } from "../context/MedicineContext";
import { openGoogleCalendarEvent } from "../utils/calendarLink";

export default function AddMedicine() {
  const { addMedicine } = useMedicines();
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");

  const submit = async () => {
    if (!name || !expiry) {
      alert("Fill all fields");
      return;
    }

    // 1️⃣ Save medicine to database
    await addMedicine({
      name,
      expiry,
      source: "Manual",
    });

    // 2️⃣ Open Google Calendar with pre-filled event
    openGoogleCalendarEvent(name, expiry);

    // 3️⃣ Reset form
    setName("");
    setExpiry("");

    alert("Medicine added. Calendar event ready to save!");
  };

  return (
    <div className="page">
      <h2>Add Medicine</h2>

      <input
        placeholder="Medicine name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="date"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
      />

      <button onClick={submit}>Add</button>
    </div>
  );
}

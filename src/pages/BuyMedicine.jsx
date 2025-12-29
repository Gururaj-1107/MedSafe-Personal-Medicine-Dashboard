import { useMedicines } from "../context/MedicineContext";

const storeMedicines = [
  { name: "Paracetamol" },
  { name: "Azithromycin" },
  { name: "Vitamin C" },
];

export default function BuyMedicine() {
  const { addMedicine } = useMedicines();

  const buy = (name) => {
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 2);

    addMedicine({
      name,
      expiry: expiry.toISOString().split("T")[0],
      source: "Purchased",
    });

    // NOTE: Buy button only adds to inventory.
    // ❌ No calendar reminder created (as per requirement).
    alert(`${name} added to inventory`);
  };

  return (
    <div className="page buy-page">
      <h2>Buy Medicines</h2>

      {/* 🧱 Medicine Grid */}
      <div className="buy-grid">
        {storeMedicines.map((m, i) => (
          <div key={i} className="buy-card">
            <h4>{m.name}</h4>
            <button className="buy-btn" onClick={() => buy(m.name)}>
              🛒 Buy
            </button>
          </div>
        ))}
      </div>

      {/* 🌿 PharmEasy Redirect */}
      <div className="pharmeasy-wrapper">
        <a
          href="https://pharmeasy.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="pharmeasy-btn"
        >
          Visit PharmEasy
        </a>
      </div>
    </div>
  );
}

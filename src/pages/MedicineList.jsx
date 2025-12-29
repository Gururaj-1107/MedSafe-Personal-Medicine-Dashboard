import { useMedicines } from "../context/MedicineContext";
import { getExpiryStatus } from "../utils/expiryUtils";

export default function MedicineList() {
  const { medicines, deleteMedicine } = useMedicines();

  if (!medicines.length) {
    return <p className="empty-text">No medicines added yet.</p>;
  }

  return (
    <div className="medicine-list">
      {medicines.map((m) => {
        const status = getExpiryStatus(m.expiry);

        return (
          <div key={m.id} className={`med-card ${status.type}`}>
            <div className="med-info">
              <h4>{m.name}</h4>
              <p>Expiry: {m.expiry}</p>
              <small className="med-source">{m.source}</small>
            </div>

            <div className="med-actions">
              <span className="status-badge">{status.label}</span>

              <button
                className="delete-btn"
                title="Delete medicine"
                onClick={() => {
                  if (window.confirm("Delete this medicine?")) {
                    deleteMedicine(m.id);
                  }
                }}
              >
                🗑️
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

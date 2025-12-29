import { useMedicines } from "../context/MedicineContext";
import ExpiryBanner from "../components/ExpiryBanner";
import { getExpiryStatus } from "../utils/expiryUtils";
import DashboardCharts from "../components/DashboardCharts";

export default function Dashboard() {
  const { medicines } = useMedicines();

  const expiredCount = medicines.filter(
    (m) => getExpiryStatus(m.expiry).type === "expired"
  ).length;

  const expiringSoonCount = medicines.filter((m) => {
    const type = getExpiryStatus(m.expiry).type;
    return type === "danger" || type === "warning";
  }).length;

  return (
    <>
      {/* 🔔 ALERT BANNER */}
      <ExpiryBanner medicines={medicines} />

      {/* 🏠 HERO */}
      <div className="dashboard-hero">
        <h1>MedSafe</h1>
        <p>Your personal medicine safety dashboard</p>
      </div>

      {/* 📊 DASHBOARD CARDS */}
      <div className="dashboard">
        <div className="card">
          <h3>Total Medicines</h3>
          <p>{medicines.length}</p>
        </div>

        <div className="card">
          <h3>Expiring Soon</h3>
          <p>{expiringSoonCount}</p>
        </div>

        <div className="card">
          <h3>Expired</h3>
          <p>{expiredCount}</p>
        </div>
      </div>

      {/* 📈 DASHBOARD CHARTS */}
      <DashboardCharts
        total={medicines.length}
        expiringSoon={expiringSoonCount}
        expired={expiredCount}
      />
    </>
  );
}

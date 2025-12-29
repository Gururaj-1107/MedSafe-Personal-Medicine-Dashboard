import { useState } from "react";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddMedicine from "./pages/AddMedicine";
import BuyMedicine from "./pages/BuyMedicine";
import MedicineList from "./pages/MedicineList";
import Login from "./pages/Login";

export default function App() {
  const { user } = useAuth();
  const [page, setPage] = useState("dashboard");

  if (!user) return <Login />;

  return (
    <>
      <Navbar setPage={setPage} />
      {page === "dashboard" && <Dashboard />}
      {page === "add" && <AddMedicine />}
      {page === "buy" && <BuyMedicine />}
      {page === "list" && <MedicineList />}
    </>
  );
}

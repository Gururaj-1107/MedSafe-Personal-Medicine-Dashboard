import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useAuth } from "./AuthContext";

const MedicineContext = createContext();

export function MedicineProvider({ children }) {
  const { user } = useAuth();
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    if (!user) {
      setMedicines([]);
      return;
    }

    const fetchMedicines = async () => {
      const q = query(
        collection(db, "users", user.uid, "medicines"),
        orderBy("createdAt", "desc")
      );

      const snap = await getDocs(q);
      setMedicines(
        snap.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }))
      );
    };

    fetchMedicines();
  }, [user]);

  // ✅ ADD MEDICINE
  const addMedicine = async (medicine) => {
    if (!user) return;

    const docRef = await addDoc(
      collection(db, "users", user.uid, "medicines"),
      {
        ...medicine,
        createdAt: new Date(),
      }
    );

    setMedicines((prev) => [
      { id: docRef.id, ...medicine, createdAt: new Date() },
      ...prev,
    ]);
  };

  // ✅ DELETE MEDICINE (THIS WAS MISSING / MISPLACED)
  const deleteMedicine = async (id) => {
    if (!user) return;

    await deleteDoc(doc(db, "users", user.uid, "medicines", id));

    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <MedicineContext.Provider
      value={{ medicines, addMedicine, deleteMedicine }}
    >
      {children}
    </MedicineContext.Provider>
  );
}

export const useMedicines = () => useContext(MedicineContext);

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC3OuxpGzi5AoZjFI4fSzLbWC3qL3oRC04",
  authDomain: "medsafe-ai.firebaseapp.com",
  projectId: "medsafe-ai",
  storageBucket: "medsafe-ai.firebasestorage.app",
  messagingSenderId: "812599063468",
  appId: "1:812599063468:web:6a5c7d63da3e233a7a8009",
};

const app = initializeApp(firebaseConfig);

// 🔐 AUTH
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

// ✅ REQUIRED: request Calendar permission
provider.addScope("https://www.googleapis.com/auth/calendar.events");

// ✅ REQUIRED: force Google to show consent screen every time
provider.setCustomParameters({
  prompt: "consent",
});

// 🗄️ DATABASE
export const db = getFirestore(app);

import { createContext, useContext, useEffect, useState } from "react";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

import { auth, provider } from "../firebase";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Listen to auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // 🔑 Login + store Google access token
  const login = async () => {
    const result = await signInWithPopup(auth, provider);

    // Access token for Google APIs (Calendar)
    const accessToken = result._tokenResponse.oauthAccessToken;
    if (accessToken) {
      localStorage.setItem("googleAccessToken", accessToken);
    }
  };

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("googleAccessToken");
  };

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

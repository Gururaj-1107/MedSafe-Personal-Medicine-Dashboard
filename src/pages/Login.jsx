import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

export default function Login({ setUser }) {
  const login = async () => {
    const res = await signInWithPopup(auth, provider);
    setUser(res.user);
  };

  return (
    <div className="login-page">
      <div className="login-overlay" />

      <div className="login-content">
        <h1 className="login-title">MedSafe</h1>
        <p className="login-subtitle">Smart medicine expiry. Safer health.</p>

        <button className="login-btn" onClick={login}>
          Continue with Google
        </button>

        <p className="login-footer">Powered by Google Firebase</p>
      </div>
    </div>
  );
}

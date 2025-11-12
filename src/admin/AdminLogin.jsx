import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginWithGoogle, loginWithEmailPassword, watchAuth } from "./firebase";
import "../Components/contact/contact.css"; // re-use your form styles

export default function AdminLogin() {
  const nav = useNavigate();
  const [err, setErr] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  // already authenticated? go to dashboard
  useEffect(() => {
    const stop = watchAuth((u) => u && nav("/admin"));
    return stop;
  }, [nav]);

  async function viaGoogle() {
    try { setErr(""); await loginWithGoogle(); }
    catch (e) { setErr(e.message || "Not authorized."); }
  }

  async function viaEmail(e) {
    e.preventDefault();
    try { setErr(""); await loginWithEmailPassword(email.trim(), pass); }
    catch (e) { setErr(e.message || "Not authorized."); }
  }

  return (
    <section className="container" style={{ padding: "4rem 0", maxWidth: 560 }}>
      <h2 style={{ textAlign: "center" }}>Admin Login</h2>
      <p className="text-light" style={{ textAlign: "center", marginBottom: "1.25rem" }}>
        Only your email is allowed.
      </p>

      <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
        <button className="btn btn-primary" onClick={viaGoogle}>Continue with Google</button>
      </div>

      <div style={{ opacity: .6, textAlign: "center", margin: ".5rem 0" }}>or</div>

      <form onSubmit={viaEmail} className="contact__form">
        <input
          type="email" placeholder="Admin email"
          value={email} onChange={(e)=>setEmail(e.target.value)} required
        />
        <input
          type="password" placeholder="Password"
          value={pass} onChange={(e)=>setPass(e.target.value)} required
        />
        <button className="btn btn-primary" type="submit">Sign in</button>
      </form>

      {err && <p style={{ color: "#f87171", marginTop: "1rem", textAlign: "center" }}>{err}</p>}

      <p className="text-light" style={{ marginTop: "1.5rem", textAlign: "center" }}>
        <Link to="/">← Back to site</Link>
      </p>
    </section>
  );
}

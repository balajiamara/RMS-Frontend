// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { apiPostForm } from "../api/api";
// import "../styles/Auth.css";

// export default function Register() {
//   // const [Userid, setUserid] = useState("");
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [msg, setMsg] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMsg("");

//     if (!username || !email || !password) {   //!Userid || 
//       setMsg("All fields are required");
//       return;
//     }
//     setLoading(true);
//     try {
//       const form = new FormData();
//       // form.append("Userid", Userid);
//       form.append("Username", username);
//       form.append("Email", email);
//       form.append("Password", password);

//       await apiPostForm("auth/register/", form); // -> /add_user/
//       setMsg("Registration successful! Redirecting to login...");
//       setTimeout(() => navigate("/login", {replace:true}), 1200);
//     } catch (err) {
//       setMsg(err.data?.error || err.message || "Registration failed");
//     } finally {
//         setLoading(false);
//       };
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//         {/* <input placeholder="Userid" value={Userid} onChange={(e)=>setUserid(e.target.value)} required /> */}
//         <input placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} required />
//         <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
//         <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
//         <button type="submit" disabled={loading}>
//           {loading ? "Registering..." : "Register"}
//         </button>
//       </form>
//       {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiPostForm } from "../api/api";
import dine2 from "../assets/tab1.jpg";
import "../styles/Auth.css";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setIsSuccess(false);

    if (!username.trim() || !email.trim() || !password) {
      setMsg("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const form = new FormData();
      form.append("Username", username.trim());
      form.append("Email", email.trim());
      form.append("Password", password);

      await apiPostForm("auth/register/", form);
      setIsSuccess(true);
      setMsg("Account created. Redirecting to sign in...");
      setTimeout(() => navigate("/login", { replace: true }), 1200);
    } catch (err) {
      setIsSuccess(false);
      setMsg(err.data?.error || "Unable to create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  return (
    <div
      className="auth-page"
      style={{ backgroundImage: `url(${dine2})` }}
    >
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join Thindaam to reserve and order.</p>

        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            placeholder="Full name or username"
            value={username}
            autoComplete="new-username"
            onChange={(e) => {
              setUsername(e.target.value);
              if (msg && !isSuccess) setMsg("");
            }}
          />

          <input
            type="email"
            placeholder="Email address"
            value={email}
            autoComplete="email"
            onChange={(e) => {
              setEmail(e.target.value);
              if (msg && !isSuccess) setMsg("");
            }}
          />

          <input
            type="password"
            placeholder="Create a password"
            value={password}
            autoComplete="new-password"
            onChange={(e) => {
              setPassword(e.target.value);
              if (msg && !isSuccess) setMsg("");
            }}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {msg && (
          <p role="alert" className={isSuccess ? "auth-success" : "auth-error"}>
            {msg}
          </p>
        )}

        <p>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

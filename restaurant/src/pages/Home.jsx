// // src/pages/Home.jsx
// import React, { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Home() {
//   const { user, setUser, loadUser } = useContext(AuthContext);
//   const isAdmin = user?.role?.toLowerCase() === "admin";

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Welcome {user?.username}</h1>
//       <p>Role: {user?.role}</p>

//       <div style={{ display: "flex", gap: 12 }}>
//         {isAdmin ? (
//           <>
//             <button onClick={() => (location.href = "/view_users")}>View Users</button>
//             <button onClick={() => (location.href = "/view_menu")}>View Menu</button>
//           </>
//         ) : (
//           <>
//             <button onClick={() => (location.href = `/update_user/${user.userid}`)}>Update My Details</button>
//             <button onClick={() => (location.href = "/view_menu")}>View Menu</button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }


// src/pages/Home.jsx
// import React, { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Home() {
//   const { user } = useContext(AuthContext);   // Only user is needed
//   const isAdmin = user?.role?.toLowerCase() === "admin";

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Welcome {user?.username}</h1>
//       <p>Role: {user?.role}</p>

//       <div style={{ display: "flex", gap: 12 }}>
//         {isAdmin ? (
//           <>
//             <button onClick={() => (location.href = "/view_users")}>
//               View Users
//             </button>
//             <button onClick={() => (location.href = "/view_menu")}>
//               View Menu
//             </button>
//           </>
//         ) : (
//           <>
//             <button onClick={() => (location.href = `/update_user/${user.userid}`)}>
//               Update My Details
//             </button>
//             <button onClick={() => (location.href = "/view_menu")}>
//               View Menu
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import plate from "../assets/plates.jpg";
import "../styles/Home.css";

export default function Home() {
  const { user } = useContext(AuthContext);
  const nav = useNavigate();
  const isAdmin = user?.role?.toLowerCase() === "admin";

  useEffect(() => {
    // prevent going back
    window.history.pushState(null, "", window.location.href);

    const handlePopState = () => {
      window.history.pushState(null, "", window.location.href);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <section
      className="plate-bg"
      style={{ backgroundImage: `url(${plate})` }}
    >
      {/* Overlay */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="content container" style={{ maxWidth: 680 }}>
        <div className="surface-card p-4 p-md-5 text-center" style={{ backgroundColor: "rgba(27, 24, 21, 0.92)" }}>
          <span className="eyebrow mb-3">
            {isAdmin ? "Management Console" : "Guest Account"}
          </span>
          <h1 className="font-display mb-2" style={{ fontSize: "clamp(2.1rem, 4vw, 3rem)", color: "#f5f0e8" }}>
            Welcome, {user?.username}
          </h1>
          <p className="mb-4 text-uppercase" style={{ color: "#9a9186", fontSize: "0.75rem", letterSpacing: "0.14em" }}>
            Role: {user?.role}
          </p>

          <hr className="hairline-rule my-4" />

          <div className="d-flex flex-wrap justify-content-center gap-3">
            {isAdmin ? (
              <>
                <button className="btn-glass px-4 py-3" onClick={() => nav("/manage_users")}>
                  Manage Users
                </button>
                <button className="btn-coral px-4 py-3" onClick={() => nav("/menu")}>
                  View Menu
                </button>
              </>
            ) : (
              <>
                <button className="btn-glass px-4 py-3" onClick={() => nav(`/editusers/${user.userid}`)}>
                  Edit My Details
                </button>
                <button className="btn-coral px-4 py-3" onClick={() => nav("/menu")}>
                  View Menu
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

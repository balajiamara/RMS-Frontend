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
      <div className="content container" style={{ maxWidth: 760 }}>
        <div className="glass-card p-4 p-md-5 text-center">
          <div className="badge-glass badge-coral mb-3">
            <span>{isAdmin ? "Admin Portal" : "Welcome Back"}</span>
          </div>
          <h1 className="display-5 fw-extrabold text-white mb-2">
            Welcome, <span className="text-gradient-coral">{user?.username}</span>
          </h1>
          <p className="text-muted fs-6 mb-4 text-capitalize">
            Role: <strong className="text-white">{user?.role}</strong>
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            {isAdmin ? (
              <>
                <button className="btn-glass px-4 py-3" onClick={() => nav("/manage_users")}>
                  View Users
                </button>
                <button className="btn-coral px-4 py-3" onClick={() => nav("/menu")}>
                  View Menu
                </button>
              </>
            ) : (
              <>
                <button className="btn-glass px-4 py-3" onClick={() => nav(`/editusers/${user.userid}`)}>
                  Update My Details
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

// import { useEffect, useState } from "react";
// import { apiGet } from "../api/api";

// export default function ManageUsers() {
//   const [users, setUsers] = useState([]);

// useEffect(() => {
//   apiGet("show_users/")
//     .then(data => {
//       console.log("API Response:", data);
//       const arr =
//         data.users ||
//         data.data ||
//         data.results ||
//         (Array.isArray(data) ? data : []);
//       setUsers(arr);
//     })
//     .catch(err => console.error("API error:", err));
// }, []);


//   return (
//     <div>
//       <h1>All Users</h1>
//       <table border="1">
//         <thead>
//           <tr>
//             <th>Userid</th>
//             <th>Username</th>
//             <th>Email</th>
//             <th>Role</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.map(u => (
//             <tr key={u.Userid}>
//               <td>{u.Userid}</td>
//               <td>{u.Username}</td>
//               <td>{u.Email}</td>
//               <td>{u.Role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import { apiGet, apiPost } from "../api/api";

// export default function ManageUsers() {
//   const [users, setUsers] = useState([]);

//   const fetchUsers = () => {
//     apiGet("show_users/")
//       .then(data => {
//         const arr =
//           data.users ||
//           data.data ||
//           data.results ||
//           (Array.isArray(data) ? data : []);
//         setUsers(arr);
//       })
//       .catch(err => console.error("API error:", err));
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // 🔹 Delete User
//   const deleteUser = (id) => {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;

//     apiPost(`remove_user/${id}/`)
//       .then(() => fetchUsers())
//       .catch(err => console.error("Delete error:", err));
//   };

//   // 🔹 Promote User to Admin
//   const promoteUser = (id) => {
//     apiPost(`promote_user/${id}/`)
//       .then(() => fetchUsers())
//       .catch(err => console.error("Promote error:", err));
//   };

//   // 🔹 Update User
//   const updateUser = (id) => {
//     const newName = prompt("Enter new username:");
//     const newEmail = prompt("Enter new email:");

//     if (!newName || !newEmail) return;

//     apiPost(`modify_user/${id}/`, {
//       Username: newName,
//       Email: newEmail,
//     })
//       .then(() => fetchUsers())
//       .catch(err => console.error("Update error:", err));
//   };

//   return (
//     <div>
//       <h1>All Users</h1>

//       <table border="1">
//         <thead>
//           <tr>
//             <th>Userid</th>
//             <th>Username</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.map(u => (
//             <tr key={u.Userid}>
//               <td>{u.Userid}</td>
//               <td>{u.Username}</td>
//               <td>{u.Email}</td>
//               <td>{u.Role}</td>
//               <td>
//                 <button onClick={() => updateUser(u.Userid)}>
//                   Update
//                 </button>

//                 <button onClick={() => promoteUser(u.Userid)}>
//                   Promote
//                 </button>

//                 <button onClick={() => deleteUser(u.Userid)}>
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { apiGet, apiPost, apiDelete, apiPutForm } from "../api/api";
import "../styles/Admin.css";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    apiGet("show_users")
      .then(data => {
        const arr =
          data.users ||
          data.data ||
          data.results ||
          (Array.isArray(data) ? data : []);

        setUsers(arr);
      })
      .catch(err => console.error("API error:", err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔴 DELETE USER → DELETE method required by backend
  const deleteUser = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    apiDelete(`remove_user/${id}`)
      .then(fetchUsers)
      .catch(err => console.error("Delete error:", err));
  };

  // 🔵 PROMOTE USER → backend expects POST
  const promoteUser = (id) => {
    apiPost(`promote_user/${id}`)
      .then(fetchUsers)
      .catch(err => console.error("Promote error:", err));
  };

  // 🟢 UPDATE USER → backend requires PUT or PATCH
const updateUser = (id) => {
  const newName = prompt("Enter new username:");
  const newEmail = prompt("Enter new email:");

  if (!newName || !newEmail) return;

  const form = new FormData();
  form.append("Username", newName);
  form.append("Email", newEmail);

  apiPutForm(`modify_user/${id}`, form)
    .then(fetchUsers)
    .catch(err => console.error("Update error:", err));
};



  return (
    <div className="admin-shell">
      <div className="admin-container">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
          <div>
            <span className="admin-eyebrow">Admin Management</span>
            <h1 className="admin-title">Users</h1>
            <p className="admin-subtitle">
              Manage registered accounts, roles, and access permissions.
            </p>
          </div>
          <span className="admin-badge admin-badge-gold">
            {users.length} {users.length === 1 ? "Account" : "Accounts"}
          </span>
        </div>

        <div className="admin-card overflow-hidden">
          <div className="table-responsive">
            <table className="table admin-table">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map(u => (
                  <tr key={u.Userid}>
                    <td style={{ color: "#6e665c", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
                      {u.Userid}
                    </td>
                    <td style={{ fontWeight: 600, color: "#1f1b17" }}>{u.Username}</td>
                    <td style={{ color: "#5f584f" }}>{u.Email}</td>
                    <td>
                      <span className={u.Role?.toLowerCase() === "admin" ? "admin-badge admin-badge-gold" : "admin-badge admin-badge-sage"}>
                        {u.Role}
                      </span>
                    </td>

                    <td className="text-end">
                      <div className="d-inline-flex flex-wrap gap-2 justify-content-end">
                        <button
                          className="admin-btn-sm"
                          onClick={() => updateUser(u.Userid)}
                        >
                          Update
                        </button>

                        <button
                          className="admin-btn-sm"
                          onClick={() => promoteUser(u.Userid)}
                        >
                          Promote
                        </button>

                        <button
                          className="admin-btn-sm admin-btn-sm-danger"
                          onClick={() => deleteUser(u.Userid)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}


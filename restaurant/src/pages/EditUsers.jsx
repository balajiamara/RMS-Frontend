import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiGet, apiPostForm } from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function EditUser() {
  const { id } = useParams();
  const nav = useNavigate();
  // const { setUser } = useContext(AuthContext);

  const [form, setForm] = useState({
    Username: "",
    Email: "",
  });

  const [loading, setLoading] = useState(true);

  // Load existing user data
  useEffect(() => {
    apiGet(`get_user/${id}/`)
      .then(data => {
        setForm({
          Username: data.Username || "",
          Email: data.Email || "",
        });
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load user:", err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const { loadUser } = useContext(AuthContext);


  // Submit updated details
  const handleSubmit = (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("Username", form.Username);
    fd.append("Email", form.Email);

    apiPostForm(`modify_my_details/`, fd)
      .then(async () => {
        // Fetch fresh user data so Home page shows updated name
        // const newUser = await apiGet("whoami/");
        // setUser(newUser);
        const whoamiData = await apiGet("whoami/");
        console.log("WHOAMI after update:", whoamiData);

        await loadUser();

        alert("Details updated!");
        nav("/home");
      })
      .catch(err => {
        console.error("Update failed:", err);
        alert(err.message);
      });
  };

  if (loading) return <div className="container py-5 text-center text-muted">Loading...</div>;

  return (
    <div className="container py-5" style={{ maxWidth: 480 }}>
      <div className="glass-card p-4 p-md-5">
        <div className="badge-glass badge-coral mb-2">Profile</div>
        <h1 className="fw-extrabold text-white mb-4" style={{ fontSize: "1.8rem" }}>
          Edit My <span className="text-gradient-coral">Details</span>
        </h1>

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
          <label className="text-muted small fw-semibold d-flex flex-column gap-2">
            Username
            <input
              type="text"
              name="Username"
              value={form.Username}
              onChange={handleChange}
              className="glass-input w-100"
              required
            />
          </label>

          <label className="text-muted small fw-semibold d-flex flex-column gap-2">
            Email
            <input
              type="email"
              name="Email"
              value={form.Email}
              onChange={handleChange}
              className="glass-input w-100"
              required
            />
          </label>

          <div className="d-flex gap-3 mt-2">
            <button
              type="button"
              onClick={() => nav("/home")}
              className="btn-glass flex-grow-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-coral flex-grow-1"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

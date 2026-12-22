import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") || "https://rms-i0wj.onrender.com";

export default function EditDish() {
  const { id } = useParams();
  const nav = useNavigate();

  const [DishId, setDishId] = useState(id || "");
  const [DishName, setDishName] = useState("");
  const [Ingredients, setIngredients] = useState("");
  const [Category, setCategory] = useState("");
  const [DishType, setDishType] = useState("Veg");
  const [Price, setPrice] = useState("");
  const [Image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/show_item/`, {
          method: "GET",
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch items");
        const data = await res.json();
        const arr = Array.isArray(data) ? data : data.menu || data.results || [];
        const item = arr.find(
          (it) => String(it.DishId) === String(id) || String(it.id) === String(id)
        );
        if (!item) throw new Error("Dish not found");
        setDishId(item.DishId);
        setDishName(item.DishName);
        setIngredients(item.Ingredients);
        setCategory(item.Category);
        setDishType(item.DishType || "Veg");
        setPrice(item.Price);
        setImage(item.Image);
      } catch (e) {
        setMsg({ text: e.message || "Load error", type: "error" });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: "", type: "" });
    setSubmitting(true);

    try {
      const form = new FormData();
      form.append("DishName", DishName);
      form.append("Ingredients", Ingredients);
      form.append("Category", Category);
      form.append("DishType", DishType);
      form.append("Price", Price);

      // If new image file selected, use it; otherwise use existing URL
      if (imageFile) {
        form.append("Image", imageFile);
      } else {
        form.append("Image", Image);
      }

      const res = await fetch(`${API_BASE}/modify_item/${encodeURIComponent(id)}/`, {
        method: "PATCH",
        credentials: "include",
        body: form,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(err.error || err.msg || `Status ${res.status}`);
      }

      setMsg({ text: "✅ Dish updated successfully!", type: "success" });
      setTimeout(() => nav("/menu"), 1200);
    } catch (e) {
      setMsg({ text: e.message || "Update failed", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading dish details...</p>
      </div>
    );
  }

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>✏️ Edit Dish</h2>
          <span style={styles.dishId}>ID: {DishId}</span>
        </div>

        {/* Image Preview */}
        <div style={styles.imagePreview}>
          <img
            src={imageFile ? URL.createObjectURL(imageFile) : Image || "https://via.placeholder.com/300x160"}
            alt={DishName}
            style={styles.previewImg}
            onError={(e) => (e.target.src = "https://via.placeholder.com/300x160")}
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Dish Name */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Dish Name *</label>
            <input
              type="text"
              value={DishName}
              onChange={(e) => setDishName(e.target.value)}
              style={styles.input}
              placeholder="Enter dish name"
              required
            />
          </div>

          {/* Ingredients */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Ingredients</label>
            <textarea
              value={Ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              style={styles.textarea}
              placeholder="List the ingredients..."
              rows={3}
            />
          </div>

          {/* Category & Dish Type Row */}
          <div style={styles.row}>
            <div style={styles.formGroupHalf}>
              <label style={styles.label}>Category</label>
              <select
                value={Category}
                onChange={(e) => setCategory(e.target.value)}
                style={styles.select}
              >
                <option value="">Select Category</option>
                <option value="Soups">Soups</option>
                <option value="Starters">Starters</option>
                <option value="Main Course">Main Course</option>
                <option value="Desserts">Desserts</option>
                <option value="Beverages">Beverages</option>
              </select>
            </div>

            <div style={styles.formGroupHalf}>
              <label style={styles.label}>Dish Type</label>
              <div style={styles.toggleContainer}>
                <button
                  type="button"
                  onClick={() => setDishType("Veg")}
                  style={{
                    ...styles.toggleBtn,
                    ...(DishType === "Veg" ? styles.toggleActiveVeg : {}),
                  }}
                >
                  🥬 Veg
                </button>
                <button
                  type="button"
                  onClick={() => setDishType("Non-Veg")}
                  style={{
                    ...styles.toggleBtn,
                    ...(DishType === "Non-Veg" ? styles.toggleActiveNonVeg : {}),
                  }}
                >
                  🍖 Non-Veg
                </button>
              </div>
            </div>
          </div>

          {/* Price */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Price (₹)</label>
            <input
              type="number"
              value={Price}
              onChange={(e) => setPrice(e.target.value)}
              style={styles.input}
              placeholder="e.g. 299"
              min="0"
            />
          </div>

          {/* Image Upload */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Update Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              style={styles.fileInput}
            />
            <small style={styles.hint}>Leave empty to keep current image</small>
          </div>

          {/* Message */}
          {msg.text && (
            <div
              style={{
                ...styles.message,
                background: msg.type === "error" ? "#fee2e2" : "#d1fae5",
                color: msg.type === "error" ? "#dc2626" : "#059669",
              }}
            >
              {msg.text}
            </div>
          )}

          {/* Buttons */}
          <div style={styles.buttonRow}>
            <button
              type="button"
              onClick={() => nav("/menu")}
              style={styles.cancelBtn}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              style={{
                ...styles.submitBtn,
                opacity: submitting ? 0.7 : 1,
              }}
            >
              {submitting ? "Saving..." : "💾 Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: "calc(100vh - 80px)",
    background: "transparent",
    padding: "40px 20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  card: {
    background: "rgba(21, 30, 47, 0.85)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: 20,
    boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
    padding: 32,
    maxWidth: 580,
    width: "100%",
    color: "#f8fafc",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 16,
    borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
  },
  title: {
    margin: 0,
    fontSize: 24,
    fontWeight: 700,
    color: "#f8fafc",
  },
  dishId: {
    background: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    padding: "6px 12px",
    borderRadius: 20,
    fontSize: 13,
    color: "#e2e8f0",
    fontWeight: 500,
  },
  imagePreview: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 24,
    background: "rgba(15, 23, 42, 0.7)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  previewImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  formGroupHalf: {
    flex: "1 1 200px",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    gap: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 600,
    color: "#e2e8f0",
  },
  input: {
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid rgba(255, 255, 255, 0.18)",
    background: "rgba(15, 23, 42, 0.8)",
    color: "#f8fafc",
    fontSize: 15,
    outline: "none",
    transition: "border-color 0.2s",
  },
  textarea: {
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid rgba(255, 255, 255, 0.18)",
    background: "rgba(15, 23, 42, 0.8)",
    color: "#f8fafc",
    fontSize: 15,
    outline: "none",
    resize: "vertical",
    fontFamily: "inherit",
  },
  select: {
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid rgba(255, 255, 255, 0.18)",
    background: "#0f172a",
    color: "#f8fafc",
    fontSize: 15,
    cursor: "pointer",
  },
  toggleContainer: {
    display: "flex",
    gap: 8,
  },
  toggleBtn: {
    flex: 1,
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid rgba(255, 255, 255, 0.18)",
    background: "rgba(15, 23, 42, 0.7)",
    color: "#cbd5e1",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  toggleActiveVeg: {
    borderColor: "#10b981",
    background: "rgba(16, 185, 129, 0.2)",
    color: "#6ee7b7",
  },
  toggleActiveNonVeg: {
    borderColor: "#f43f5e",
    background: "rgba(244, 63, 94, 0.2)",
    color: "#fda4af",
  },
  fileInput: {
    padding: 10,
    border: "2px dashed rgba(255, 255, 255, 0.2)",
    borderRadius: 10,
    background: "rgba(15, 23, 42, 0.7)",
    color: "#e2e8f0",
    cursor: "pointer",
  },
  hint: {
    fontSize: 12,
    color: "#b0becf",
    marginTop: 4,
  },
  message: {
    padding: "12px 16px",
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 500,
    textAlign: "center",
  },
  buttonRow: {
    display: "flex",
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    padding: "14px 20px",
    borderRadius: 12,
    border: "1px solid rgba(255, 255, 255, 0.18)",
    background: "rgba(255, 255, 255, 0.06)",
    fontSize: 15,
    fontWeight: 600,
    color: "#f8fafc",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  submitBtn: {
    flex: 2,
    padding: "14px 20px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)",
    fontSize: 15,
    fontWeight: 600,
    color: "#fff",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(244, 63, 94, 0.35)",
    transition: "all 0.2s",
  },
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "60vh",
    color: "#cbd5e1",
  },
  spinner: {
    width: 40,
    height: 40,
    border: "4px solid rgba(255,255,255,0.12)",
    borderTop: "4px solid #f43f5e",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: 16,
  },
};

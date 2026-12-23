import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ImagePlus } from "lucide-react";
import TagSelector, {
  PREDEFINED_FOOD_TAGS,
  PREDEFINED_MOOD_TAGS,
  normalizeTags,
} from "../components/TagSelector";
import "../styles/Admin.css";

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
  const [foodTags, setFoodTags] = useState([]);
  const [moodTags, setMoodTags] = useState([]);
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
        setFoodTags(normalizeTags(item.food_tags));
        setMoodTags(normalizeTags(item.mood_tags));
        setImage(item.Image);
      } catch (e) {
        setMsg({ text: e.message || "Unable to load dish details.", type: "error" });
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
      form.append("food_tags", JSON.stringify(foodTags));
      form.append("mood_tags", JSON.stringify(moodTags));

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

      setMsg({ text: "Changes saved.", type: "success" });
      setTimeout(() => nav("/menu"), 1200);
    } catch (e) {
      setMsg({ text: e.message || "Unable to update dish. Please try again.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-spinner" />
        <p className="m-0">Loading dish details...</p>
      </div>
    );
  }

  const previewSrc = imageFile
    ? URL.createObjectURL(imageFile)
    : Image || "";

  return (
    <div className="admin-shell">
      <div className="admin-container-narrow">
        {/* Header */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
          <div>
            <span className="admin-eyebrow">Menu Management</span>
            <h1 className="admin-title">Edit Dish</h1>
            <p className="admin-subtitle">
              Update details, pricing, or photography for this menu item.
            </p>
          </div>
          <button
            type="button"
            onClick={() => nav("/menu")}
            className="admin-btn-secondary"
          >
            <ArrowLeft size={15} />
            <span>Back to Menu</span>
          </button>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="m-0" style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 600, color: "#1f1b17" }}>
              Dish Information
            </h2>
            <span className="admin-badge admin-badge-neutral">ID: {DishId}</span>
          </div>

          <div className="admin-card-body">
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-field">
                <label htmlFor="edit-dish-name" className="admin-label">
                  Dish Name<span className="admin-required">*</span>
                </label>
                <input
                  id="edit-dish-name"
                  type="text"
                  value={DishName}
                  onChange={(e) => setDishName(e.target.value)}
                  className="admin-input"
                  placeholder="Enter dish name"
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="edit-dish-ingredients" className="admin-label">
                  Ingredients &amp; Description
                </label>
                <textarea
                  id="edit-dish-ingredients"
                  value={Ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  className="admin-textarea"
                  placeholder="Key ingredients, preparation notes, or flavor profile..."
                  rows={3}
                />
              </div>

              <div className="admin-row">
                <div className="admin-field">
                  <label htmlFor="edit-dish-category" className="admin-label">
                    Category
                  </label>
                  <select
                    id="edit-dish-category"
                    value={Category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="admin-select"
                  >
                    <option value="">Select category</option>
                    <option value="Soups">Soups</option>
                    <option value="Starters">Starters</option>
                    <option value="Main Course">Main Course</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Beverages">Beverages</option>
                  </select>
                </div>

                <div className="admin-field">
                  <span className="admin-label">Dietary Type</span>
                  <div className="admin-toggle-group" role="group" aria-label="Dietary type">
                    <button
                      type="button"
                      onClick={() => setDishType("Veg")}
                      className={`admin-toggle-btn ${DishType === "Veg" ? "active-veg" : ""}`}
                    >
                      <span className="admin-diet-dot admin-diet-dot-veg" />
                      <span>Veg</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDishType("Non-Veg")}
                      className={`admin-toggle-btn ${DishType === "Non-Veg" ? "active-nonveg" : ""}`}
                    >
                      <span className="admin-diet-dot admin-diet-dot-nonveg" />
                      <span>Non-Veg</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="admin-row">
                <div className="admin-field">
                  <label htmlFor="edit-dish-price" className="admin-label">
                    Price
                  </label>
                  <div className="admin-price-wrap">
                    <span className="admin-price-prefix">₹</span>
                    <input
                      id="edit-dish-price"
                      type="number"
                      value={Price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="admin-input"
                      placeholder="299"
                      min="0"
                    />
                  </div>
                </div>
              </div>

              {/* Food & Mood Tags */}
              <TagSelector
                id="edit-food-tags"
                label="Food Tags"
                hint="Describe flavor, texture, or nutrition (e.g., Spicy, Crispy, High-Protein)."
                predefinedTags={PREDEFINED_FOOD_TAGS}
                selectedTags={foodTags}
                onChange={setFoodTags}
                placeholder="Add custom food tag and press Enter"
                variant="food"
              />

              <TagSelector
                id="edit-mood-tags"
                label="Mood Tags"
                hint="Help Chef AI match this dish to occasions and cravings."
                predefinedTags={PREDEFINED_MOOD_TAGS}
                selectedTags={moodTags}
                onChange={setMoodTags}
                placeholder="Add custom mood tag and press Enter"
                variant="mood"
              />

              <div className="admin-field">
                <label htmlFor="edit-dish-image" className="admin-label">
                  Dish Photograph
                </label>
                <div className="admin-upload-grid">
                  <div className="admin-preview-box">
                    {previewSrc ? (
                      <img
                        src={previewSrc}
                        alt={DishName}
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                    ) : (
                      <>
                        <ImagePlus size={26} style={{ color: "#9b8e7b", marginBottom: 6 }} />
                        <span>No image</span>
                      </>
                    )}
                  </div>

                  <label htmlFor="edit-dish-image" className="admin-upload-dropzone mb-0">
                    <span className="admin-upload-title">
                      {imageFile ? imageFile.name : "Replace dish photo"}
                    </span>
                    <p className="admin-upload-hint">
                      Leave empty to keep the current photograph.
                    </p>
                    <input
                      id="edit-dish-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files[0])}
                      className="admin-file-input"
                    />
                  </label>
                </div>
              </div>

              {msg.text && (
                <div
                  role="alert"
                  className={`admin-alert ${msg.type === "error" ? "admin-alert-error" : "admin-alert-success"}`}
                >
                  {msg.text}
                </div>
              )}

              <div className="admin-actions">
                <button
                  type="button"
                  onClick={() => nav("/menu")}
                  className="admin-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="admin-btn-primary"
                >
                  {submitting ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

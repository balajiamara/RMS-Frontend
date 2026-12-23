import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ImagePlus } from "lucide-react";
import TagSelector, {
  PREDEFINED_FOOD_TAGS,
  PREDEFINED_MOOD_TAGS,
} from "../components/TagSelector";
import "../styles/Admin.css";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") || "https://rms-i0wj.onrender.com";

export default function AddDish() {
  const nav = useNavigate();

  const [DishId, setDishId] = useState("");
  const [DishName, setDishName] = useState("");
  const [Ingredients, setIngredients] = useState("");
  const [Category, setCategory] = useState("");
  const [DishType, setDishType] = useState("Veg");
  const [Price, setPrice] = useState("");
  const [foodTags, setFoodTags] = useState([]);
  const [moodTags, setMoodTags] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: "", type: "" });

    if (!DishId || !DishName) {
      setMsg({ text: "Dish ID and dish name are required.", type: "error" });
      return;
    }

    setSubmitting(true);

    try {
      const form = new FormData();
      form.append("DishId", DishId);
      form.append("DishName", DishName);
      form.append("Ingredients", Ingredients);
      form.append("Category", Category);
      form.append("DishType", DishType);
      form.append("Price", Price);
      form.append("food_tags", JSON.stringify(foodTags));
      form.append("mood_tags", JSON.stringify(moodTags));

      if (imageFile) {
        form.append("Image", imageFile);
      }

      const res = await fetch(`${API_BASE}/add_item/`, {
        method: "POST",
        credentials: "include",
        body: form,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(err.error || err.msg || `Status ${res.status}`);
      }

      setMsg({ text: "Dish added to the menu.", type: "success" });
      setTimeout(() => nav("/menu"), 1200);
    } catch (e) {
      setMsg({ text: e.message || "Unable to add dish. Please try again.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-shell">
      <div className="admin-container-narrow">
        {/* Page Header */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
          <div>
            <span className="admin-eyebrow">Menu Management</span>
            <h1 className="admin-title">Add New Dish</h1>
            <p className="admin-subtitle">
              Enter dish details, pricing, and a photo for the Thindaam menu.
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

        {/* Form Card */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <h2 className="m-0" style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 600, color: "#1f1b17" }}>
                Dish Information
              </h2>
              <span style={{ fontSize: "0.82rem", color: "#6e665c" }}>
                Fields marked with * are required.
              </span>
            </div>
            <span className="admin-badge admin-badge-gold">New Entry</span>
          </div>

          <div className="admin-card-body">
            <form onSubmit={handleSubmit} className="admin-form">
              {/* Dish ID & Name */}
              <div className="admin-row">
                <div className="admin-field">
                  <label htmlFor="add-dish-id" className="admin-label">
                    Dish ID<span className="admin-required">*</span>
                  </label>
                  <input
                    id="add-dish-id"
                    type="text"
                    value={DishId}
                    onChange={(e) => setDishId(e.target.value)}
                    className="admin-input"
                    placeholder="e.g. 101"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="add-dish-name" className="admin-label">
                    Dish Name<span className="admin-required">*</span>
                  </label>
                  <input
                    id="add-dish-name"
                    type="text"
                    value={DishName}
                    onChange={(e) => setDishName(e.target.value)}
                    className="admin-input"
                    placeholder="e.g. Smoked Butter Chicken"
                    required
                  />
                </div>
              </div>

              {/* Ingredients */}
              <div className="admin-field">
                <label htmlFor="add-dish-ingredients" className="admin-label">
                  Ingredients &amp; Description
                </label>
                <textarea
                  id="add-dish-ingredients"
                  value={Ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  className="admin-textarea"
                  placeholder="Key ingredients, preparation notes, or flavor profile..."
                  rows={3}
                />
              </div>

              {/* Category & Dietary Type */}
              <div className="admin-row">
                <div className="admin-field">
                  <label htmlFor="add-dish-category" className="admin-label">
                    Category
                  </label>
                  <select
                    id="add-dish-category"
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

              {/* Price */}
              <div className="admin-row">
                <div className="admin-field">
                  <label htmlFor="add-dish-price" className="admin-label">
                    Price
                  </label>
                  <div className="admin-price-wrap">
                    <span className="admin-price-prefix">₹</span>
                    <input
                      id="add-dish-price"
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
                id="add-food-tags"
                label="Food Tags"
                hint="Describe flavor, texture, or nutrition (e.g., Spicy, Crispy, High-Protein)."
                predefinedTags={PREDEFINED_FOOD_TAGS}
                selectedTags={foodTags}
                onChange={setFoodTags}
                placeholder="Add custom food tag and press Enter"
                variant="food"
              />

              <TagSelector
                id="add-mood-tags"
                label="Mood Tags"
                hint="Help Chef AI match this dish to occasions and cravings."
                predefinedTags={PREDEFINED_MOOD_TAGS}
                selectedTags={moodTags}
                onChange={setMoodTags}
                placeholder="Add custom mood tag and press Enter"
                variant="mood"
              />

              {/* Image Preview & Upload */}
              <div className="admin-field">
                <label htmlFor="add-dish-image" className="admin-label">
                  Dish Photograph
                </label>
                <div className="admin-upload-grid">
                  <div className="admin-preview-box">
                    {imageFile ? (
                      <img src={URL.createObjectURL(imageFile)} alt="Dish preview" />
                    ) : (
                      <>
                        <ImagePlus size={26} style={{ color: "#9b8e7b", marginBottom: 6 }} />
                        <span>No image selected</span>
                      </>
                    )}
                  </div>

                  <label htmlFor="add-dish-image" className="admin-upload-dropzone mb-0">
                    <span className="admin-upload-title">
                      {imageFile ? imageFile.name : "Upload a dish photo"}
                    </span>
                    <p className="admin-upload-hint">
                      Recommended: landscape photo (JPG, PNG, or WEBP).
                    </p>
                    <input
                      id="add-dish-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files[0])}
                      className="admin-file-input"
                    />
                  </label>
                </div>
              </div>

              {/* Feedback Message */}
              {msg.text && (
                <div
                  role="alert"
                  className={`admin-alert ${msg.type === "error" ? "admin-alert-error" : "admin-alert-success"}`}
                >
                  {msg.text}
                </div>
              )}

              {/* Actions */}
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
                  {submitting ? "Adding Dish..." : "Add Dish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

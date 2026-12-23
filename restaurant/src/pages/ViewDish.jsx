import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { normalizeTags } from "../components/TagSelector";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") ||
  "https://rms-i0wj.onrender.com";

export default function ViewDish() {
  const { id } = useParams();
  const nav = useNavigate();

  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/show_item/`, {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch dish");

        const data = await res.json();
        const arr = Array.isArray(data) ? data : data.menu || [];

        const item = arr.find(
          (it) =>
            String(it.DishId) === String(id) ||
            String(it.id) === String(id)
        );

        if (!item) throw new Error("Dish not found");
        setDish(item);

      } catch (e) {
        setMsg(e.message || "Error loading dish");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <div className="container py-5 text-center text-muted">Loading...</div>;
  if (msg) return <div className="container py-5 text-center text-rose-400">{msg}</div>;
  if (!dish) return <div className="container py-5 text-center text-muted">No dish found</div>;

  return (
    <div className="container py-4" style={{ maxWidth: 740 }}>
      <button onClick={() => nav("/menu")} className="btn-glass mb-4 d-inline-flex align-items-center gap-2">
        ⬅ Back to Menu
      </button>

      <div className="glass-card p-4 p-md-5 overflow-hidden">
        <img
          src={dish.Image || "https://via.placeholder.com/500x300"}
          alt={dish.DishName}
          className="w-100 rounded-4 mb-4"
          style={{
            maxHeight: "340px",
            objectFit: "cover",
          }}
        />

        <div className="d-flex flex-wrap gap-2 mb-3">
          {dish.Category && <span className="badge-glass badge-coral">{dish.Category}</span>}
          <span className="badge-glass">ID: {dish.DishId}</span>
        </div>

        <h2 className="fw-extrabold text-white mb-3">{dish.DishName}</h2>

        <h6 className="fw-bold text-white mb-2">Ingredients</h6>
        <p className="text-muted mb-4" style={{ lineHeight: 1.7 }}>
          {dish.Ingredients}
        </p>

        {(() => {
          const foodList = normalizeTags(dish.food_tags);
          const moodList = normalizeTags(dish.mood_tags);
          if (!foodList.length && !moodList.length) return null;
          return (
            <div className="mb-4">
              {foodList.length > 0 && (
                <div className="mb-3">
                  <h6 className="text-uppercase small mb-2" style={{ color: "#9a9186", letterSpacing: "0.1em" }}>
                    Food Tags
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {foodList.map((tag) => (
                      <span key={`food-${tag}`} className="badge-coral">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {moodList.length > 0 && (
                <div>
                  <h6 className="text-uppercase small mb-2" style={{ color: "#9a9186", letterSpacing: "0.1em" }}>
                    Mood Tags
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {moodList.map((tag) => (
                      <span key={`mood-${tag}`} className="badge-green">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        <div className="pt-3 border-top border-secondary d-flex justify-content-between align-items-center">
          <span className="text-muted small">Price</span>
          <span className="fs-3 fw-extrabold text-gradient-coral">₹{dish.Price}</span>
        </div>
      </div>
    </div>
  );
}

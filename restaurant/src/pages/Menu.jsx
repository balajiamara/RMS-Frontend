import React, { useEffect, useState, useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Modal from "react-bootstrap/Modal";
import { Search, Filter, Plus, ShoppingBag, Bot, Star, Sparkles, Trash2, Edit3, Eye, Flame } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { normalizeTags } from "../components/TagSelector";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") ||
  "https://rms-i0wj.onrender.com";

export default function MenuPage() {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role?.toLowerCase() === "admin";
  const nav = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cartHasItems, setCartHasItems] = useState(false);
  const [addingId, setAddingId] = useState(null);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [dishType, setDishType] = useState("");
  const [maxPrice, setMaxPrice] = useState(1000);

  // Quick View Modal
  const [selectedDish, setSelectedDish] = useState(null);

  const fetchMenu = useCallback(async (filters = {}) => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append("search", filters.search);
      if (filters.category) params.append("category", filters.category);
      if (filters.dishType) params.append("dish_type", filters.dishType);
      if (filters.maxPrice) params.append("max_price", filters.maxPrice);

      const queryString = params.toString();
      const url = `${API_BASE}/show_item/${queryString ? `?${queryString}` : ""}`;

      const res = await fetch(url, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(err.error || err.msg || `Status ${res.status}`);
      }
      const data = await res.json();
      const normalized = Array.isArray(data) ? data : (data.menu || data.results || []);
      setItems(normalized);
    } catch (e) {
      setError(e.message || "Failed to load menu");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  async function checkCart() {
    try {
      const res = await fetch(`${API_BASE}/get_cart/`, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) return;
      const data = await res.json().catch(() => ({}));
      if (Array.isArray(data.cart_items) && data.cart_items.length > 0) {
        setCartHasItems(true);
      }
    } catch (e) {
      console.error("Error checking cart:", e);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMenu({
        search: searchTerm,
        category: category,
        dishType: dishType,
        maxPrice: maxPrice < 1000 ? maxPrice : "",
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm, category, dishType, maxPrice, fetchMenu]);

  useEffect(() => {
    checkCart();
  }, []);

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this dish?")) return;
    try {
      const res = await fetch(`${API_BASE}/remove_item/${encodeURIComponent(id)}/`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.msg || `Status ${res.status}`);
      }
      fetchMenu();
    } catch (e) {
      alert("Delete failed: " + (e.message || "unknown"));
    }
  }

  async function handleAddToCart(id) {
    try {
      setAddingId(id);
      const res = await fetch(
        `${API_BASE}/add_to_cart/${encodeURIComponent(id)}/`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        }
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || data.msg || `Status ${res.status}`);

      setCartHasItems(true);
    } catch (e) {
      alert("Failed to add to cart: " + (e.message || "unknown"));
    } finally {
      setAddingId(null);
    }
  }

  const categories = [
    { label: "All Items", value: "" },
    { label: "Starters", value: "starters" },
    { label: "Main Course", value: "main course" },
    { label: "Soups", value: "soups" },
    { label: "Desserts", value: "desserts" },
    { label: "Beverages", value: "beverages" },
  ];

  return (
    <Container className="py-5">
      {/* Editorial Menu Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4 pb-4 border-bottom border-secondary">
        <div>
          <span className="eyebrow mb-2">Thindaam Kitchen</span>
          <h2 className="font-display mb-0" style={{ fontSize: "clamp(2.1rem, 4vw, 3rem)", lineHeight: 1.1 }}>
            The Menu
          </h2>
        </div>

        <div className="d-flex flex-wrap gap-2 align-items-center">
          <button onClick={() => nav("/ask-ai")} className="btn-glass d-inline-flex align-items-center gap-2">
            <Bot size={15} />
            <span>Chef&apos;s Picks</span>
          </button>

          {isAdmin && (
            <button onClick={() => nav("/add_item")} className="btn-coral d-inline-flex align-items-center gap-2">
              <Plus size={15} />
              <span>Add Dish</span>
            </button>
          )}

          {!isAdmin && cartHasItems && (
            <button onClick={() => nav("/cart")} className="btn-coral d-inline-flex align-items-center gap-2">
              <ShoppingBag size={15} />
              <span>View Cart</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Underline Tabs */}
      <div className="d-flex align-items-center overflow-auto border-bottom border-secondary mb-4" style={{ scrollbarWidth: "none" }}>
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`menu-tab ${category === cat.value ? "active" : ""}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Restrained Search & Filter Strip */}
      <Row className="g-3 align-items-center mb-5">
        <Col md={5} lg={4}>
          <div className="position-relative">
            <Search
              size={16}
              style={{
                position: "absolute",
                top: "50%",
                left: "14px",
                transform: "translateY(-50%)",
                color: "#9a9186",
                pointerEvents: "none",
                zIndex: 2,
              }}
            />

            <input
              type="text"
              placeholder="Search dishes or ingredients"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass-input w-100"
              style={{
                paddingLeft: "44px",
                boxSizing: "border-box",
              }}
            />
          </div>
        </Col>

        <Col md={4} lg={4} className="d-flex gap-2">
          <button
            className={`btn-glass flex-grow-1 text-center py-2 ${dishType === "" ? "btn-coral" : ""}`}
            onClick={() => setDishType("")}
          >
            All
          </button>
          <button
            className={`btn-glass flex-grow-1 text-center py-2 ${dishType === "Veg" ? "btn-coral" : ""}`}
            onClick={() => setDishType("Veg")}
          >
            Vegetarian
          </button>
          <button
            className={`btn-glass flex-grow-1 text-center py-2 ${dishType === "Non-Veg" ? "btn-coral" : ""}`}
            onClick={() => setDishType("Non-Veg")}
          >
            Non-Veg
          </button>
        </Col>

        <Col md={3} lg={4} className="d-flex align-items-center gap-3">
          <span className="small text-nowrap tabular-nums" style={{ color: "#b8afa2" }}>
            Up to <strong style={{ color: "#f5f0e8" }}>₹{maxPrice}</strong>
          </span>
          <input
            type="range"
            min="50"
            max="1000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="form-range"
          />
        </Col>
      </Row>

      {/* Menu Grid */}
      {error && (
        <div className="surface-card p-4 text-center mb-4" style={{ color: "#e0927c" }}>
          {error}
        </div>
      )}

      <Row className="g-4 g-lg-5">
        {loading ? (
          [1, 2, 3, 4, 5, 6].map((n) => (
            <Col key={n} xs={12} sm={6} lg={4}>
              <div className="h-100">
                <div className="skeleton mb-3" style={{ height: "210px" }} />
                <div className="skeleton mb-2" style={{ height: "22px", width: "65%" }} />
                <div className="skeleton mb-3" style={{ height: "14px", width: "90%" }} />
                <div className="skeleton" style={{ height: "32px", width: "35%" }} />
              </div>
            </Col>
          ))
        ) : items.length === 0 ? (
          <Col xs={12}>
            <div className="surface-card p-5 text-center my-4">
              <h4 className="font-display mb-2" style={{ fontSize: "1.8rem" }}>No dishes match your filters</h4>
              <p className="text-muted small mb-4">Clear your search or choose another category to view the full menu.</p>
              <button
                onClick={() => { setSearchTerm(""); setCategory(""); setDishType(""); setMaxPrice(1000); }}
                className="btn-glass"
              >
                Reset Filters
              </button>
            </div>
          </Col>
        ) : (
          items.map((it) => {
            const id = it.DishId ?? it.id ?? it.dishid;
            const isVeg = (it.DishType || "Veg").toLowerCase() === "veg";

            return (
              <Col key={id} xs={12} sm={6} lg={4}>
                <article className="h-100 d-flex flex-column pb-4" style={{ borderBottom: "1px solid rgba(235, 226, 211, 0.14)" }}>
                  {/* Photography Frame */}
                  <div
                    className="position-relative overflow-hidden mb-3 cursor-pointer"
                    style={{ height: "220px", borderRadius: "2px", backgroundColor: "#1b1815" }}
                    onClick={() => setSelectedDish(it)}
                  >
                    <img
                      src={it.Image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"}
                      alt={it.DishName}
                      style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.35s ease" }}
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"; }}
                    />
                    <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                      <span className={isVeg ? "badge-green" : "badge-nonveg"}>
                        {isVeg ? "Veg" : "Non-Veg"}
                      </span>
                    </div>
                  </div>

                  {/* Category eyebrow */}
                  <div className="eyebrow mb-1" style={{ fontSize: "0.64rem", color: "#9a9186" }}>
                    {it.Category || "Chef Special"}
                  </div>

                  {/* Title & Price baseline */}
                  <div className="d-flex justify-content-between align-items-baseline gap-2 mb-2">
                    <h4
                      className="font-display mb-0 text-truncate"
                      title={it.DishName}
                      style={{ fontSize: "1.45rem", color: "#f5f0e8" }}
                    >
                      {it.DishName}
                    </h4>
                    <span
                      className="tabular-nums text-nowrap"
                      style={{ fontSize: "1rem", fontWeight: 500, color: "#c9a25e" }}
                    >
                      ₹{it.Price}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="small mb-2 flex-grow-1"
                    style={{
                      color: "#b8afa2",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      minHeight: "40px",
                      lineHeight: 1.6,
                    }}
                  >
                    {it.Ingredients}
                  </p>

                  {/* Food & Mood Tags preview */}
                  {(() => {
                    const foodList = normalizeTags(it.food_tags);
                    const moodList = normalizeTags(it.mood_tags);
                    const previewTags = [
                      ...foodList.map((t) => ({ label: t, kind: "food" })),
                      ...moodList.map((t) => ({ label: t, kind: "mood" })),
                    ].slice(0, 3);
                    if (!previewTags.length) return null;
                    return (
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {previewTags.map((tag) => (
                          <span
                            key={`${tag.kind}-${tag.label}`}
                            className={tag.kind === "food" ? "badge-coral" : "badge-green"}
                            style={{ fontSize: "0.62rem", padding: "2px 7px" }}
                          >
                            {tag.label}
                          </span>
                        ))}
                      </div>
                    );
                  })()}

                  {/* Actions */}
                  <div className="d-flex align-items-center justify-content-between mt-auto pt-2">
                    <button
                      onClick={() => setSelectedDish(it)}
                      className="btn-glass py-2 px-3"
                      style={{ fontSize: "0.7rem" }}
                    >
                      Details
                    </button>

                    <div className="d-flex gap-2">
                      {isAdmin ? (
                        <>
                          <button
                            onClick={() => nav(`/modify_item/${encodeURIComponent(id)}`)}
                            className="btn-glass p-2"
                            title="Edit Dish"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(id)}
                            className="btn-glass p-2"
                            style={{ color: "#d87a62" }}
                            title="Delete Dish"
                          >
                            <Trash2 size={15} />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleAddToCart(id)}
                          disabled={addingId === id}
                          className="btn-coral py-2 px-3"
                          style={{ fontSize: "0.7rem" }}
                        >
                          {addingId === id ? "Adding..." : "Add to Order"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Col>
            );
          })
        )}
      </Row>

      {/* Quick View Modal */}
      {selectedDish && (
        <Modal show={true} onHide={() => setSelectedDish(null)} centered dialogClassName="glass-modal">
          <Modal.Header closeButton closeVariant="white">
            <Modal.Title className="font-display" style={{ fontSize: "1.7rem", color: "#f5f0e8" }}>
              {selectedDish.DishName}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-4">
            <img
              src={selectedDish.Image}
              alt={selectedDish.DishName}
              className="w-100 mb-3"
              style={{ maxHeight: "260px", objectFit: "cover", borderRadius: "2px" }}
            />
            <div className="d-flex gap-2 mb-3">
              <span className="badge-coral">{selectedDish.Category}</span>
              <span className={selectedDish.DishType === "Veg" ? "badge-green" : "badge-nonveg"}>
                {selectedDish.DishType}
              </span>
            </div>
            <h6 className="text-uppercase small mb-2" style={{ color: "#9a9186", letterSpacing: "0.1em" }}>
              Ingredients
            </h6>
            <p className="mb-4" style={{ color: "#c4bbb0", lineHeight: 1.7 }}>
              {selectedDish.Ingredients}
            </p>
            {(() => {
              const foodList = normalizeTags(selectedDish.food_tags);
              const moodList = normalizeTags(selectedDish.mood_tags);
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
            <div className="d-flex justify-content-between align-items-center pt-3 border-top border-secondary">
              <span className="font-display tabular-nums" style={{ fontSize: "1.7rem", color: "#c9a25e" }}>
                ₹{selectedDish.Price}
              </span>
              {!isAdmin && (
                <button
                  onClick={() => { handleAddToCart(selectedDish.DishId); setSelectedDish(null); }}
                  className="btn-coral"
                >
                  Add to Order
                </button>
              )}
            </div>
          </Modal.Body>
        </Modal>
      )}
    </Container>
  );
}

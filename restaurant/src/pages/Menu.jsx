import React, { useEffect, useState, useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Modal from "react-bootstrap/Modal";
import { Search, Filter, Plus, ShoppingBag, Bot, Star, Sparkles, Trash2, Edit3, Eye, Flame } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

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
    <Container className="py-4">
      {/* Header Banner */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <div className="badge-glass badge-coral mb-2">
            <Flame size={14} className="text-rose-400" />
            <span>Freshly Cooked Gourmet Menu</span>
          </div>
          <h2 className="display-6 fw-extrabold text-white mb-0">
            Explore Culinary <span className="text-gradient-coral">Delights</span>
          </h2>
        </div>

        <div className="d-flex gap-2 align-items-center">
          <button onClick={() => nav("/ask-ai")} className="btn-glass d-inline-flex align-items-center gap-2">
            <Bot size={18} className="text-purple-400" />
            <span>Ask Chef AI</span>
          </button>

          {isAdmin && (
            <button onClick={() => nav("/add_item")} className="btn-coral d-inline-flex align-items-center gap-2">
              <Plus size={18} />
              <span>Add New Dish</span>
            </button>
          )}

          {!isAdmin && cartHasItems && (
            <button onClick={() => nav("/cart")} className="btn-coral d-inline-flex align-items-center gap-2">
              <ShoppingBag size={18} />
              <span>Go to Cart</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-card p-3 p-md-4 mb-4">
        <Row className="g-3 align-items-center">
          {/* Search Input */}
          <Col md={5} lg={4}>
            <div className="position-relative">
              <Search size={18} className="position-absolute text-muted" style={{ top: "14px", left: "14px" }} />
              <input
                type="text"
                placeholder="Search by dish name or ingredients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-input w-100 ps-5"
              />
            </div>
          </Col>

          {/* Type Filter Pill Tabs */}
          <Col md={4} lg={4} className="d-flex gap-2">
            <button
              className={`btn-glass flex-grow-1 text-center py-2 ${dishType === "" ? "border-danger text-rose-400" : "text-muted"}`}
              onClick={() => setDishType("")}
            >
              All Types
            </button>
            <button
              className={`btn-glass flex-grow-1 text-center py-2 ${dishType === "Veg" ? "border-success text-emerald-400" : "text-muted"}`}
              onClick={() => setDishType("Veg")}
            >
              🥬 Veg
            </button>
            <button
              className={`btn-glass flex-grow-1 text-center py-2 ${dishType === "Non-Veg" ? "border-danger text-rose-400" : "text-muted"}`}
              onClick={() => setDishType("Non-Veg")}
            >
              🍖 Non-Veg
            </button>
          </Col>

          {/* Max Price Slider */}
          <Col md={3} lg={4} className="d-flex align-items-center gap-3">
            <span className="text-muted small text-nowrap">Max Price: <strong className="text-white">₹{maxPrice}</strong></span>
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

        {/* Category Pills Bar */}
        <div className="d-flex gap-2 overflow-auto pt-3 border-top border-secondary mt-3 pb-1" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`btn-glass py-2 px-3 text-nowrap ${category === cat.value ? "btn-coral text-white" : "text-muted"}`}
              style={{ fontSize: "0.85rem", borderRadius: "20px" }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid Content */}
      {error && <div className="glass-card p-4 text-center text-danger mb-4">{error}</div>}

      <Row className="g-4">
        {loading ? (
          // Skeleton Cards
          [1, 2, 3, 4, 5, 6].map((n) => (
            <Col key={n} xs={12} sm={6} md={4} lg={4}>
              <div className="glass-card p-3 h-100">
                <div className="skeleton mb-3" style={{ height: "180px" }} />
                <div className="skeleton mb-2" style={{ height: "24px", width: "70%" }} />
                <div className="skeleton mb-3" style={{ height: "16px", width: "90%" }} />
                <div className="d-flex justify-content-between align-items-center">
                  <div className="skeleton" style={{ height: "24px", width: "30%" }} />
                  <div className="skeleton" style={{ height: "36px", width: "40%" }} />
                </div>
              </div>
            </Col>
          ))
        ) : items.length === 0 ? (
          <Col xs={12}>
            <div className="glass-card p-5 text-center my-4">
              <Sparkles size={48} className="text-muted mb-3" />
              <h4 className="fw-bold text-white mb-2">No Dishes Found</h4>
              <p className="text-muted small mb-3">Try clearing search filters or pick a different category.</p>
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
              <Col key={id} xs={12} sm={6} md={4} lg={4}>
                <div className="glass-card glass-card-hover h-100 overflow-hidden d-flex flex-column">
                  {/* Dish Image Banner */}
                  <div className="position-relative overflow-hidden" style={{ height: "190px" }}>
                    <img
                      src={it.Image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"}
                      alt={it.DishName}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"; }}
                    />
                    <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                      <span className={isVeg ? "badge-green" : "badge-coral"}>
                        {isVeg ? "🥬 Veg" : "🍖 Non-Veg"}
                      </span>
                    </div>

                    <div style={{ position: "absolute", top: "12px", right: "12px" }}>
                      <span className="badge-glass badge-amber fw-bold">
                        <Star size={12} fill="#f59e0b" className="text-warning" />
                        4.8
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-3 p-md-4 d-flex flex-column flex-grow-1">
                    <div className="text-muted small mb-1 text-uppercase fw-semibold" style={{ fontSize: "0.7rem", letterSpacing: "1px" }}>
                      {it.Category || "Chef Special"}
                    </div>

                    <h4 className="fw-bold text-white mb-2 text-truncate" title={it.DishName}>
                      {it.DishName}
                    </h4>

                    <p className="text-muted small mb-3 flex-grow-1" style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      minHeight: "38px"
                    }}>
                      {it.Ingredients}
                    </p>

                    <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary mt-auto">
                      <div>
                        <span className="text-muted small d-block" style={{ fontSize: "0.7rem" }}>Price</span>
                        <span className="fs-5 fw-extrabold text-white">₹{it.Price}</span>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          onClick={() => setSelectedDish(it)}
                          className="btn-glass p-2"
                          title="Quick View"
                        >
                          <Eye size={18} />
                        </button>

                        {isAdmin ? (
                          <>
                            <button
                              onClick={() => nav(`/modify_item/${encodeURIComponent(id)}`)}
                              className="btn-glass p-2 text-warning"
                              title="Edit Dish"
                            >
                              <Edit3 size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(id)}
                              className="btn-glass p-2 text-danger"
                              title="Delete Dish"
                            >
                              <Trash2 size={18} />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => handleAddToCart(id)}
                            disabled={addingId === id}
                            className="btn-coral d-inline-flex align-items-center gap-1 py-2 px-3"
                            style={{ fontSize: "0.85rem" }}
                          >
                            <ShoppingBag size={16} />
                            <span>{addingId === id ? "Adding..." : "Add"}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Col>
            );
          })
        )}
      </Row>

      {/* Quick View Modal */}
      {selectedDish && (
        <Modal show={true} onHide={() => setSelectedDish(null)} centered dialogClassName="glass-modal">
          <Modal.Header closeButton closeVariant="white">
            <Modal.Title className="fw-bold text-white">{selectedDish.DishName}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-4">
            <img
              src={selectedDish.Image}
              alt={selectedDish.DishName}
              className="w-100 rounded-4 mb-3"
              style={{ maxHeight: "250px", objectFit: "cover" }}
            />
            <div className="d-flex gap-2 mb-3">
              <span className="badge-coral">{selectedDish.Category}</span>
              <span className={selectedDish.DishType === "Veg" ? "badge-green" : "badge-coral"}>
                {selectedDish.DishType}
              </span>
            </div>
            <h6 className="fw-bold text-white mb-2">Ingredients & Recipe Profile:</h6>
            <p className="text-muted mb-4">{selectedDish.Ingredients}</p>
            <div className="d-flex justify-content-between align-items-center pt-3 border-top border-secondary">
              <span className="fs-4 fw-extrabold text-white">₹{selectedDish.Price}</span>
              {!isAdmin && (
                <button
                  onClick={() => { handleAddToCart(selectedDish.DishId); setSelectedDish(null); }}
                  className="btn-coral"
                >
                  Add to Cart
                </button>
              )}
            </div>
          </Modal.Body>
        </Modal>
      )}
    </Container>
  );
}

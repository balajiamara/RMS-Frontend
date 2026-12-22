import React, { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Bot, Sparkles, Send, ShoppingBag, ArrowLeft, Star, HeartHandshake, Smile, Coffee, Flame, RefreshCw } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") ||
  "https://rms-i0wj.onrender.com";

export default function AskAI() {
  const nav = useNavigate();
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role?.toLowerCase() === "admin";

  const [mood, setMood] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cartHasItems, setCartHasItems] = useState(false);
  const [addingId, setAddingId] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const moodChips = [
    { label: "😊 Happy & Energetic", value: "happy" },
    { label: "🥗 Light & Healthy", value: "light" },
    { label: "🍕 Comfort Food Craving", value: "comfort" },
    { label: "😫 Stressed & Tired", value: "stressed" },
    { label: "🎉 Party / Group Dining", value: "party" },
    { label: "👑 Special Celebration", value: "special" },
    { label: "🍵 Recovery / Light Soup", value: "ill" },
  ];

  async function handleAskAI(selectedMood) {
    const targetMood = selectedMood || mood;
    if (!targetMood) {
      setError("Please pick a mood or enter your craving!");
      return;
    }

    setMood(targetMood);
    setHasSearched(true);
    setLoading(true);
    setError("");
    setItems([]);

    try {
      const res = await fetch(`${API_BASE}/recommend/`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ mood: targetMood }),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "AI service temporarily unavailable");

      let result = [];
      if (Array.isArray(data)) result = data;
      else if (Array.isArray(data.items)) result = data.items;
      else if (Array.isArray(data.recommendations)) result = data.recommendations;
      else if (Array.isArray(data.data)) result = data.data;

      setItems(result);
    } catch (err) {
      console.error("AskAI error:", err);
      setError("Chef AI is thinking hard... Please try picking a different mood tag!");
    } finally {
      setLoading(false);
    }
  }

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
    } catch (err) {
      console.warn("checkCart failed:", err);
    }
  }

  useEffect(() => {
    checkCart();
  }, []);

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
      if (!res.ok) throw new Error(data?.error || "Failed");

      setCartHasItems(true);
    } catch {
      alert("Failed to add to cart");
    } finally {
      setAddingId(null);
    }
  }

  return (
    <Container className="py-4" style={{ maxWidth: "1000px" }}>
      {/* Header Banner */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="badge-glass badge-coral mb-2">
            <Bot size={14} className="text-purple-400" />
            <span>OpenAI Culinary Recommendation Assistant</span>
          </div>
          <h2 className="display-6 fw-extrabold text-white mb-0">Chef AI <span className="text-gradient-indigo">Foodie Assistant</span></h2>
        </div>

        <Link to="/menu" className="btn-glass text-decoration-none d-inline-flex align-items-center gap-2">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </div>

      {/* Mood Selector Hero Box */}
      <div className="glass-card p-4 p-md-5 mb-4 position-relative overflow-hidden" style={{
        background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.15) 100%)"
      }}>
        <div className="d-flex align-items-center gap-3 mb-3">
          <div style={{
            width: "50px",
            height: "50px",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 25px rgba(99, 102, 241, 0.5)"
          }}>
            <Bot size={28} className="text-white" />
          </div>
          <div>
            <h4 className="fw-bold text-white mb-0">What are you in the mood for today?</h4>
            <p className="text-muted small mb-0">Pick a mood chip below and let our AI curate dish recommendations for you.</p>
          </div>
        </div>

        {/* Quick Mood Chips */}
        <div className="d-flex flex-wrap gap-2 my-4">
          {moodChips.map((chip) => (
            <button
              key={chip.value}
              onClick={() => handleAskAI(chip.value)}
              className={`btn-glass py-2 px-3 ${mood === chip.value ? "btn-coral border-rose-400 text-white" : "text-white-50"}`}
              style={{ fontSize: "0.88rem", borderRadius: "20px" }}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Custom Input */}
        <form onSubmit={(e) => { e.preventDefault(); handleAskAI(); }} className="d-flex gap-2">
          <input
            type="text"
            placeholder="Or type custom craving e.g. Spicy noodles, comforting soup, sweet dessert..."
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="glass-input flex-grow-1"
          />
          <button type="submit" disabled={loading} className="btn-coral d-inline-flex align-items-center gap-2 px-4 text-nowrap">
            <Sparkles size={18} />
            <span>{loading ? "Chef is Thinking..." : "Ask Chef AI"}</span>
          </button>
        </form>
      </div>

      {error && <div className="glass-card p-4 text-center text-danger mb-4">{error}</div>}

      {/* Loading Skeleton */}
      {loading && (
        <div className="glass-card p-5 text-center my-4">
          <div className="spinner-border text-purple-400 mb-3" role="status" />
          <h5 className="fw-bold text-white mb-2">Analyzing your flavor profile...</h5>
          <p className="text-muted small">Searching our kitchen menu for the best pairings matching "{mood}"</p>
        </div>
      )}

      {/* Recommendations Grid */}
      {!loading && hasSearched && items.length === 0 && !error && (
        <div className="glass-card p-5 text-center my-4">
          <Coffee size={48} className="text-muted mb-3" />
          <h4 className="fw-bold text-white mb-2">No Specific Match Found</h4>
          <p className="text-muted small mb-3">Try clicking one of the mood chips above like "Happy", "Comfort", or "Light".</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold text-white d-flex align-items-center gap-2">
              <Sparkles size={20} className="text-purple-400" />
              <span>Chef AI Recommendations for <strong className="text-gradient-indigo">"{mood}"</strong>:</span>
            </h4>

            {!isAdmin && cartHasItems && (
              <button onClick={() => nav("/cart")} className="btn-coral py-2 px-3 d-inline-flex align-items-center gap-2" style={{ fontSize: "0.85rem" }}>
                <ShoppingBag size={16} />
                <span>Go to Cart</span>
              </button>
            )}
          </div>

          <Row className="g-4">
            {items.map((it) => {
              const id = it.DishId;
              return (
                <Col key={id} xs={12} sm={6} md={4}>
                  <div className="glass-card glass-card-hover h-100 overflow-hidden d-flex flex-column">
                    <div className="position-relative overflow-hidden" style={{ height: "180px" }}>
                      <img
                        src={it.Image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"}
                        alt={it.DishName}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"; }}
                      />
                      <div style={{ position: "absolute", top: "12px", right: "12px" }}>
                        <span className="badge-glass badge-coral fw-bold">₹{it.Price}</span>
                      </div>
                    </div>

                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h4 className="fw-bold text-white mb-2">{it.DishName}</h4>

                      {it.reason && (
                        <div className="p-3 rounded-3 mb-3 flex-grow-1" style={{
                          background: "rgba(99, 102, 241, 0.15)",
                          borderLeft: "4px solid #6366f1",
                          fontSize: "0.82rem",
                          color: "#cbd5e1"
                        }}>
                          <strong className="text-purple-300 d-block mb-1">🤖 Chef AI Note:</strong>
                          <span>{it.reason}</span>
                        </div>
                      )}

                      <div className="d-flex justify-content-between align-items-center pt-3 border-top border-secondary mt-auto">
                        <button onClick={() => nav(`/view_item/${id}`)} className="btn-glass py-2 px-3" style={{ fontSize: "0.8rem" }}>
                          View Details
                        </button>

                        {!isAdmin && (
                          <button
                            onClick={() => handleAddToCart(id)}
                            disabled={addingId === id}
                            className="btn-coral py-2 px-3 d-inline-flex align-items-center gap-1"
                            style={{ fontSize: "0.8rem" }}
                          >
                            <ShoppingBag size={14} />
                            <span>{addingId === id ? "Adding..." : "Add to Cart"}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </div>
      )}
    </Container>
  );
}

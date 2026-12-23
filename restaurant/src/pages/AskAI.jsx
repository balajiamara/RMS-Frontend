import React, { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Bot, Sparkles, ShoppingBag, ArrowLeft, Coffee, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import {
  PREDEFINED_FOOD_TAGS,
  PREDEFINED_MOOD_TAGS,
  normalizeTags,
} from "../components/TagSelector";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") ||
  "https://rms-i0wj.onrender.com";

export default function AskAI() {
  const nav = useNavigate();
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role?.toLowerCase() === "admin";

  // Separate states so custom cravings are NEVER treated as mood tags
  const [selectedMoodTags, setSelectedMoodTags] = useState([]);
  const [selectedFoodTags, setSelectedFoodTags] = useState([]);
  const [craving, setCraving] = useState("");

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cartHasItems, setCartHasItems] = useState(false);
  const [addingId, setAddingId] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [lastQuerySummary, setLastQuerySummary] = useState("");

  const toggleMoodTag = (tag) => {
    setSelectedMoodTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    if (error) setError("");
  };

  const toggleFoodTag = (tag) => {
    setSelectedFoodTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    if (error) setError("");
  };

  const clearAllSelections = () => {
    setSelectedMoodTags([]);
    setSelectedFoodTags([]);
    setCraving("");
    setError("");
  };

  const hasAnySelection =
    selectedMoodTags.length > 0 ||
    selectedFoodTags.length > 0 ||
    craving.trim().length > 0;

  async function handleAskAI(e) {
    if (e && e.preventDefault) e.preventDefault();

    const trimmedCraving = craving.trim();
    if (
      selectedMoodTags.length === 0 &&
      selectedFoodTags.length === 0 &&
      !trimmedCraving
    ) {
      setError("Select at least one mood, food preference, or enter a craving.");
      return;
    }

    const summaryParts = [];
    if (selectedMoodTags.length > 0) summaryParts.push(selectedMoodTags.join(", "));
    if (selectedFoodTags.length > 0) summaryParts.push(selectedFoodTags.join(", "));
    if (trimmedCraving) summaryParts.push(`"${trimmedCraving}"`);
    setLastQuerySummary(summaryParts.join(" · "));

    setHasSearched(true);
    setLoading(true);
    setError("");
    setItems([]);

    try {
      const payload = new URLSearchParams();

      // Send mood_tags and food_tags strictly as JSON arrays of selected tags
      payload.append("mood_tags", JSON.stringify(selectedMoodTags));
      payload.append("food_tags", JSON.stringify(selectedFoodTags));

      // Send free-text craving separately (never placed inside mood_tags)
      if (trimmedCraving) {
        payload.append("craving", trimmedCraving);
      }

      // Backward-compatible `mood` field for legacy backend logic
      payload.append(
        "mood",
        selectedMoodTags.length > 0
          ? selectedMoodTags.join(", ")
          : trimmedCraving || selectedFoodTags.join(", ")
      );

      const res = await fetch(`${API_BASE}/recommend/`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload,
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Recommendations are temporarily unavailable.");

      let result = [];
      if (Array.isArray(data)) result = data;
      else if (Array.isArray(data.items)) result = data.items;
      else if (Array.isArray(data.recommendations)) result = data.recommendations;
      else if (Array.isArray(data.data)) result = data.data;

      setItems(result);
    } catch (err) {
      console.error("AskAI error:", err);
      setError(err.message || "Unable to fetch recommendations right now. Please try again.");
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
      alert("Unable to add item to cart. Please try again.");
    } finally {
      setAddingId(null);
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: "1040px" }}>
      {/* Header Banner */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4 pb-4 border-bottom border-secondary">
        <div>
          <span className="eyebrow mb-2">Thindaam Recommendations</span>
          <h2 className="font-display mb-0" style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)" }}>
            Chef &apos;s Picks
          </h2>
        </div>

        <Link to="/menu" className="btn-glass text-decoration-none d-inline-flex align-items-center gap-2">
          <ArrowLeft size={15} />
          <span>Back to Menu</span>
        </Link>
      </div>

      {/* Selector Panel */}
      <form onSubmit={handleAskAI} className="surface-card p-4 p-md-5 mb-4">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "2px",
              border: "1px solid rgba(201, 162, 94, 0.45)",
              background: "rgba(201, 162, 94, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Bot size={22} style={{ color: "#c9a25e" }} />
          </div>
          <div>
            <h4 className="font-display mb-0" style={{ fontSize: "1.6rem" }}>
              Tell us what you feel like eating
            </h4>
            <p className="text-muted small mb-0">
              Choose one or more moods, combine food preferences, or describe a craving in your own words.
            </p>
          </div>
        </div>

        {/* All Mood Tags (multi-select) */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-baseline mb-2">
            <span className="eyebrow" style={{ fontSize: "0.66rem", color: "#c4bbb0" }}>
              Mood &amp; Occasion
            </span>
            <span className="small tabular-nums" style={{ color: "#9a9186", fontSize: "0.74rem" }}>
              {selectedMoodTags.length} selected
            </span>
          </div>
          <div className="d-flex flex-wrap gap-2">
            {PREDEFINED_MOOD_TAGS.map((tag) => {
              const active = selectedMoodTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleMoodTag(tag)}
                  className={`btn-glass py-2 px-3 ${active ? "btn-coral" : ""}`}
                  style={{ fontSize: "0.76rem" }}
                  aria-pressed={active}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* All Food Preference Tags (multi-select) */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-baseline mb-2">
            <span className="eyebrow" style={{ fontSize: "0.66rem", color: "#c4bbb0" }}>
              Food Preferences
            </span>
            <span className="small tabular-nums" style={{ color: "#9a9186", fontSize: "0.74rem" }}>
              {selectedFoodTags.length} selected
            </span>
          </div>
          <div className="d-flex flex-wrap gap-2">
            {PREDEFINED_FOOD_TAGS.map((tag) => {
              const active = selectedFoodTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleFoodTag(tag)}
                  className={`btn-glass py-1 px-3 ${active ? "btn-coral" : ""}`}
                  style={{ fontSize: "0.74rem" }}
                  aria-pressed={active}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Removable Chips */}
        {(selectedMoodTags.length > 0 || selectedFoodTags.length > 0) && (
          <div
            className="p-3 mb-4"
            style={{
              backgroundColor: "#141210",
              border: "1px solid rgba(235, 226, 211, 0.14)",
              borderRadius: "2px",
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="eyebrow" style={{ fontSize: "0.62rem", color: "#9a9186" }}>
                Selected Filters
              </span>
              <button
                type="button"
                onClick={clearAllSelections}
                className="btn p-0 border-0 small"
                style={{ color: "#c9a25e", fontSize: "0.74rem", background: "transparent" }}
              >
                Clear all
              </button>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {selectedMoodTags.map((tag) => (
                <span
                  key={`sel-mood-${tag}`}
                  className="badge-green d-inline-flex align-items-center gap-2"
                  style={{ padding: "4px 8px 4px 10px" }}
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => toggleMoodTag(tag)}
                    aria-label={`Remove ${tag}`}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "inherit",
                      padding: 0,
                      display: "inline-flex",
                      cursor: "pointer",
                    }}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
              {selectedFoodTags.map((tag) => (
                <span
                  key={`sel-food-${tag}`}
                  className="badge-coral d-inline-flex align-items-center gap-2"
                  style={{ padding: "4px 8px 4px 10px" }}
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => toggleFoodTag(tag)}
                    aria-label={`Remove ${tag}`}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "inherit",
                      padding: 0,
                      display: "inline-flex",
                      cursor: "pointer",
                    }}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Separate Custom Craving Input */}
        <div className="mb-2">
          <label htmlFor="custom-craving" className="eyebrow mb-2" style={{ fontSize: "0.66rem", color: "#c4bbb0" }}>
            Custom Craving (Optional)
          </label>
          <div className="d-flex flex-column flex-sm-row gap-2">
            <input
              id="custom-craving"
              type="text"
              placeholder="e.g. spicy noodles, light soup, something warm with paneer..."
              value={craving}
              onChange={(e) => {
                setCraving(e.target.value);
                if (error) setError("");
              }}
              className="glass-input flex-grow-1"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-coral d-inline-flex align-items-center justify-content-center gap-2 px-4 text-nowrap"
            >
              <Sparkles size={16} />
              <span>{loading ? "Finding dishes..." : "Get Recommendations"}</span>
            </button>
          </div>
        </div>

        {hasAnySelection && craving.trim() && (
          <div className="small mt-2" style={{ color: "#9a9186" }}>
            Custom craving is sent separately from your selected mood tags.
          </div>
        )}
      </form>

      {error && (
        <div
          role="alert"
          className="surface-card p-3 px-4 text-center mb-4"
          style={{ borderColor: "rgba(184, 86, 60, 0.55)", color: "#f4b2a0" }}
        >
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="surface-card p-5 text-center my-4">
          <div className="spinner-border mb-3" role="status" style={{ color: "#c9a25e" }} />
          <h5 className="font-display mb-2" style={{ fontSize: "1.6rem" }}>
            Matching dishes to your taste...
          </h5>
          <p className="text-muted small mb-0">
            Checking our menu for {lastQuerySummary || "your preferences"}.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!loading && hasSearched && items.length === 0 && !error && (
        <div className="surface-card p-5 text-center my-4">
          <Coffee size={40} style={{ color: "#8c8378" }} className="mb-3" />
          <h4 className="font-display mb-2" style={{ fontSize: "1.7rem" }}>
            No exact match found
          </h4>
          <p className="text-muted small mb-3">
            Try removing a filter or choosing a broader mood or food preference.
          </p>
          <button type="button" onClick={clearAllSelections} className="btn-glass">
            Reset Selections
          </button>
        </div>
      )}

      {/* Recommendations Grid */}
      {!loading && items.length > 0 && (
        <div className="mb-4">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
            <div>
              <h4 className="font-display mb-0" style={{ fontSize: "1.8rem" }}>
                Recommended for you
              </h4>
              {lastQuerySummary && (
                <p className="text-muted small mb-0">Based on: {lastQuerySummary}</p>
              )}
            </div>

            {!isAdmin && cartHasItems && (
              <button
                onClick={() => nav("/cart")}
                className="btn-coral py-2 px-3 d-inline-flex align-items-center gap-2"
                style={{ fontSize: "0.75rem" }}
              >
                <ShoppingBag size={14} />
                <span>View Cart</span>
              </button>
            )}
          </div>

          <Row className="g-4">
            {items.map((it) => {
              const id = it.DishId ?? it.id;
              const foodList = normalizeTags(it.food_tags);
              const moodList = normalizeTags(it.mood_tags);

              return (
                <Col key={id} xs={12} sm={6} md={4}>
                  <div className="surface-card h-100 overflow-hidden d-flex flex-column">
                    <div className="position-relative overflow-hidden" style={{ height: "185px" }}>
                      <img
                        src={it.Image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"}
                        alt={it.DishName}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
                        }}
                      />
                      <div style={{ position: "absolute", top: "12px", right: "12px" }}>
                        <span className="badge-coral tabular-nums" style={{ background: "rgba(20, 18, 16, 0.88)" }}>
                          ₹{it.Price}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h4 className="font-display mb-2" style={{ fontSize: "1.45rem", color: "#f5f0e8" }}>
                        {it.DishName}
                      </h4>

                      {(foodList.length > 0 || moodList.length > 0) && (
                        <div className="d-flex flex-wrap gap-1 mb-3">
                          {foodList.map((tag) => (
                            <span
                              key={`food-${tag}`}
                              className="badge-coral"
                              style={{ fontSize: "0.62rem", padding: "2px 7px" }}
                            >
                              {tag}
                            </span>
                          ))}
                          {moodList.map((tag) => (
                            <span
                              key={`mood-${tag}`}
                              className="badge-green"
                              style={{ fontSize: "0.62rem", padding: "2px 7px" }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {it.reason && (
                        <div
                          className="p-3 mb-3 flex-grow-1"
                          style={{
                            background: "rgba(201, 162, 94, 0.08)",
                            borderLeft: "2px solid #c9a25e",
                            fontSize: "0.84rem",
                            color: "#c4bbb0",
                            lineHeight: 1.55,
                          }}
                        >
                          <strong className="eyebrow d-block mb-1" style={{ fontSize: "0.62rem" }}>
                            Chef &apos;s Note
                          </strong>
                          <span>{it.reason}</span>
                        </div>
                      )}

                      <div className="d-flex justify-content-between align-items-center pt-3 border-top border-secondary mt-auto">
                        <button
                          onClick={() => nav(`/view_item/${id}`)}
                          className="btn-glass py-2 px-3"
                          style={{ fontSize: "0.7rem" }}
                        >
                          Details
                        </button>

                        {!isAdmin && (
                          <button
                            onClick={() => handleAddToCart(id)}
                            disabled={addingId === id}
                            className="btn-coral py-2 px-3 d-inline-flex align-items-center gap-1"
                            style={{ fontSize: "0.7rem" }}
                          >
                            <ShoppingBag size={13} />
                            <span>{addingId === id ? "Adding..." : "Add to Order"}</span>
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

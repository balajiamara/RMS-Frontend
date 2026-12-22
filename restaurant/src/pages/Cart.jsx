import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { ShoppingBag, ArrowLeft, Trash2, ShieldCheck, Sparkles, ArrowRight, Tag } from "lucide-react";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") ||
  "https://rms-i0wj.onrender.com";

export default function CartPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function fetchCart() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/get_cart/`, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.msg || `Status ${res.status}`);
      }
      const data = await res.json();
      setItems(Array.isArray(data.cart_items) ? data.cart_items : []);
    } catch (e) {
      console.error("Cart fetch error:", e);
      setError(e.message || "Failed to load cart");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCart();
  }, []);

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, it) => sum + (parseFloat(it.Price) || 0) * (it.quantity || 1),
        0
      ),
    [items]
  );

  const deliveryFee = subtotal > 0 ? 49 : 0;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal + deliveryFee + taxes;

  async function handlePlaceOrder() {
    if (!items.length) return;

    try {
      setPlacing(true);
      const res = await fetch(`${API_BASE}/place_order/`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || data.msg || `Status ${res.status}`);
      }

      nav("/checkout", {
        state: {
          order_id: data.order_id,
          total_price: data.total_price || grandTotal,
        },
      });
    } catch (e) {
      console.error("Place order error:", e);
      alert("Failed to place order: " + (e.message || "unknown"));
    } finally {
      setPlacing(false);
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: "1000px" }}>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4 pb-4 border-bottom border-secondary">
        <div>
          <span className="eyebrow mb-2">Your Selection · {items.length} {items.length === 1 ? "Item" : "Items"}</span>
          <h2 className="font-display mb-0" style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)" }}>
            Your Order
          </h2>
        </div>

        <Link to="/menu" className="btn-glass text-decoration-none d-inline-flex align-items-center gap-2">
          <ArrowLeft size={15} />
          <span>Back to Menu</span>
        </Link>
      </div>

      {error && <div className="surface-card p-4 text-center mb-4" style={{ color: "#e0927c" }}>{error}</div>}

      {loading ? (
        <div className="surface-card p-5 text-center my-4">
          <div className="skeleton mx-auto mb-3" style={{ height: "32px", width: "45%" }} />
          <div className="skeleton mx-auto" style={{ height: "16px", width: "65%" }} />
        </div>
      ) : items.length === 0 ? (
        <div className="surface-card p-5 text-center my-4">
          <ShoppingBag size={40} style={{ color: "#8c8378" }} className="mb-3" />
          <h4 className="font-display mb-2" style={{ fontSize: "1.8rem" }}>Your basket is empty</h4>
          <p className="text-muted small mb-4">Add dishes from the menu to begin your order.</p>
          <Link to="/menu" className="btn-coral text-decoration-none d-inline-flex align-items-center gap-2">
            <span>Browse Menu</span>
          </Link>
        </div>
      ) : (
        <Row className="g-5">
          {/* Hairline-separated Order Ledger */}
          <Col lg={7}>
            <div style={{ borderTop: "1px solid rgba(235, 226, 211, 0.14)" }}>
              {items.map((it) => {
                const id = it.DishId ?? it.id ?? it.dishid;
                const qty = it.quantity || 1;
                const lineTotal = (parseFloat(it.Price) || 0) * qty;

                return (
                  <div
                    key={id}
                    className="py-3 d-flex align-items-center gap-3"
                    style={{ borderBottom: "1px solid rgba(235, 226, 211, 0.14)" }}
                  >
                    <img
                      src={it.Image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80"}
                      alt={it.DishName}
                      style={{ width: "84px", height: "72px", objectFit: "cover", borderRadius: "2px" }}
                    />

                    <div className="flex-grow-1">
                      <div className="eyebrow" style={{ fontSize: "0.62rem", color: "#9a9186" }}>{it.Category}</div>
                      <h5 className="font-display mb-1" style={{ fontSize: "1.35rem", color: "#f5f0e8" }}>{it.DishName}</h5>
                      <span className="small tabular-nums" style={{ color: "#b8afa2" }}>
                        Qty {qty} × ₹{it.Price}
                      </span>
                    </div>

                    <div className="text-end tabular-nums" style={{ fontSize: "1.05rem", color: "#f5f0e8", fontWeight: 500 }}>
                      ₹{lineTotal}
                    </div>
                  </div>
                );
              })}
            </div>
          </Col>

          {/* Bill Summary Sidebar */}
          <Col lg={5}>
            <div className="surface-card p-4 sticky-top" style={{ top: "100px" }}>
              <h4 className="font-display mb-4 pb-3 border-bottom border-secondary" style={{ fontSize: "1.6rem" }}>
                Order Summary
              </h4>

              <div className="d-flex justify-content-between mb-2 small" style={{ color: "#b8afa2" }}>
                <span>Subtotal</span>
                <span className="tabular-nums" style={{ color: "#f5f0e8" }}>₹{subtotal}</span>
              </div>

              <div className="d-flex justify-content-between mb-2 small" style={{ color: "#b8afa2" }}>
                <span>Delivery Fee</span>
                <span className="tabular-nums" style={{ color: "#f5f0e8" }}>₹{deliveryFee}</span>
              </div>

              <div className="d-flex justify-content-between mb-3 small" style={{ color: "#b8afa2" }}>
                <span>Taxes &amp; GST (5%)</span>
                <span className="tabular-nums" style={{ color: "#f5f0e8" }}>₹{taxes}</span>
              </div>

              <div className="pt-3 border-top border-secondary d-flex justify-content-between align-items-baseline mb-4">
                <div>
                  <span className="small d-block" style={{ color: "#9a9186" }}>Total</span>
                  <span className="font-display tabular-nums" style={{ fontSize: "1.9rem", color: "#c9a25e" }}>₹{grandTotal}</span>
                </div>
                <span className="small" style={{ color: "#9ec8a7" }}>Est. 25 min</span>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                className="btn-coral w-100 py-3 d-flex align-items-center justify-content-center gap-2"
              >
                <span>{placing ? "Processing..." : "Proceed to Checkout"}</span>
                <ArrowRight size={15} />
              </button>

              <div className="d-flex align-items-center justify-content-center gap-2 small mt-3" style={{ color: "#9a9186" }}>
                <ShieldCheck size={14} style={{ color: "#9ec8a7" }} />
                <span>Encrypted Stripe Payment</span>
              </div>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
}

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
    <Container className="py-4" style={{ maxWidth: "1000px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="badge-glass badge-coral mb-2">
            <ShoppingBag size={14} className="text-rose-400" />
            <span>Shopping Basket ({items.length} Items)</span>
          </div>
          <h2 className="display-6 fw-extrabold text-white mb-0">Your Gourmet <span className="text-gradient-coral">Order</span></h2>
        </div>

        <Link to="/menu" className="btn-glass d-inline-flex align-items-center gap-2">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </div>

      {error && <div className="glass-card p-4 text-center text-danger mb-4">{error}</div>}

      {loading ? (
        <div className="glass-card p-5 text-center my-4">
          <div className="skeleton mx-auto mb-3" style={{ height: "40px", width: "50%" }} />
          <div className="skeleton mx-auto mb-2" style={{ height: "20px", width: "70%" }} />
        </div>
      ) : items.length === 0 ? (
        <div className="glass-card p-5 text-center my-4">
          <ShoppingBag size={64} className="text-muted mb-3" />
          <h4 className="fw-bold text-white mb-2">Your Basket is Empty</h4>
          <p className="text-muted small mb-4">Looks like you haven't added any gourmet dishes yet.</p>
          <Link to="/menu" className="btn-coral px-4 py-3 text-decoration-none d-inline-flex align-items-center gap-2">
            <Sparkles size={18} />
            <span>Explore Menu & Order</span>
          </Link>
        </div>
      ) : (
        <Row className="g-4">
          {/* Cart Items List */}
          <Col lg={7}>
            <div className="d-flex flex-column gap-3">
              {items.map((it) => {
                const id = it.DishId ?? it.id ?? it.dishid;
                const qty = it.quantity || 1;
                const lineTotal = (parseFloat(it.Price) || 0) * qty;

                return (
                  <div key={id} className="glass-card p-3 d-flex align-items-center gap-3">
                    <img
                      src={it.Image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80"}
                      alt={it.DishName}
                      className="rounded-3"
                      style={{ width: "90px", height: "80px", objectFit: "cover" }}
                    />

                    <div className="flex-grow-1">
                      <div className="text-muted small" style={{ fontSize: "0.75rem" }}>{it.Category}</div>
                      <h5 className="fw-bold text-white mb-1">{it.DishName}</h5>
                      <span className="text-muted small">Qty: <strong className="text-white">{qty}</strong> × ₹{it.Price}</span>
                    </div>

                    <div className="text-end">
                      <div className="fw-extrabold text-white fs-5">₹{lineTotal}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Col>

          {/* Order Summary Sidebar */}
          <Col lg={5}>
            <div className="glass-card p-4 sticky-top" style={{ top: "100px" }}>
              <h4 className="fw-bold text-white mb-4 pb-3 border-bottom border-secondary">Order Summary</h4>

              <div className="d-flex justify-content-between text-muted mb-2">
                <span>Subtotal</span>
                <span className="text-white fw-semibold">₹{subtotal}</span>
              </div>

              <div className="d-flex justify-content-between text-muted mb-2">
                <span>Express Delivery Fee</span>
                <span className="text-emerald-400 fw-semibold">₹{deliveryFee}</span>
              </div>

              <div className="d-flex justify-content-between text-muted mb-3">
                <span>Taxes & GST (5%)</span>
                <span className="text-white fw-semibold">₹{taxes}</span>
              </div>

              <div className="pt-3 border-top border-secondary d-flex justify-content-between align-items-center mb-4">
                <div>
                  <span className="text-muted small d-block">Grand Total</span>
                  <span className="fs-3 fw-extrabold text-gradient-coral">₹{grandTotal}</span>
                </div>
                <span className="badge-green">Estimated 25 mins</span>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                className="btn-coral w-100 py-3 fs-6 d-flex align-items-center justify-content-center gap-2"
              >
                <span>{placing ? "Processing Order..." : "Proceed to Checkout"}</span>
                <ArrowRight size={18} />
              </button>

              <div className="d-flex align-items-center justify-content-center gap-2 text-muted small mt-3">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span>100% Encrypted Stripe Payment</span>
              </div>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
}

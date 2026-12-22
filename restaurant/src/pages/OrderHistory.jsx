import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { PackageCheck, Clock, CheckCircle2, Utensils, Bike, Sparkles, ChevronDown, ChevronUp, AlertCircle } from "lucide-react";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") ||
  "https://rms-i0wj.onrender.com";

export default function OrderHistory() {
  const nav = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedOrder, setExpandedOrder] = useState(null);

  async function fetchOrders() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/my_orders/`, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Status ${res.status}`);
      }
      const data = await res.json();
      setOrders(Array.isArray(data.orders) ? data.orders : []);
      if (data.orders?.length > 0) {
        setExpandedOrder(data.orders[0].OrderId); // expand most recent
      }
    } catch (e) {
      console.error("Order fetch error:", e);
      setError(e.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  function getStepIndex(status) {
    const s = (status || "").toLowerCase();
    if (s === "delivered") return 4;
    if (s === "out for delivery") return 3;
    if (s === "preparing" || s === "paid") return 2;
    return 1; // confirmed / placed
  }

  return (
    <Container className="py-4" style={{ maxWidth: "900px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="badge-glass badge-coral mb-2">
            <PackageCheck size={14} className="text-rose-400" />
            <span>Real-Time Order Pipeline</span>
          </div>
          <h2 className="display-6 fw-extrabold text-white mb-0">Track Your <span className="text-gradient-coral">Orders</span></h2>
        </div>

        <Link to="/menu" className="btn-glass text-decoration-none">
          + Order More Food
        </Link>
      </div>

      {error && <div className="glass-card p-4 text-center text-danger mb-4">{error}</div>}

      {loading ? (
        <div className="glass-card p-5 text-center my-4">
          <div className="skeleton mx-auto mb-3" style={{ height: "40px", width: "50%" }} />
          <div className="skeleton mx-auto mb-2" style={{ height: "20px", width: "70%" }} />
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-card p-5 text-center my-4">
          <PackageCheck size={64} className="text-muted mb-3" />
          <h4 className="fw-bold text-white mb-2">No Active or Past Orders</h4>
          <p className="text-muted small mb-4">You haven't placed any food orders yet.</p>
          <Link to="/menu" className="btn-coral text-decoration-none px-4 py-3 d-inline-flex align-items-center gap-2">
            <Sparkles size={18} />
            <span>Browse Gourmet Menu</span>
          </Link>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {orders.map((order) => {
            const isExpanded = expandedOrder === order.OrderId;
            const currentStep = getStepIndex(order.Status);

            return (
              <div key={order.OrderId} className="glass-card overflow-hidden">
                {/* Header Row */}
                <div
                  onClick={() => setExpandedOrder(isExpanded ? null : order.OrderId)}
                  className="p-4 cursor-pointer d-flex flex-wrap justify-content-between align-items-center gap-3"
                  style={{ background: isExpanded ? "rgba(255, 255, 255, 0.03)" : "transparent" }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "rgba(244, 63, 94, 0.15)",
                      border: "1px solid rgba(244, 63, 94, 0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <Utensils size={20} className="text-rose-400" />
                    </div>
                    <div>
                      <h5 className="fw-bold text-white mb-0">Order #{order.OrderId}</h5>
                      <span className="text-muted small">{order.OrderedTime}</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-4">
                    <div className="text-end">
                      <span className={order.paid || order.Status === "Paid" ? "badge-green me-2" : "badge-amber me-2"}>
                        {order.Status}
                      </span>
                      <span className="fs-5 fw-extrabold text-white">₹{order.TotalPrice}</span>
                    </div>
                    {isExpanded ? <ChevronUp size={20} className="text-muted" /> : <ChevronDown size={20} className="text-muted" />}
                  </div>
                </div>

                {/* Expanded Details & Live Tracker Timeline */}
                {isExpanded && (
                  <div className="p-4 border-top border-secondary">
                    {/* Live Progress Bar Timeline */}
                    <div className="glass-card p-4 mb-4" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
                      <div className="d-flex align-items-center justify-content-between mb-4">
                        <span className="fw-bold text-white d-flex align-items-center gap-2">
                          <Clock size={16} className="text-rose-400" />
                          <span>Estimated Arrival: <strong className="text-gradient-coral">{order.ExpectedDelivery}</strong></span>
                        </span>
                        <span className="pulse-dot" title="Live System Tracking" />
                      </div>

                      {/* 4-Step Tracker Visual */}
                      <Row className="text-center position-relative g-2">
                        <Col xs={3}>
                          <div className={`mx-auto mb-2 rounded-circle d-flex align-items-center justify-content-center ${currentStep >= 1 ? "bg-rose-500 text-white" : "bg-secondary text-muted"}`} style={{ width: "36px", height: "36px" }}>
                            <CheckCircle2 size={18} />
                          </div>
                          <span className="text-white small fw-bold d-block">Order Confirmed</span>
                        </Col>

                        <Col xs={3}>
                          <div className={`mx-auto mb-2 rounded-circle d-flex align-items-center justify-content-center ${currentStep >= 2 ? "bg-rose-500 text-white" : "bg-secondary text-muted"}`} style={{ width: "36px", height: "36px" }}>
                            <Utensils size={18} />
                          </div>
                          <span className="text-white small fw-bold d-block">Cooking in Kitchen</span>
                        </Col>

                        <Col xs={3}>
                          <div className={`mx-auto mb-2 rounded-circle d-flex align-items-center justify-content-center ${currentStep >= 3 ? "bg-rose-500 text-white" : "bg-secondary text-muted"}`} style={{ width: "36px", height: "36px" }}>
                            <Bike size={18} />
                          </div>
                          <span className="text-white small fw-bold d-block">Out for Delivery</span>
                        </Col>

                        <Col xs={3}>
                          <div className={`mx-auto mb-2 rounded-circle d-flex align-items-center justify-content-center ${currentStep >= 4 ? "bg-emerald-500 text-white" : "bg-secondary text-muted"}`} style={{ width: "36px", height: "36px" }}>
                            <PackageCheck size={18} />
                          </div>
                          <span className="text-white small fw-bold d-block">Delivered</span>
                        </Col>
                      </Row>
                    </div>

                    {/* Ordered Dish Items List */}
                    <h6 className="fw-bold text-white mb-3">Ordered Items ({order.Items?.length || 0}):</h6>
                    <div className="d-flex flex-column gap-2 mb-3">
                      {(order.Items || []).map((item, idx) => (
                        <div key={idx} className="d-flex justify-content-between align-items-center p-2 rounded-3" style={{ background: "rgba(255, 255, 255, 0.03)" }}>
                          <span className="text-white small">
                            {item.DishName} {item.quantity > 1 && <span className="text-rose-400 font-bold">× {item.quantity}</span>}
                          </span>
                          <span className="fw-semibold text-muted small">₹{item.line_total || item.Price}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-top border-secondary d-flex justify-content-between align-items-center text-muted small">
                      <span>Payment Method: <strong>Stripe Encrypted</strong></span>
                      <span className="text-emerald-400">Paid: ₹{order.TotalPrice}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Container>
  );
}

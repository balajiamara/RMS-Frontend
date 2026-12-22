import React, { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { CreditCard, CheckCircle2, ShieldCheck, ArrowRight, PackageCheck, UtensilsCrossed } from "lucide-react";

const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") || "https://rms-i0wj.onrender.com";

function StripeForm({ orderId, onSuccess, markPaidLocally }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");

    if (!stripe || !elements) {
      setMsg("Payment gateway loading... please wait.");
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setMsg("Card details field missing.");
      return;
    }

    setProcessing(true);

    try {
      const resp = await fetch(`${API_BASE}/create-payment-intent/`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId }),
      });

      const text = await resp.text();
      let data;
      try { data = JSON.parse(text); } catch { data = { raw: text }; }

      if (!resp.ok) {
        if (resp.status === 401 || resp.status === 403) {
          setMsg("Session expired. Please log in again.");
        } else {
          setMsg(data.error || data.msg || `Payment setup failed (${resp.status})`);
        }
        setProcessing(false);
        return;
      }

      const clientSecret = data.clientSecret;
      const intentStatus = data.status;

      if (intentStatus === "succeeded") {
        setMsg("Payment already completed!");
        markPaidLocally();
        onSuccess && onSuccess(orderId);
        setProcessing(false);
        return;
      }

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card },
      });

      if (result.error) {
        setMsg(result.error.message || "Payment failed");
        setProcessing(false);
        return;
      }

      if (result.paymentIntent && result.paymentIntent.status === "succeeded") {
        setMsg("Payment Succeeded!");
        markPaidLocally();
        onSuccess && onSuccess(orderId);
      } else {
        setMsg("Payment processing. Check your orders shortly.");
      }
    } catch (err) {
      console.error("Stripe error:", err);
      setMsg(err.message || "Unexpected payment error");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="p-3 mb-4 rounded-3" style={{
        background: "rgba(15, 23, 42, 0.8)",
        border: "1px solid rgba(255, 255, 255, 0.15)"
      }}>
        <CardElement options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#ffffff',
              '::placeholder': { color: '#94a3b8' },
            },
            invalid: { color: '#f43f5e' },
          },
        }} />
      </div>

      <button disabled={processing} className="btn-coral w-100 py-3 fs-6 d-flex align-items-center justify-content-center gap-2">
        <CreditCard size={18} />
        <span>{processing ? "Confirming Payment..." : "Pay Now"}</span>
      </button>

      {msg && (
        <div className={`mt-3 p-3 rounded-3 small text-center ${msg.includes("Succeeded") || msg.includes("completed") ? "bg-emerald-950 text-emerald-300 border border-emerald-800" : "bg-rose-950 text-rose-300 border border-rose-800"}`}>
          {msg}
        </div>
      )}
    </form>
  );
}

export default function Checkout() {
  const location = useLocation();
  const nav = useNavigate();
  const state = location.state || {};

  const initialOrderId = state.order_id || null;
  const initialTotal = state.total_price || null;

  const [publishableKey, setPublishableKey] = useState(null);
  const [orderId, setOrderId] = useState(initialOrderId);
  const [total, setTotal] = useState(initialTotal);
  const [error, setError] = useState("");
  const [paymentDone, setPaymentDone] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/config/stripe-publishable-key/`, {
      credentials: "include",
    })
      .then((r) => r.json())
      .then((d) => setPublishableKey(d.publishableKey))
      .catch(() => setError("Failed to load payment gateway key"));
  }, []);

  const stripePromise = useMemo(() => {
    return publishableKey ? loadStripe(publishableKey) : null;
  }, [publishableKey]);

  async function placeOrder() {
    try {
      const resp = await fetch(`${API_BASE}/place_order/`, {
        method: "POST",
        credentials: "include",
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || data.msg || `Status ${resp.status}`);
      setOrderId(data.order_id);
      setTotal(data.total_price);
    } catch (e) {
      setError(e.message || "Failed to create order");
    }
  }

  function markPaidLocally() {
    setPaymentDone(true);
  }

  return (
    <Container className="py-5" style={{ maxWidth: "750px" }}>
      <div className="text-center mb-4">
        <div className="badge-glass badge-coral mb-2">
          <CreditCard size={14} className="text-rose-400" />
          <span>Secure Checkout</span>
        </div>
        <h2 className="display-6 fw-extrabold text-white">Complete Your <span className="text-gradient-coral">Order</span></h2>
      </div>

      {error && <div className="glass-card p-4 text-center text-danger mb-4">{error}</div>}

      {paymentDone ? (
        <div className="glass-card p-5 text-center">
          <div className="mx-auto mb-4" style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(16, 185, 129, 0.2)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <CheckCircle2 size={44} className="text-emerald-400" />
          </div>

          <h2 className="fw-extrabold text-white mb-2">Payment Successful! 🎉</h2>
          <p className="text-muted fs-6 mb-4">Your order has been received by the kitchen and is being prepared with care.</p>

          <div className="glass-card p-4 mb-4 text-start" style={{ background: "rgba(15, 23, 42, 0.7)" }}>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Order ID:</span>
              <strong className="text-white">{orderId}</strong>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Total Amount Paid:</span>
              <strong className="text-emerald-400">₹{Number(total).toFixed(2)}</strong>
            </div>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Status:</span>
              <span className="badge-green">Preparing in Kitchen</span>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <button onClick={() => nav("/orders")} className="btn-coral px-4 py-3 d-inline-flex align-items-center gap-2">
              <PackageCheck size={18} />
              <span>Track Live Order</span>
            </button>
            <button onClick={() => nav("/menu")} className="btn-glass px-4 py-3 d-inline-flex align-items-center gap-2">
              <UtensilsCrossed size={18} />
              <span>Back to Menu</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-card p-4 p-md-5">
          {!orderId ? (
            <div className="text-center py-4">
              <p className="text-muted mb-4">No active order session found.</p>
              <button onClick={placeOrder} className="btn-coral px-4 py-3">
                Generate Order & Pay
              </button>
            </div>
          ) : (
            <div>
              <div className="d-flex justify-content-between align-items-center pb-3 border-bottom border-secondary mb-4">
                <div>
                  <span className="text-muted small d-block">Order Reference</span>
                  <strong className="text-white fs-5">{orderId}</strong>
                </div>
                <div className="text-end">
                  <span className="text-muted small d-block">Total Payable</span>
                  <strong className="fs-4 text-gradient-coral">₹{total ?? "—"}</strong>
                </div>
              </div>

              <h5 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                <CreditCard size={20} className="text-rose-400" />
                <span>Credit / Debit Card Payment</span>
              </h5>

              {!stripePromise ? (
                <div className="text-center text-muted py-4">Loading Stripe Gateway...</div>
              ) : (
                <Elements stripe={stripePromise}>
                  <StripeForm orderId={orderId} onSuccess={() => setPaymentDone(true)} markPaidLocally={markPaidLocally} />
                </Elements>
              )}

              <div className="d-flex align-items-center justify-content-center gap-2 text-muted small mt-4 pt-3 border-top border-secondary">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span>Protected by 256-bit SSL Stripe Encryption</span>
              </div>
            </div>
          )}
        </div>
      )}
    </Container>
  );
}

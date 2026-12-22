import React, { useState } from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { CalendarCheck, Users, Clock, Sparkles, CheckCircle2, ArrowLeft, UtensilsCrossed } from "lucide-react";

export default function ReserveTable() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
    date: new Date().toISOString().split("T")[0],
    time: "19:30",
    seating: "Indoor Dining",
    notes: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const seatingOptions = [
    { id: "Indoor Dining", label: "Main Dining Room", desc: "Climate controlled with soft evening lighting" },
    { id: "Outdoor Terrace", label: "Garden Terrace", desc: "Open-air seating surrounded by greenery" },
    { id: "Rooftop Lounge", label: "Rooftop Lounge", desc: "Elevated city views and evening breeze" },
    { id: "VIP Booth", label: "Private Booth", desc: "Quiet curtained seating for intimate gatherings" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <Container className="py-4" style={{ maxWidth: "900px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="badge-glass badge-coral mb-2">
            <CalendarCheck size={14} className="text-warning" />
            <span>Instant Reservation Engine</span>
          </div>
          <h2 className="display-6 fw-extrabold text-white mb-0">Book Your <span className="text-gradient-coral">Table</span></h2>
        </div>

        <Link to="/menu" className="btn-glass text-decoration-none d-inline-flex align-items-center gap-2">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </div>

      {submitted ? (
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

          <h2 className="font-display mb-2" style={{ fontSize: "2.2rem" }}>Table Reserved</h2>
          <p className="text-muted mb-4">We look forward to hosting you at Thindaam Restaurant.</p>

          <div className="glass-card p-4 mb-4 text-start" style={{ background: "rgba(15, 23, 42, 0.7)" }}>
            <Row className="g-3">
              <Col xs={6}>
                <span className="text-muted small d-block">Reservation Name</span>
                <strong className="text-white">{formData.name || "Guest"}</strong>
              </Col>
              <Col xs={6}>
                <span className="text-muted small d-block">Guests</span>
                <strong className="text-emerald-400">{formData.guests} People</strong>
              </Col>
              <Col xs={6}>
                <span className="text-muted small d-block">Date & Time</span>
                <strong className="text-white">{formData.date} at {formData.time}</strong>
              </Col>
              <Col xs={6}>
                <span className="text-muted small d-block">Seating Area</span>
                <strong className="text-warning">{formData.seating}</strong>
              </Col>
            </Row>
          </div>

          <div className="d-flex gap-3 justify-content-center">
            <Link to="/menu" className="btn-coral px-4 py-3 text-decoration-none d-inline-flex align-items-center gap-2">
              <UtensilsCrossed size={18} />
              <span>Explore Pre-order Menu</span>
            </Link>
            <button onClick={() => setSubmitted(false)} className="btn-glass px-4 py-3">
              Book Another Table
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card p-4 p-md-5">
          <h4 className="fw-bold text-white mb-4 pb-2 border-bottom border-secondary">Table Details</h4>

          <Row className="g-4 mb-4">
            <Col md={6}>
              <label className="text-muted small mb-2 d-block">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="glass-input w-100"
              />
            </Col>

            <Col md={6}>
              <label className="text-muted small mb-2 d-block">Phone Number</label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="glass-input w-100"
              />
            </Col>

            <Col md={4}>
              <label className="text-muted small mb-2 d-block">Number of Guests</label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="glass-input w-100"
              >
                <option value="1">1 Person</option>
                <option value="2">2 Guests (Couple)</option>
                <option value="4">4 Guests (Family)</option>
                <option value="6">6 Guests (Party)</option>
                <option value="8">8+ Large Group</option>
              </select>
            </Col>

            <Col md={4}>
              <label className="text-muted small mb-2 d-block">Reservation Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="glass-input w-100"
              />
            </Col>

            <Col md={4}>
              <label className="text-muted small mb-2 d-block">Preferred Time Slot</label>
              <select
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="glass-input w-100"
              >
                <option value="12:30">12:30 PM (Lunch)</option>
                <option value="13:30">01:30 PM (Lunch)</option>
                <option value="19:00">07:00 PM (Dinner)</option>
                <option value="19:30">07:30 PM (Dinner)</option>
                <option value="20:30">08:30 PM (Late Dinner)</option>
                <option value="21:30">09:30 PM (Late Night)</option>
              </select>
            </Col>
          </Row>

          <h5 className="fw-bold text-white mb-3">Choose Seating Area Preference</h5>
          <Row className="g-3 mb-4">
            {seatingOptions.map((opt) => (
              <Col key={opt.id} xs={12} sm={6}>
                <div
                  onClick={() => setFormData({ ...formData, seating: opt.id })}
                  className={`p-3 rounded-3 cursor-pointer h-100 border transition-all ${formData.seating === opt.id ? "bg-rose-950 border-rose-500" : "glass-card border-secondary"}`}
                  style={{ transition: "all 0.2s ease" }}
                >
                  <h6 className="fw-bold text-white mb-1">{opt.label}</h6>
                  <span className="text-muted small">{opt.desc}</span>
                </div>
              </Col>
            ))}
          </Row>

          <div className="mb-4">
            <label className="text-muted small mb-2 d-block">Special Occasion / Dietary Notes (Optional)</label>
            <textarea
              rows={2}
              placeholder="e.g. Birthday celebration, candle night setup, high chair needed..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="glass-input w-100"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-coral w-100 py-3 fs-6 d-flex align-items-center justify-content-center gap-2">
            <Sparkles size={18} />
            <span>{loading ? "Confirming Table..." : "Confirm Table Reservation"}</span>
          </button>
        </form>
      )}
    </Container>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Sparkles, UtensilsCrossed, Clock, ShieldCheck, Star, Bot, CalendarCheck, TrendingUp } from "lucide-react";
import dine from "../assets/tab.jpg";

export default function LandingPage() {
  return (
    <div className="landing-page pb-5">
      {/* Hero Section */}
      <section className="position-relative py-5 overflow-hidden" style={{ minHeight: "85vh", display: "flex", alignItems: "center" }}>
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${dine})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.35)",
          zIndex: 1
        }} />
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 50% 50%, rgba(11, 15, 25, 0.4) 0%, rgba(11, 15, 25, 0.95) 100%)",
          zIndex: 2
        }} />

        <Container className="position-relative z-3 my-5">
          <Row className="align-items-center">
            <Col lg={7} className="text-center text-lg-start mb-5 mb-lg-0">
              <div className="badge-glass badge-coral mb-3 px-3 py-2 fs-6">
                <Sparkles size={16} className="text-rose-400" />
                <span>Next-Gen Dining Experience</span>
              </div>
              <h1 className="display-3 fw-extrabold text-white mb-4" style={{ lineHeight: 1.15 }}>
                Taste Perfection at <br />
                <span className="text-gradient-coral">Thindaam Restaurant</span>
              </h1>
              <p className="fs-5 text-muted mb-4 pe-lg-5" style={{ maxWidth: "600px", lineHeight: "1.7" }}>
                Indulge in artisanal culinary creations crafted by master chefs. Powered by AI mood pairing, instant table reservations, and real-time order tracking.
              </p>
              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                <Link to="/menu" className="btn-coral text-decoration-none d-inline-flex align-items-center gap-2 fs-6 px-4 py-3">
                  <UtensilsCrossed size={18} />
                  <span>Explore Menu</span>
                </Link>
                <Link to="/ask-ai" className="btn-glass text-decoration-none d-inline-flex align-items-center gap-2 fs-6 px-4 py-3">
                  <Bot size={18} className="text-purple-400" />
                  <span>Ask Chef AI</span>
                </Link>
              </div>
            </Col>

            {/* Right Card Feature Hero */}
            <Col lg={5}>
              <div className="glass-card p-4 p-md-5 position-relative">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "14px",
                    background: "rgba(244, 63, 94, 0.2)",
                    border: "1px solid rgba(244, 63, 94, 0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Star size={24} className="text-warning" fill="#f59e0b" />
                  </div>
                  <div>
                    <h5 className="fw-bold text-white mb-0">Chef's Bestseller</h5>
                    <span className="text-muted small">Handcrafted Fresh Daily</span>
                  </div>
                </div>

                <div className="rounded-4 overflow-hidden mb-4 position-relative" style={{ height: "200px" }}>
                  <img
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                    alt="Signature Steak"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "12px",
                    background: "rgba(15, 23, 42, 0.85)",
                    backdropFilter: "blur(10px)",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    color: "#f43f5e"
                  }}>
                    ₹699
                  </div>
                </div>

                <h4 className="fw-bold text-white mb-2">Smoked Truffle Butter Ribeye</h4>
                <p className="text-muted small mb-4">
                  Prime aged beef ribeye seared to perfection, infused with wild mushroom gravy and truffle butter.
                </p>

                <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary">
                  <span className="badge-green">🌿 Chef Recommended</span>
                  <Link to="/menu" className="text-rose-400 text-decoration-none fw-semibold small">
                    Order Now &rarr;
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats Counter Bar */}
      <section className="py-4 position-relative z-3">
        <Container>
          <div className="glass-card p-4">
            <Row className="text-center g-4">
              <Col xs={6} md={3}>
                <h2 className="fw-extrabold text-gradient-coral mb-1">50+</h2>
                <span className="text-muted small">Gourmet Dishes</span>
              </Col>
              <Col xs={6} md={3}>
                <h2 className="fw-extrabold text-warning mb-1">4.9 ★</h2>
                <span className="text-muted small">User Ratings</span>
              </Col>
              <Col xs={6} md={3}>
                <h2 className="fw-extrabold text-emerald-400 mb-1">&lt; 30 Mins</h2>
                <span className="text-muted small">Average Express Delivery</span>
              </Col>
              <Col xs={6} md={3}>
                <h2 className="fw-extrabold text-indigo-400 mb-1">12,000+</h2>
                <span className="text-muted small">Happy Customers</span>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* Why Choose Us Features */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold text-white display-5">Why Foodies Love <span className="text-gradient-coral">Thindaam</span></h2>
            <p className="text-muted fs-6">Experience intelligent hospitality and unforgettable flavors</p>
          </div>

          <Row className="g-4">
            <Col md={6} lg={3}>
              <div className="glass-card glass-card-hover p-4 h-100 text-center">
                <div className="mx-auto mb-3" style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  background: "rgba(168, 85, 247, 0.15)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <Bot size={28} className="text-purple-400" />
                </div>
                <h4 className="fw-bold text-white mb-2">AI Culinary Assistant</h4>
                <p className="text-muted small">
                  Tell our Chef AI your mood, diet, or budget and get personalized meal pairing suggestions instantly.
                </p>
              </div>
            </Col>

            <Col md={6} lg={3}>
              <div className="glass-card glass-card-hover p-4 h-100 text-center">
                <div className="mx-auto mb-3" style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  background: "rgba(16, 185, 129, 0.15)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <Clock size={28} className="text-emerald-400" />
                </div>
                <h4 className="fw-bold text-white mb-2">Live Order Tracker</h4>
                <p className="text-muted small">
                  Watch your meal move from the kitchen stove to your doorstep with live ETA tracking and status alerts.
                </p>
              </div>
            </Col>

            <Col md={6} lg={3}>
              <div className="glass-card glass-card-hover p-4 h-100 text-center">
                <div className="mx-auto mb-3" style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  background: "rgba(245, 158, 11, 0.15)",
                  border: "1px solid rgba(245, 158, 11, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <CalendarCheck size={28} className="text-warning" />
                </div>
                <h4 className="fw-bold text-white mb-2">Table Booking</h4>
                <p className="text-muted small">
                  Reserve your favorite indoor, outdoor, or rooftop table seamlessly with zero waiting time.
                </p>
              </div>
            </Col>

            <Col md={6} lg={3}>
              <div className="glass-card glass-card-hover p-4 h-100 text-center">
                <div className="mx-auto mb-3" style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  background: "rgba(99, 102, 241, 0.15)",
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <ShieldCheck size={28} className="text-indigo-400" />
                </div>
                <h4 className="fw-bold text-white mb-2">Stripe Encrypted</h4>
                <p className="text-muted small">
                  Pay securely using major credit cards, UPI, or digital wallets via Stripe's encrypted payment pipeline.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-5">
        <Container>
          <div className="glass-card p-5 text-center position-relative overflow-hidden" style={{
            background: "linear-gradient(135deg, rgba(244, 63, 94, 0.15) 0%, rgba(99, 102, 241, 0.15) 100%)"
          }}>
            <h2 className="fw-extrabold text-white display-5 mb-3">Ready to Taste the Extraordinary?</h2>
            <p className="text-muted fs-6 mb-4 max-w-xl mx-auto" style={{ maxWidth: "600px" }}>
              Join thousands of food lovers enjoying gourmet meals delivered fast or served hot at our restaurant.
            </p>
            <Link to="/menu" className="btn-coral text-decoration-none fs-6 px-5 py-3 d-inline-flex align-items-center gap-2">
              <UtensilsCrossed size={20} />
              <span>Order Food Now</span>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}

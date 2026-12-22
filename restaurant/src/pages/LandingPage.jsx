import React from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { ArrowRight } from "lucide-react";
import dine from "../assets/tab.jpg";

export default function LandingPage() {
  return (
    <div style={{ backgroundColor: "#141210" }}>
      {/* Editorial Hero Section */}
      <section
        className="position-relative d-flex align-items-center"
        style={{ minHeight: "82vh", padding: "80px 0" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${dine})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.32) saturate(0.85)",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(20,18,16,0.92) 0%, rgba(20,18,16,0.68) 52%, rgba(20,18,16,0.45) 100%)",
            zIndex: 1,
          }}
        />

        <Container className="position-relative" style={{ zIndex: 2 }}>
          <Row className="align-items-center g-5">
            <Col lg={7}>
              <span className="eyebrow mb-4">Thindaam Restaurant</span>
              <h1
                className="font-display mb-4"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.25rem)",
                  lineHeight: 1.08,
                  color: "#f5f0e8",
                  fontWeight: 500,
                }}
              >
                Thoughtful cooking,
                <br />
                served with quiet care.
              </h1>
              <p
                className="mb-5"
                style={{
                  color: "#c4bbb0",
                  fontSize: "1.05rem",
                  maxWidth: "520px",
                  lineHeight: 1.75,
                }}
              >
                Seasonal dishes prepared fresh from our kitchen, paired with
                seamless table reservations, live order tracking, and tailored
                recommendations from Chef&apos;s Picks.
              </p>

              <div className="d-flex flex-wrap gap-3 align-items-center">
                <Link
                  to="/menu"
                  className="btn-coral text-decoration-none d-inline-flex align-items-center gap-2"
                >
                  <span>View the Menu</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/reserve-table"
                  className="btn-glass text-decoration-none"
                >
                  Reserve a Table
                </Link>
              </div>
            </Col>

            {/* Asymmetrical Editorial Feature Frame */}
            <Col lg={5} className="d-none d-lg-block">
              <div
                className="p-3"
                style={{
                  border: "1px solid rgba(235, 226, 211, 0.2)",
                  backgroundColor: "rgba(20, 18, 16, 0.65)",
                }}
              >
                <div className="overflow-hidden mb-3" style={{ height: "280px" }}>
                  <img
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
                    alt="Smoked Truffle Butter Ribeye"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="d-flex justify-content-between align-items-baseline mb-1 px-1">
                  <span className="eyebrow" style={{ fontSize: "0.64rem" }}>
                    From the Grill
                  </span>
                  <span className="tabular-nums" style={{ color: "#f5f0e8", fontWeight: 500 }}>
                    ₹699
                  </span>
                </div>
                <h3
                  className="font-display px-1 mb-2"
                  style={{ fontSize: "1.6rem", color: "#f5f0e8" }}
                >
                  Smoked Truffle Butter Ribeye
                </h3>
                <p className="px-1 mb-3 small" style={{ color: "#b8afa2", lineHeight: 1.65 }}>
                  Aged ribeye seared over open flame, finished with wild
                  mushroom jus and black truffle butter.
                </p>
                <div className="px-1 pt-2 border-top border-secondary">
                  <Link
                    to="/menu"
                    className="text-decoration-none d-inline-flex align-items-center gap-2"
                    style={{
                      color: "#c9a25e",
                      fontSize: "0.75rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    <span>Explore Full Menu</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Hairline Figures Strip */}
      <section
        style={{
          borderTop: "1px solid rgba(235, 226, 211, 0.14)",
          borderBottom: "1px solid rgba(235, 226, 211, 0.14)",
          backgroundColor: "#181512",
        }}
      >
        <Container>
          <Row className="text-center g-0">
            {[
              { value: "50+", label: "Menu Selections" },
              { value: "4.9", label: "Guest Rating" },
              { value: "30 min", label: "Average Delivery" },
              { value: "12,000+", label: "Guests Served" },
            ].map((stat, idx) => (
              <Col
                key={stat.label}
                xs={6}
                md={3}
                className="py-4"
                style={{
                  borderRight:
                    idx < 3 ? "1px solid rgba(235, 226, 211, 0.1)" : "none",
                }}
              >
                <div
                  className="font-display tabular-nums"
                  style={{ fontSize: "2.1rem", color: "#f5f0e8", lineHeight: 1.1 }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1 text-uppercase"
                  style={{
                    fontSize: "0.68rem",
                    letterSpacing: "0.14em",
                    color: "#9a9186",
                  }}
                >
                  {stat.label}
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Asymmetrical Editorial Section — The Experience */}
      <section className="py-5 my-4">
        <Container>
          <Row className="g-5">
            <Col lg={4}>
              <span className="eyebrow mb-3">The Experience</span>
              <h2
                className="font-display mb-3"
                style={{ fontSize: "2.4rem", lineHeight: 1.15 }}
              >
                Designed around the pace of a good meal.
              </h2>
              <p style={{ color: "#b8afa2", lineHeight: 1.75 }}>
                Whether you are dining in the main room, reserving a terrace
                table for the evening, or ordering home, every detail stays
                simple and attentive.
              </p>
            </Col>

            <Col lg={8}>
              <div style={{ borderTop: "1px solid rgba(235, 226, 211, 0.14)" }}>
                {[
                  {
                    num: "01",
                    title: "Guided Menu Pairing",
                    desc: "Describe your mood, preferred spice, or budget and receive tailored suggestions drawn directly from our kitchen menu.",
                    link: "/ask-ai",
                    cta: "Open Chef's Picks",
                  },
                  {
                    num: "02",
                    title: "Live Kitchen Tracking",
                    desc: "Follow each stage of your order from confirmation and preparation through dispatch and doorstep arrival.",
                    link: "/orders",
                    cta: "Track an Order",
                  },
                  {
                    num: "03",
                    title: "Table Reservations",
                    desc: "Choose indoor dining, the garden terrace, rooftop lounge, or a private booth at a time that suits your evening.",
                    link: "/reserve-table",
                    cta: "Reserve a Table",
                  },
                  {
                    num: "04",
                    title: "Protected Checkout",
                    desc: "Complete orders swiftly through Stripe-encrypted card payments with instant order confirmation.",
                    link: "/menu",
                    cta: "Order Now",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="py-4 d-flex flex-column flex-md-row gap-3 justify-content-between align-items-md-baseline"
                    style={{
                      borderBottom: "1px solid rgba(235, 226, 211, 0.14)",
                    }}
                  >
                    <div className="d-flex gap-4 align-items-baseline" style={{ maxWidth: "520px" }}>
                      <span
                        className="tabular-nums"
                        style={{
                          fontSize: "0.78rem",
                          color: "#c9a25e",
                          letterSpacing: "0.1em",
                        }}
                      >
                        {item.num}
                      </span>
                      <div>
                        <h3
                          className="font-display mb-1"
                          style={{ fontSize: "1.55rem", color: "#f5f0e8" }}
                        >
                          {item.title}
                        </h3>
                        <p className="mb-0 small" style={{ color: "#b8afa2", lineHeight: 1.7 }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <Link
                      to={item.link}
                      className="text-decoration-none text-nowrap"
                      style={{
                        color: "#c9a25e",
                        fontSize: "0.72rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.cta} &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Quiet Editorial Closing Band */}
      <section
        className="py-5"
        style={{
          borderTop: "1px solid rgba(235, 226, 211, 0.14)",
          backgroundColor: "#181512",
        }}
      >
        <Container className="py-4 text-center" style={{ maxWidth: "640px" }}>
          <span className="eyebrow mb-3">Open Daily</span>
          <h2
            className="font-display mb-3"
            style={{ fontSize: "2.5rem", lineHeight: 1.15 }}
          >
            Join us for lunch or dinner.
          </h2>
          <p className="mb-4" style={{ color: "#b8afa2", lineHeight: 1.75 }}>
            Browse today&apos;s menu or hold a table ahead of your visit.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <Link to="/menu" className="btn-coral text-decoration-none">
              Browse Menu
            </Link>
            <Link to="/register" className="btn-glass text-decoration-none">
              Create Account
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}

import React from "react";
import { Link, NavLink } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../assets/defaultt.png";

export default function NavbarPublic() {
  return (
    <Navbar expand="lg" className="py-3 sticky-top" style={{
      background: "rgba(11, 15, 25, 0.85)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      zIndex: 1000
    }}>
      <Container>
        {/* Left Brand */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-3">
          <div style={{
            background: "linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)",
            padding: "2px",
            borderRadius: "14px",
            boxShadow: "0 0 20px rgba(244, 63, 94, 0.4)"
          }}>
            <img
              src={logo}
              alt="Thindaam Logo"
              width="42"
              height="36"
              style={{ borderRadius: "12px", objectFit: "cover" }}
            />
          </div>
          <div className="d-flex flex-column">
            <span className="fw-extrabold fs-4 text-gradient-coral" style={{ letterSpacing: "-0.5px" }}>
              Thindaam
            </span>
            <span style={{ fontSize: "0.7rem", color: "#94a3b8", letterSpacing: "1px" }} className="text-uppercase fw-semibold">
              Gourmet Dining
            </span>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="public-navbar-nav" className="border-0 text-white" style={{ background: "rgba(255, 255, 255, 0.1)" }} />

        <Navbar.Collapse id="public-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-3 mt-3 mt-lg-0">
            <Nav.Link as={NavLink} to="/" className="text-white-50 px-3 fw-medium" activeClassName="text-white fw-bold">
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/login" className="text-white-50 px-3 fw-medium">
              Sign In
            </Nav.Link>

            <Link to="/register" className="btn-coral text-decoration-none text-center">
              Get Started
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

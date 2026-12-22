import React from "react";
import { Link, NavLink } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../assets/defaultt.png";
import cartoonFoodBg from "../assets/cartoon-food.avif";
import "../styles/NavbarPublic.css";

export default function NavbarPublic() {
  return (
    <Navbar
      expand="lg"
      className="py-3 sticky-top navbar-public"
      style={{ backgroundImage: `url(${cartoonFoodBg})` }}
    >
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
            <span className="text-uppercase fw-semibold navbar-brand-sub">
              Gourmet Dining
            </span>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="public-navbar-nav" className="navbar-public-toggler" />

        <Navbar.Collapse id="public-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-3 mt-3 mt-lg-0">
            <Nav.Link as={NavLink} to="/" className="px-3 fw-medium navbar-public-link" activeClassName="text-white fw-bold">
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/login" className="fw-medium navbar-public-btn-login">
              Sign In
            </Nav.Link>

            <Link to="/register" className="text-decoration-none navbar-public-btn-signup">
              Get Started
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

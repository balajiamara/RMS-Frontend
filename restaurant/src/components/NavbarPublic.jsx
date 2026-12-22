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
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-3 navbar-brand-plate">
          <div className="navbar-logo-frame">
            <img
              src={logo}
              alt="Thindaam Logo"
              width="64"
              height="44"
              className="navbar-logo-img"
            />
          </div>
          <div className="d-flex flex-column" style={{ lineHeight: 1.05 }}>
            <span className="font-display navbar-brand-title">
              Thindaam
            </span>
            <span className="text-uppercase fw-medium navbar-brand-sub">
              Fine Dining
            </span>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="public-navbar-nav" className="navbar-public-toggler" />

        <Navbar.Collapse id="public-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-2 gap-lg-3 mt-3 mt-lg-0 navbar-items-plate">
            <Nav.Link as={NavLink} to="/" end className="fw-medium navbar-public-link">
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

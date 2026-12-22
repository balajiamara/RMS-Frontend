import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import logo from "../assets/defaultt.png";
import { AuthContext } from "../context/AuthContext";

export default function NavbarPrivate() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("auth_user");
    setUser(null);
    navigate("/");
  };

  const isAdmin = user?.role?.toLowerCase() === "admin";

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#c9a25e" : "#c4bbb0",
  });

  return (
    <Navbar
      expand="lg"
      className="py-3 sticky-top"
      style={{
        backgroundColor: "#141210",
        borderBottom: "1px solid rgba(235, 226, 211, 0.14)",
        zIndex: 1000,
      }}
    >
      <Container>
        {/* Left Brand */}
        <Navbar.Brand as={Link} to="/home" className="d-flex align-items-center gap-3">
          <div
            style={{
              border: "1px solid rgba(201, 162, 94, 0.45)",
              padding: "2px",
              borderRadius: "3px",
            }}
          >
            <img
              src={logo}
              alt="Thindaam Logo"
              width="38"
              height="34"
              style={{ borderRadius: "2px", objectFit: "cover", display: "block" }}
            />
          </div>
          <div className="d-flex flex-column" style={{ lineHeight: 1.05 }}>
            <span
              className="font-display"
              style={{ fontSize: "1.6rem", fontWeight: 600, color: "#f5f0e8", letterSpacing: "0.02em" }}
            >
              Thindaam
            </span>
            <span
              className="text-uppercase"
              style={{ fontSize: "0.6rem", color: "#9a9186", letterSpacing: "0.2em" }}
            >
              {isAdmin ? "Management" : "Fine Dining"}
            </span>
          </div>
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle
          aria-controls="private-navbar-nav"
          className="border-0 navbar-toggler-dark"
          style={{ background: "rgba(245, 240, 232, 0.08)", borderRadius: "2px" }}
        />

        <Navbar.Collapse id="private-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-1 mt-3 mt-lg-0">
            <Nav.Link as={NavLink} to="/menu" className="nav-link-editorial" style={linkStyle}>
              Menu
            </Nav.Link>

            <Nav.Link as={NavLink} to="/ask-ai" className="nav-link-editorial" style={linkStyle}>
              Chef&apos;s Picks
            </Nav.Link>

            <Nav.Link as={NavLink} to="/reserve-table" className="nav-link-editorial" style={linkStyle}>
              Reservations
            </Nav.Link>

            <Nav.Link as={NavLink} to="/orders" className="nav-link-editorial" style={linkStyle}>
              Orders
            </Nav.Link>

            {isAdmin && (
              <>
                <Nav.Link as={NavLink} to="/admin-analytics" className="nav-link-editorial" style={linkStyle}>
                  Analytics
                </Nav.Link>
                <Nav.Link as={NavLink} to="/manage_users" className="nav-link-editorial" style={linkStyle}>
                  Users
                </Nav.Link>
              </>
            )}

            <Nav.Link as={NavLink} to="/cart" className="ms-lg-2 px-0 px-lg-2">
              <span
                className="btn-glass py-2 px-3 d-inline-block"
                style={{ fontSize: "0.72rem", letterSpacing: "0.12em" }}
              >
                Cart
              </span>
            </Nav.Link>

            {/* Account Dropdown */}
            <NavDropdown
              title={
                <span className="d-inline-flex align-items-center gap-2" style={{ color: "#f5f0e8", fontSize: "0.82rem", fontWeight: 500 }}>
                  <span
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "2px",
                      border: "1px solid rgba(201, 162, 94, 0.5)",
                      backgroundColor: "rgba(201, 162, 94, 0.12)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.8rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      color: "#c9a25e",
                    }}
                  >
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                  </span>
                  <span>{user?.username || "Account"}</span>
                </span>
              }
              id="user-nav-dropdown"
              align="end"
              className="ms-lg-2 nav-dropdown-dark"
            >
              <div
                style={{
                  backgroundColor: "#1b1815",
                  border: "1px solid rgba(235, 226, 211, 0.2)",
                  borderRadius: "2px",
                  padding: "8px",
                  minWidth: "200px",
                  boxShadow: "0 16px 36px rgba(0, 0, 0, 0.5)",
                }}
              >
                <div className="px-3 py-2 border-bottom border-secondary mb-2">
                  <div className="fw-semibold" style={{ color: "#f5f0e8", fontSize: "0.9rem" }}>{user?.username}</div>
                  {user?.email && (
                    <div className="small" style={{ color: "#9a9186", fontSize: "0.75rem" }}>{user.email}</div>
                  )}
                  <span className="eyebrow mt-1" style={{ fontSize: "0.62rem" }}>{user?.role || "Guest"}</span>
                </div>

                {isAdmin && (
                  <NavDropdown.Item as={Link} to="/add_item" className="py-2 px-3">
                    Add New Dish
                  </NavDropdown.Item>
                )}

                <NavDropdown.Item onClick={handleLogout} className="py-2 px-3" style={{ color: "#d87a62" }}>
                  Sign Out
                </NavDropdown.Item>
              </div>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

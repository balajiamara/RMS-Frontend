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

  return (
    <Navbar expand="lg" className="py-3 sticky-top" style={{
      background: "rgba(11, 15, 25, 0.88)",
      backdropFilter: "blur(18px)",
      WebkitBackdropFilter: "blur(18px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      zIndex: 1000
    }}>
      <Container>
        {/* Left Brand */}
        <Navbar.Brand as={Link} to="/home" className="d-flex align-items-center gap-3">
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
            <span style={{ fontSize: "0.68rem", color: "#94a3b8", letterSpacing: "1px" }} className="text-uppercase fw-semibold">
              {isAdmin ? "Admin Portal" : "Gourmet Dining"}
            </span>
          </div>
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle aria-controls="private-navbar-nav" className="border-0 navbar-toggler-dark" style={{ background: "rgba(255, 255, 255, 0.12)" }} />

        <Navbar.Collapse id="private-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-2 mt-3 mt-lg-0">
            
            <Nav.Link as={NavLink} to="/menu" className="px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#fb7185" : "#e2e8f0" })}>
              🍕 Menu
            </Nav.Link>

            <Nav.Link as={NavLink} to="/ask-ai" className="px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#c084fc" : "#e2e8f0" })}>
              ✨ Chef AI
            </Nav.Link>

            <Nav.Link as={NavLink} to="/reserve-table" className="px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#fbbf24" : "#e2e8f0" })}>
              🪑 Reserve Table
            </Nav.Link>

            <Nav.Link as={NavLink} to="/orders" className="px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#34d399" : "#e2e8f0" })}>
              📦 Track Orders
            </Nav.Link>

            {isAdmin && (
              <>
                <Nav.Link as={NavLink} to="/admin-analytics" className="px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#818cf8" : "#e2e8f0" })}>
                  📊 Analytics
                </Nav.Link>
                <Nav.Link as={NavLink} to="/manage_users" className="px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "#e2e8f0" })}>
                  👥 Users
                </Nav.Link>
              </>
            )}

            <Nav.Link as={NavLink} to="/cart" className="px-3">
              <span className="btn-glass py-2 px-3 d-inline-flex align-items-center gap-2" style={{ borderRadius: "20px" }}>
                🛒 Cart
              </span>
            </Nav.Link>

            {/* Profile Dropdown */}
            <NavDropdown
              title={
                <span className="d-inline-flex align-items-center gap-2 text-white fw-semibold">
                  <div style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                    color: "#fff",
                    boxShadow: "0 0 10px rgba(99, 102, 241, 0.4)"
                  }}>
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span>{user?.username || "Account"}</span>
                </span>
              }
              id="user-nav-dropdown"
              align="end"
              className="ms-lg-2 nav-dropdown-dark"
            >
              <div style={{
                background: "rgba(15, 23, 42, 0.96)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: "16px",
                padding: "8px",
                minWidth: "210px",
                boxShadow: "0 16px 36px rgba(0, 0, 0, 0.55)"
              }}>
                <div className="px-3 py-2 border-bottom border-secondary mb-2">
                  <div className="fw-bold text-white fs-6">{user?.username}</div>
                  {user?.email && (
                    <div className="text-muted small" style={{ fontSize: "0.75rem" }}>{user.email}</div>
                  )}
                  <span className="badge-coral mt-1 d-inline-block rounded-pill px-2 py-1" style={{ fontSize: "0.65rem" }}>{user?.role || "User"}</span>
                </div>

                {isAdmin && (
                  <NavDropdown.Item as={Link} to="/add_item" className="hover-white py-2 px-3 rounded">
                    ➕ Add Dish
                  </NavDropdown.Item>
                )}

                <NavDropdown.Item onClick={handleLogout} className="text-rose-400 py-2 px-3 rounded fw-medium">
                  🚪 Logout
                </NavDropdown.Item>
              </div>
            </NavDropdown>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

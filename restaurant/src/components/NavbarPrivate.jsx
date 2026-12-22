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
        <Navbar.Toggle aria-controls="private-navbar-nav" className="border-0 text-white" style={{ background: "rgba(255, 255, 255, 0.1)" }} />

        <Navbar.Collapse id="private-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-2 mt-3 mt-lg-0">
            
            <Nav.Link as={NavLink} to="/menu" className="text-white-50 px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#f43f5e" : "#94a3b8" })}>
              🍕 Menu
            </Nav.Link>

            <Nav.Link as={NavLink} to="/ask-ai" className="text-white-50 px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#a855f7" : "#94a3b8" })}>
              ✨ Chef AI
            </Nav.Link>

            <Nav.Link as={NavLink} to="/reserve-table" className="text-white-50 px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#f59e0b" : "#94a3b8" })}>
              🪑 Reserve Table
            </Nav.Link>

            <Nav.Link as={NavLink} to="/orders" className="text-white-50 px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#10b981" : "#94a3b8" })}>
              📦 Track Orders
            </Nav.Link>

            {isAdmin && (
              <>
                <Nav.Link as={NavLink} to="/admin-analytics" className="text-white-50 px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#6366f1" : "#94a3b8" })}>
                  📊 Analytics
                </Nav.Link>
                <Nav.Link as={NavLink} to="/manage_users" className="text-white-50 px-3 fw-medium" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "#94a3b8" })}>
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
                    justifyContent: "content",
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
              className="ms-lg-2"
            >
              <div style={{
                background: "rgba(15, 23, 42, 0.95)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "16px",
                padding: "8px",
                minWidth: "200px"
              }}>
                <div className="px-3 py-2 border-bottom border-secondary mb-2">
                  <div className="fw-bold text-white fs-6">{user?.username}</div>
                  <div className="text-muted small" style={{ fontSize: "0.75rem" }}>{user?.email}</div>
                  <span className="badge-coral mt-1" style={{ fontSize: "0.65rem" }}>{user?.role || "User"}</span>
                </div>

                {isAdmin && (
                  <NavDropdown.Item as={Link} to="/add_item" className="text-white-50 hover-white py-2 px-3 rounded">
                    ➕ Add Dish
                  </NavDropdown.Item>
                )}

                <NavDropdown.Item onClick={handleLogout} className="text-danger py-2 px-3 rounded fw-medium">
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

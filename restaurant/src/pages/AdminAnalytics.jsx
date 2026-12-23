import React, { useState } from "react";
import { Link } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { ArrowLeft, Plus } from "lucide-react";
import "../styles/Admin.css";

export default function AdminAnalytics() {
  const revenueData = [
    { day: "Mon", revenue: 14500, orders: 42 },
    { day: "Tue", revenue: 18200, orders: 58 },
    { day: "Wed", revenue: 16900, orders: 51 },
    { day: "Thu", revenue: 22400, orders: 69 },
    { day: "Fri", revenue: 31000, orders: 94 },
    { day: "Sat", revenue: 38500, orders: 118 },
    { day: "Sun", revenue: 34200, orders: 102 },
  ];

  const topDishesData = [
    { name: "Smoked Ribeye Steak", sales: 142, revenue: 99258 },
    { name: "Truffle Pasta", sales: 118, revenue: 58882 },
    { name: "Paneer Butter Masala", sales: 96, revenue: 33600 },
    { name: "Dragon Chicken", sales: 84, revenue: 27720 },
    { name: "Sizzling Brownie", sales: 76, revenue: 18920 },
  ];

  const categoryShareData = [
    { name: "Main Course", value: 45, color: "#9e7a39" },
    { name: "Starters", value: 25, color: "#a64b33" },
    { name: "Desserts", value: 18, color: "#4f7d58" },
    { name: "Beverages", value: 12, color: "#7d7366" },
  ];

  const [activeOrders, setActiveOrders] = useState([
    { id: "ORD-9821", customer: "Rahul Sharma", items: "Smoked Ribeye x2, Truffle Pasta", total: 1898, status: "Preparing" },
    { id: "ORD-9822", customer: "Priya Patel", items: "Paneer Butter Masala x1, Naan x4", total: 680, status: "Confirmed" },
    { id: "ORD-9823", customer: "Anand Kumar", items: "Dragon Chicken x2, Cold Coffee x2", total: 840, status: "Out for Delivery" },
  ]);

  const updateOrderStatus = (id, newStatus) => {
    setActiveOrders(activeOrders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const tooltipStyle = {
    background: "#fcfaf6",
    borderColor: "#d8cebe",
    borderRadius: "3px",
    color: "#1f1b17",
    boxShadow: "0 8px 20px rgba(35,31,27,0.08)",
  };

  return (
    <div className="admin-shell">
      <div className="admin-container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <span className="admin-eyebrow">Management Overview</span>
            <h1 className="admin-title">Analytics</h1>
            <p className="admin-subtitle">
              Weekly sales performance, bestselling dishes, and active kitchen orders.
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <Link to="/add_item" className="admin-btn-primary">
              <Plus size={15} />
              <span>Add Dish</span>
            </Link>
            <Link to="/menu" className="admin-btn-secondary">
              <ArrowLeft size={15} />
              <span>Menu</span>
            </Link>
          </div>
        </div>

        {/* KPI Strip */}
        <Row className="g-3 mb-4">
          <Col xs={6} md={3}>
            <div className="admin-kpi-card">
              <div className="admin-kpi-label mb-2">Weekly Revenue</div>
              <div className="admin-kpi-value mb-1">₹1,75,700</div>
              <span className="small" style={{ color: "#3d6b47", fontWeight: 500 }}>+18.4% vs last week</span>
            </div>
          </Col>

          <Col xs={6} md={3}>
            <div className="admin-kpi-card">
              <div className="admin-kpi-label mb-2">Orders Fulfilled</div>
              <div className="admin-kpi-value mb-1">535</div>
              <span className="small" style={{ color: "#3d6b47", fontWeight: 500 }}>+12.1% growth</span>
            </div>
          </Col>

          <Col xs={6} md={3}>
            <div className="admin-kpi-card">
              <div className="admin-kpi-label mb-2">Avg Order Value</div>
              <div className="admin-kpi-value mb-1">₹328.40</div>
              <span className="small" style={{ color: "#6e665c" }}>Per ticket</span>
            </div>
          </Col>

          <Col xs={6} md={3}>
            <div className="admin-kpi-card">
              <div className="admin-kpi-label mb-2">Guest Rating</div>
              <div className="admin-kpi-value mb-1">4.92</div>
              <span className="small" style={{ color: "#3d6b47", fontWeight: 500 }}>98.6% positive</span>
            </div>
          </Col>
        </Row>

        {/* Charts */}
        <Row className="g-4 mb-4">
          <Col lg={8}>
            <div className="admin-card h-100">
              <div className="admin-card-header">
                <h2 className="m-0" style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", fontWeight: 600, color: "#1f1b17" }}>
                  Revenue Trend
                </h2>
                <span className="admin-badge admin-badge-gold">Last 7 Days</span>
              </div>
              <div className="admin-card-body">
                <div style={{ width: "100%", height: "270px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevWarm" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#9e7a39" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#9e7a39" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e6ddd0" />
                      <XAxis dataKey="day" stroke="#6e665c" fontSize={12} />
                      <YAxis stroke="#6e665c" fontSize={12} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Area type="monotone" dataKey="revenue" stroke="#9e7a39" strokeWidth={2} fillOpacity={1} fill="url(#colorRevWarm)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={4}>
            <div className="admin-card h-100 d-flex flex-column">
              <div className="admin-card-header">
                <h2 className="m-0" style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", fontWeight: 600, color: "#1f1b17" }}>
                  Sales by Category
                </h2>
              </div>
              <div className="admin-card-body d-flex flex-column flex-grow-1">
                <div className="flex-grow-1 d-flex align-items-center justify-content-center" style={{ minHeight: "190px" }}>
                  <ResponsiveContainer width="100%" height={190}>
                    <PieChart>
                      <Pie data={categoryShareData} cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={4} dataKey="value">
                        {categoryShareData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="d-flex flex-wrap gap-2 justify-content-center pt-3" style={{ borderTop: "1px solid #e6ddd0" }}>
                  {categoryShareData.map((cat) => (
                    <span key={cat.name} className="admin-badge admin-badge-neutral" style={{ fontSize: "0.68rem" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: cat.color, display: "inline-block", marginRight: "6px" }} />
                      {cat.name} ({cat.value}%)
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Top Dishes & Kitchen Order Control */}
        <Row className="g-4">
          <Col lg={6}>
            <div className="admin-card h-100">
              <div className="admin-card-header">
                <h2 className="m-0" style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", fontWeight: 600, color: "#1f1b17" }}>
                  Top 5 Dishes
                </h2>
              </div>
              <div className="admin-card-body">
                <div style={{ width: "100%", height: "240px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topDishesData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e6ddd0" />
                      <XAxis type="number" stroke="#6e665c" fontSize={12} />
                      <YAxis type="category" dataKey="name" stroke="#3d362e" width={135} fontSize={12} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar dataKey="sales" fill="#231f1b" radius={[0, 3, 3, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={6}>
            <div className="admin-card h-100">
              <div className="admin-card-header">
                <h2 className="m-0" style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", fontWeight: 600, color: "#1f1b17" }}>
                  Kitchen Orders
                </h2>
                <span className="admin-badge admin-badge-sage">Active</span>
              </div>
              <div className="admin-card-body d-flex flex-column gap-3">
                {activeOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3"
                    style={{
                      backgroundColor: "#f8f4ec",
                      border: "1px solid #e0d6c6",
                      borderRadius: "3px",
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span style={{ fontWeight: 600, color: "#1f1b17", fontSize: "0.92rem" }}>
                        {ord.id} — {ord.customer}
                      </span>
                      <span className="admin-badge admin-badge-gold">{ord.status}</span>
                    </div>
                    <div className="small mb-3" style={{ color: "#5f584f" }}>
                      {ord.items} · <strong style={{ color: "#1f1b17" }}>₹{ord.total}</strong>
                    </div>

                    <div className="d-flex flex-wrap gap-2">
                      <button onClick={() => updateOrderStatus(ord.id, "Preparing")} className="admin-btn-sm">
                        Preparing
                      </button>
                      <button onClick={() => updateOrderStatus(ord.id, "Out for Delivery")} className="admin-btn-sm">
                        Dispatch
                      </button>
                      <button onClick={() => updateOrderStatus(ord.id, "Delivered")} className="admin-btn-sm">
                        Delivered
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}

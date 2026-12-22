import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, DollarSign, ShoppingBag, Users, Star, ArrowLeft, RefreshCw, CheckCircle, Clock } from "lucide-react";

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState("7d");

  // Simulated Analytics Data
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
    { name: "Main Course", value: 45, color: "#c9a25e" },
    { name: "Starters", value: 25, color: "#b8563c" },
    { name: "Desserts", value: 18, color: "#6c9a76" },
    { name: "Beverages", value: 12, color: "#8c8378" },
  ];

  const [activeOrders, setActiveOrders] = useState([
    { id: "ORD-9821", customer: "Rahul Sharma", items: "Smoked Ribeye x2, Truffle Pasta", total: 1898, status: "Preparing" },
    { id: "ORD-9822", customer: "Priya Patel", items: "Paneer Butter Masala x1, Naan x4", total: 680, status: "Confirmed" },
    { id: "ORD-9823", customer: "Anand Kumar", items: "Dragon Chicken x2, Cold Coffee x2", total: 840, status: "Out for Delivery" },
  ]);

  const updateOrderStatus = (id, newStatus) => {
    setActiveOrders(activeOrders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <Container className="py-4" style={{ maxWidth: "1150px" }}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="badge-glass badge-indigo mb-2">
            <TrendingUp size={14} className="text-indigo-400" />
            <span>Executive Business Intelligence</span>
          </div>
          <h2 className="display-6 fw-extrabold text-white mb-0">Admin <span className="text-gradient-indigo">Analytics Dashboard</span></h2>
        </div>

        <Link to="/menu" className="btn-glass text-decoration-none d-inline-flex align-items-center gap-2">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </div>

      {/* Top Stat Cards */}
      <Row className="g-3 mb-4">
        <Col xs={6} md={3}>
          <div className="glass-card p-3 p-md-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small">Total Revenue</span>
              <div className="p-2 rounded-3" style={{ background: "rgba(244, 63, 94, 0.15)" }}>
                <DollarSign size={18} className="text-rose-400" />
              </div>
            </div>
            <h3 className="fw-extrabold text-white mb-1">₹1,75,700</h3>
            <span className="text-emerald-400 small fw-semibold">↑ +18.4% this week</span>
          </div>
        </Col>

        <Col xs={6} md={3}>
          <div className="glass-card p-3 p-md-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small">Orders Fulfilled</span>
              <div className="p-2 rounded-3" style={{ background: "rgba(99, 102, 241, 0.15)" }}>
                <ShoppingBag size={18} className="text-indigo-400" />
              </div>
            </div>
            <h3 className="fw-extrabold text-white mb-1">535 Orders</h3>
            <span className="text-emerald-400 small fw-semibold">↑ +12.1% growth</span>
          </div>
        </Col>

        <Col xs={6} md={3}>
          <div className="glass-card p-3 p-md-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small">Avg Order Value</span>
              <div className="p-2 rounded-3" style={{ background: "rgba(245, 158, 11, 0.15)" }}>
                <TrendingUp size={18} className="text-warning" />
              </div>
            </div>
            <h3 className="fw-extrabold text-white mb-1">₹328.40</h3>
            <span className="text-muted small">Per customer ticket</span>
          </div>
        </Col>

        <Col xs={6} md={3}>
          <div className="glass-card p-3 p-md-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small">Satisfaction Rating</span>
              <div className="p-2 rounded-3" style={{ background: "rgba(16, 185, 129, 0.15)" }}>
                <Star size={18} className="text-emerald-400" />
              </div>
            </div>
            <h3 className="fw-extrabold text-white mb-1">4.92 ★</h3>
            <span className="text-emerald-400 small fw-semibold">98.6% Positive</span>
          </div>
        </Col>
      </Row>

      {/* Revenue & Sales Chart Grid */}
      <Row className="g-4 mb-4">
        <Col lg={8}>
          <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold text-white mb-0">Revenue Trend (Weekly Sales)</h5>
              <span className="badge-glass">₹1,75,700 Total</span>
            </div>

            <div style={{ width: "100%", height: "280px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c9a25e" stopOpacity={0.32}/>
                      <stop offset="95%" stopColor="#c9a25e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(235,226,211,0.08)" />
                  <XAxis dataKey="day" stroke="#9a9186" />
                  <YAxis stroke="#9a9186" />
                  <Tooltip contentStyle={{ background: "#1b1815", borderColor: "rgba(235,226,211,0.18)", borderRadius: "2px", color: "#f5f0e8" }} />
                  <Area type="monotone" dataKey="revenue" stroke="#c9a25e" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>

        {/* Category Share Pie Chart */}
        <Col lg={4}>
          <div className="glass-card p-4 h-100 d-flex flex-column">
            <h5 className="fw-bold text-white mb-4">Sales by Category</h5>
            <div className="flex-grow-1 d-flex align-items-center justify-content-center" style={{ minHeight: "200px" }}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={categoryShareData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={5} dataKey="value">
                    {categoryShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#0f172a", borderRadius: "8px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="d-flex flex-wrap gap-2 justify-content-center pt-3 border-top border-secondary">
              {categoryShareData.map((cat) => (
                <span key={cat.name} className="badge-glass" style={{ fontSize: "0.75rem" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: cat.color, display: "inline-block", marginRight: "4px" }} />
                  {cat.name} ({cat.value}%)
                </span>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      {/* Top Dishes & Live Admin Order Manager */}
      <Row className="g-4">
        <Col lg={6}>
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold text-white mb-4">Top 5 Bestselling Dishes</h5>
            <div style={{ width: "100%", height: "240px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topDishesData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(235,226,211,0.08)" />
                  <XAxis type="number" stroke="#9a9186" />
                  <YAxis type="category" dataKey="name" stroke="#c4bbb0" width={130} />
                  <Tooltip contentStyle={{ background: "#1b1815", borderColor: "rgba(235,226,211,0.18)", borderRadius: "2px", color: "#f5f0e8" }} />
                  <Bar dataKey="sales" fill="#c9a25e" radius={[0, 2, 2, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>

        {/* Live Admin Order Manager Table */}
        <Col lg={6}>
          <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-white mb-0">Live Kitchen Order Control</h5>
              <span className="pulse-dot" title="Live Sync" />
            </div>

            <div className="d-flex flex-column gap-3">
              {activeOrders.map((ord) => (
                <div key={ord.id} className="glass-card p-3" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-bold text-white">{ord.id} — {ord.customer}</span>
                    <span className="badge-coral">{ord.status}</span>
                  </div>
                  <div className="text-muted small mb-3">{ord.items} • <strong>₹{ord.total}</strong></div>

                  <div className="d-flex gap-2">
                    <button onClick={() => updateOrderStatus(ord.id, "Preparing")} className="btn-glass py-1 px-2" style={{ fontSize: "0.72rem", color: "#c9a25e" }}>
                      Preparing
                    </button>
                    <button onClick={() => updateOrderStatus(ord.id, "Out for Delivery")} className="btn-glass py-1 px-2" style={{ fontSize: "0.72rem", color: "#f5f0e8" }}>
                      Dispatch
                    </button>
                    <button onClick={() => updateOrderStatus(ord.id, "Delivered")} className="btn-glass py-1 px-2" style={{ fontSize: "0.72rem", color: "#9ec8a7" }}>
                      Delivered
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

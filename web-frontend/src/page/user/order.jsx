import React, { useState } from "react";

const OrderPage = ({ onNavigateToListing, orders, onUpdateOrderStatus, onDeleteOrder }) => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredOrders = orders.filter(order => {
    const matchesStatus = activeTab === "all" || order.status === activeTab;
    const matchesSearch = order.car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "status-pending";
      case "confirmed":
        return "status-confirmed";
      case "delivered":
        return "status-delivered";
      case "cancelled":
        return "status-cancelled";
      default:
        return "status-default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return "⏳";
      case "confirmed":
        return "✅";
      case "delivered":
        return "🚗";
      case "cancelled":
        return "❌";
      default:
        return "📋";
    }
  };

  const exportToCSV = () => {
    const headers = ["Order ID", "Customer Name", "Car Model", "Price", "Status", "Order Date", "Delivery Date"];
    const csvData = orders.map(order => [
      order.id,
      order.customer.name,
      order.car.name,
      order.car.price,
      order.status,
      order.orderDate,
      order.deliveryDate
    ]);
    
    const csvContent = [headers, ...csvData].map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "honda-orders.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="orders-page">
      <style>{`
        .orders-page {
          width: 100vw;
          max-width: 100%;
          overflow-x: hidden;
          min-height: 100vh;
          background: linear-gradient(135deg, var(--white) 0%, var(--gray-50) 100%);
        }

        .orders-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--gray-200);
          z-index: 1000;
          padding: 1rem 0;
        }

        .orders-nav-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .orders-header-section {
          width: 100%;
          padding: 100px 0 3rem 0;
          background: linear-gradient(135deg, var(--white) 0%, var(--gray-50) 100%);
        }

        .orders-header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          text-align: center;
        }

        .orders-header-title {
          font-size: 3rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .orders-header-subtitle {
          font-size: 1.25rem;
          color: var(--gray-600);
        }

        .orders-stats-section {
          width: 100%;
          padding: 3rem 0;
          background: var(--white);
        }

        .orders-stats-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .orders-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          background: var(--white);
          border: 1px solid var(--gray-200);
          border-radius: 12px;
          padding: 2rem 1.5rem;
          text-align: center;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.95rem;
          color: var(--gray-600);
          font-weight: 500;
        }

        .orders-filter-section {
          width: 100%;
          padding: 2rem 0;
          background: var(--gray-50);
          border-bottom: 1px solid var(--gray-200);
        }

        .orders-filter-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .filter-search-row {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .search-wrapper {
          flex: 1;
          position: relative;
        }

        .filter-actions {
          display: flex;
          gap: 1rem;
        }

        .orders-tabs-section {
          width: 100%;
          background: var(--white);
          border-bottom: 1px solid var(--gray-200);
        }

        .orders-tabs-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
        }

        .tab-button {
          padding: 1rem 2rem;
          border: none;
          background: transparent;
          border-bottom: 3px solid transparent;
          font-weight: 500;
          color: var(--gray-600);
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
          position: relative;
        }

        .tab-button:hover {
          color: var(--primary);
          background: var(--gray-50);
        }

        .tab-button.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
          background: var(--gray-50);
        }

        .tab-count {
          display: inline-block;
          margin-left: 0.5rem;
          padding: 0.25rem 0.5rem;
          font-size: 0.75rem;
          border-radius: 6px;
          background: var(--gray-200);
          color: var(--gray-700);
        }

        .tab-button.active .tab-count {
          background: var(--primary);
          color: var(--white);
        }

        .orders-list-section {
          width: 100%;
          padding: 3rem 0;
          background: var(--gray-50);
        }

        .orders-list-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .order-card {
          background: var(--white);
          border: 1px solid var(--gray-200);
          border-radius: 12px;
          padding: 2rem;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
        }

        .order-card:hover {
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          border-color: var(--gray-300);
        }

        .order-main {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 2rem;
          align-items: start;
        }

        .order-car {
          display: flex;
          gap: 1rem;
        }

        .order-car-image {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: 8px;
          border: 1px solid var(--gray-200);
        }

        .order-car-info h3 {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--primary);
        }

        .order-car-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .order-status {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.75rem;
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .status-pending {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #fde68a;
        }

        .status-confirmed {
          background: #dbeafe;
          color: #1e40af;
          border: 1px solid #bfdbfe;
        }

        .status-delivered {
          background: #d1fae5;
          color: #065f46;
          border: 1px solid #a7f3d0;
        }

        .status-cancelled {
          background: #fee2e2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }

        .order-customer h4,
        .order-services h4 {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 0.75rem;
        }

        .order-customer p {
          font-size: 0.875rem;
          color: var(--gray-600);
          margin-bottom: 0.25rem;
        }

        .service-tag {
          display: inline-block;
          padding: 0.25rem 0.5rem;
          background: var(--gray-100);
          border: 1px solid var(--gray-200);
          border-radius: 6px;
          font-size: 0.75rem;
          margin-right: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .order-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .order-footer {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--gray-200);
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          font-size: 0.875rem;
        }

        .order-footer-item {
          color: var(--gray-600);
        }

        .order-footer-item strong {
          color: var(--gray-900);
          font-weight: 500;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
        }

        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.3;
        }

        .empty-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 0.5rem;
        }

        .empty-text {
          color: var(--gray-600);
        }

        @media (max-width: 1024px) {
          .order-main {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 768px) {
          .order-main {
            grid-template-columns: 1fr;
          }

          .filter-search-row {
            flex-direction: column;
          }

          .filter-actions {
            width: 100%;
            flex-direction: column;
          }

          .orders-header-title {
            font-size: 2rem;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="orders-navbar">
        <div className="orders-nav-content">
          <div className="nav-logo">
            <span className="logo-icon">H</span>
            Honda Premium
          </div>
          <button className="btn btn-secondary" onClick={onNavigateToListing}>
            ← Back to Models
          </button>
        </div>
      </nav>

      {/* Header */}
      <section className="orders-header-section">
        <div className="orders-header-content">
          <h1 className="orders-header-title">Order Management</h1>
          <p className="orders-header-subtitle">
            Manage and track all your Honda vehicle orders in one place
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="orders-stats-section">
        <div className="orders-stats-content">
          <div className="orders-stats-grid">
            <div className="stat-card">
              <div className="stat-number" style={{ color: 'var(--gray-900)' }}>{orders.length}</div>
              <div className="stat-label">Total Orders</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" style={{ color: '#d97706' }}>
                {orders.filter(o => o.status === "pending").length}
              </div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" style={{ color: '#2563eb' }}>
                {orders.filter(o => o.status === "confirmed").length}
              </div>
              <div className="stat-label">Confirmed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" style={{ color: '#059669' }}>
                {orders.filter(o => o.status === "delivered").length}
              </div>
              <div className="stat-label">Delivered</div>
            </div>
            <div className="stat-card">
              <div className="stat-number" style={{ color: '#dc2626' }}>
                {orders.filter(o => o.status === "cancelled").length}
              </div>
              <div className="stat-label">Cancelled</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="orders-filter-section">
        <div className="orders-filter-content">
          <div className="filter-search-row">
            <div className="search-wrapper">
              <input
                type="text"
                placeholder="Search orders by customer name or car model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <div className="search-icon">🔍</div>
            </div>
            <div className="filter-actions">
              <button onClick={exportToCSV} className="btn btn-primary">
                📊 Export CSV
              </button>
              <button className="btn btn-secondary">
                🖨️ Print
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="orders-tabs-section">
        <div className="orders-tabs-content">
          {[
            { id: "all", name: "All Orders", count: orders.length },
            { id: "pending", name: "Pending", count: orders.filter(o => o.status === "pending").length },
            { id: "confirmed", name: "Confirmed", count: orders.filter(o => o.status === "confirmed").length },
            { id: "delivered", name: "Delivered", count: orders.filter(o => o.status === "delivered").length },
            { id: "cancelled", name: "Cancelled", count: orders.filter(o => o.status === "cancelled").length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.name}
              <span className="tab-count">{tab.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Orders List */}
      <section className="orders-list-section">
        <div className="orders-list-content">
          {filteredOrders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🚗</div>
              <h3 className="empty-title">No orders found</h3>
              <p className="empty-text">There are no orders in this category.</p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-main">
                  <div className="order-car">
                    <img src={order.car.image} alt={order.car.name} className="order-car-image" />
                    <div className="order-car-info">
                      <h3>{order.car.name}</h3>
                      <div className="order-car-price">{order.car.price}</div>
                      <span className={`order-status ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="order-customer">
                    <h4>Customer Details</h4>
                    <p><strong>{order.customer.name}</strong></p>
                    <p>{order.customer.email}</p>
                    <p>{order.customer.phone}</p>
                  </div>

                  <div className="order-services">
                    <h4>Services</h4>
                    {order.services?.map((service, index) => (
                      <span key={index} className="service-tag">{service}</span>
                    ))}
                  </div>

                  <div className="order-actions">
                    {order.status === "pending" && (
                      <>
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, "confirmed")}
                          className="btn btn-primary"
                          style={{ width: '100%', background: '#059669' }}
                        >
                          ✓ Confirm
                        </button>
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, "cancelled")}
                          className="btn btn-secondary"
                          style={{ width: '100%' }}
                        >
                          ✕ Cancel
                        </button>
                      </>
                    )}
                    {order.status === "confirmed" && (
                      <>
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, "delivered")}
                          className="btn btn-primary"
                          style={{ width: '100%', background: '#2563eb' }}
                        >
                          🚚 Deliver
                        </button>
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, "pending")}
                          className="btn btn-secondary"
                          style={{ width: '100%' }}
                        >
                          ↺ Reopen
                        </button>
                      </>
                    )}
                    {(order.status === "delivered" || order.status === "cancelled") && (
                      <div style={{ 
                        padding: '0.75rem', 
                        textAlign: 'center', 
                        background: 'var(--gray-100)', 
                        borderRadius: '8px',
                        fontSize: '0.875rem',
                        fontWeight: '500'
                      }}>
                        {order.status === "delivered" ? "✓ Completed" : "✕ Cancelled"}
                      </div>
                    )}
                    <button
                      onClick={() => onDeleteOrder(order.id)}
                      className="btn btn-secondary"
                      style={{ width: '100%', color: 'var(--gray-500)' }}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>

                <div className="order-footer">
                  <div className="order-footer-item">
                    <strong>Order ID:</strong> #{order.id}
                  </div>
                  <div className="order-footer-item">
                    <strong>Order Date:</strong> {new Date(order.orderDate).toLocaleDateString()}
                  </div>
                  <div className="order-footer-item">
                    <strong>Est. Delivery:</strong> {new Date(order.deliveryDate).toLocaleDateString()}
                  </div>
                  <div className="order-footer-item">
                    <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default OrderPage;
function AdminDashboard({ orders = [], onUpdateOrderStatus }) {

  const statuses = [
    "Order Placed",
    "Order Confirmed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  return (
    <section className="admin-dashboard">

      <div className="admin-header">
        <span>✦ SHOPSPHERE MANAGEMENT</span>
        <h1>Admin <span>Dashboard.</span></h1>
        <p>Manage customer orders and delivery progress.</p>
      </div>

      {/* STATISTICS */}
      <div className="admin-stats">

        <div className="admin-stat-card">
          <span>📦</span>
          <h2>{orders.length}</h2>
          <p>Total Orders</p>
        </div>

        <div className="admin-stat-card">
          <span>💰</span>
          <h2>
            ₹{totalRevenue.toLocaleString("en-IN")}
          </h2>
          <p>Total Revenue</p>
        </div>

        <div className="admin-stat-card">
          <span>🚚</span>
          <h2>
            {orders.filter(
              order => order.status !== "Delivered"
            ).length}
          </h2>
          <p>Pending Delivery</p>
        </div>

      </div>

      {/* ORDERS */}
      <div className="admin-orders">

        <h2>Manage Orders</h2>

        {orders.length === 0 ? (

          <p className="admin-empty">
            No customer orders available.
          </p>

        ) : (

          orders.map((order, index) => (

            <div className="admin-order-card" key={order.id || index}>

              <div>
                <h3>Order #{order.id}</h3>

                <p>Date: {order.date}</p>

                <p>
                  Amount: ₹
                  {Number(order.total || 0).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="admin-status-control">

                <label>Update Status</label>

                <select
                  value={order.status || "Order Placed"}
                  onChange={(e) =>
                    onUpdateOrderStatus(
                      order.id,
                      e.target.value
                    )
                  }
                >

                  {statuses.map(status => (

                    <option key={status} value={status}>
                      {status}
                    </option>

                  ))}

                </select>

              </div>

            </div>

          ))

        )}

      </div>

    </section>
  );
}

export default AdminDashboard;
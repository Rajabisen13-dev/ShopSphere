function Orders({ orders }) {
  return (
    <section className="orders-section">
      <h1>My Orders</h1>
      <p>View your previous purchases.</p>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No Orders Yet!</h2>
          <p>Your orders will appear here.</p>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-header">
                <h3>Order ID: {order.id}</h3>
                <span>{order.date}</span>
              </div>

              <div className="order-products">
                {order.items.map((item) => (
                  <div key={item.id} className="order-product">
                    <span>
                      {item.name} × {item.quantity}
                    </span>

                    <span>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              <h3 className="order-total">
                Total: ₹{order.total.toLocaleString("en-IN")}
              </h3>

            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
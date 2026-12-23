import OrderTimeline from "../components/OrderTimeline";

function Orders({ orders = [] }) {
  return (
    <section className="orders-section">

      <div className="orders-ambient ambient-one"></div>
      <div className="orders-ambient ambient-two"></div>

      <div className="orders-container-main">

        {/* HERO SECTION */}
        <div className="orders-hero">
          <div className="orders-hero-content">

            <span className="orders-eyebrow">
              ✦ YOUR SHOPPING JOURNEY
            </span>

            <h1>
              My <span>Orders.</span>
            </h1>

            <p>
              Every purchase tells a story. Explore your shopping history.
            </p>

          </div>

          <div className="orders-hero-icon">
            🛍️
            <div className="hero-icon-glow"></div>
          </div>
        </div>

        {/* ORDER STATISTICS */}
        <div className="orders-stats">

          <div className="order-stat-card">
            <span className="stat-icon">📦</span>

            <div>
              <h3>{orders.length}</h3>
              <p>Total Orders</p>
            </div>
          </div>

          <div className="order-stat-card">
            <span className="stat-icon">💰</span>

            <div>
              <h3>
                ₹
                {orders.reduce(
                  (total, order) =>
                    total + Number(order.total || 0),
                  0
                ).toLocaleString("en-IN")}
              </h3>

              <p>Total Spending</p>
            </div>
          </div>

          <div className="order-stat-card">
            <span className="stat-icon">❤️</span>

            <div>
              <h3>ShopSphere</h3>
              <p>Your Shopping Space</p>
            </div>
          </div>

        </div>

        {/* ORDER HISTORY HEADING */}
        <div className="orders-list-heading">

          <div>
            <span className="orders-small-label">
              YOUR ACTIVITY
            </span>

            <h2>Order History</h2>
          </div>

          <span className="orders-count">
            {orders.length} Orders
          </span>

        </div>

        {/* EMPTY ORDERS */}
        {orders.length === 0 ? (

          <div className="no-orders">

            <div className="empty-order-animation">
              🛒
            </div>

            <h2>No Orders Yet!</h2>

            <p>
              Your next favorite purchase is waiting for you.
              Start exploring ShopSphere!
            </p>

          </div>

        ) : (

          <div className="orders-container">

            {orders.map((order, index) => {

              const orderStatus = order.status || "Order Placed";

              return (

                <div
                  className="order-card"
                  key={order.id || index}
                  style={{
                    animationDelay: `${index * 0.12}s`
                  }}
                >

                  {/* ORDER HEADER */}
                  <div className="order-card-top">

                    <div className="order-number">

                      <span className="order-box-icon">
                        📦
                      </span>

                      <div>
                        <span>ORDER REFERENCE</span>
                        <h3>#{order.id}</h3>
                      </div>

                    </div>

                    <div className="order-date">

                      <span>ORDER DATE</span>

                      <p>📅 {order.date}</p>

                    </div>

                  </div>

                  <div className="order-divider"></div>

                  {/* ORDER PRODUCTS */}
                  <div className="order-products">

                    {order.items.map((item, itemIndex) => (

                      <div
                        key={item.id || itemIndex}
                        className="order-product"
                      >

                        <div className="ordered-product-info">

                          <div className="ordered-product-icon">
                            🛍️
                          </div>

                          <div>
                            <h4>{item.name}</h4>

                            <p>
                              Quantity: {item.quantity}
                            </p>
                          </div>

                        </div>

                        <span className="ordered-product-price">

                          ₹
                          {(
                            item.price * item.quantity
                          ).toLocaleString("en-IN")}

                        </span>

                      </div>

                    ))}

                  </div>

                  <div className="order-divider"></div>

                  {/* ORDER TRACKING */}
                  <div className="order-tracking-section">

                    <div className="tracking-heading">

                      <div>
                        <span className="orders-small-label">
                          DELIVERY PROGRESS
                        </span>

                        <h3>Track Your Order</h3>
                      </div>

                      <span className="tracking-current-status">
                        {orderStatus}
                      </span>

                    </div>

                    <OrderTimeline status={orderStatus} />

                  </div>

                  <div className="order-divider"></div>

                  {/* ORDER FOOTER */}
                  <div className="order-card-bottom">

                    <div className="order-success-badge">

                      <span className="success-dot"></span>

                      {orderStatus}

                    </div>

                    <div className="order-total">

                      <span>TOTAL AMOUNT</span>

                      <h3>
                        ₹
                        {Number(order.total || 0).toLocaleString(
                          "en-IN"
                        )}
                      </h3>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        )}

      </div>

    </section>
  );
}

export default Orders;

function Checkout({ cartItems ,onPlaceOrder }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

 const handlePlaceOrder = (e) => {
  e.preventDefault();

  onPlaceOrder();
};

  return (
    <section className="checkout-section">
      <h1>Checkout</h1>
      <p>Complete your details to place your order.</p>

      <div className="checkout-container">

        <div className="checkout-form">
          <h2>Customer Details</h2>

          <form onSubmit={handlePlaceOrder}>
            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
            />

            <textarea
              placeholder="Delivery Address"
              rows="4"
              required
            ></textarea>

            <button type="submit">
              Place Order
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <h3>
            Total: ₹{totalPrice.toLocaleString("en-IN")}
          </h3>
        </div>

      </div>
    </section>
  );
}

export default Checkout;

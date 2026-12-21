import { useState } from "react";

function Checkout({
  cartItems,
  onPlaceOrder,
  appliedCoupon,
  couponMessage,
  onApplyCoupon,
  onRemoveCoupon,
  discountAmount = 0,
  finalTotal,
}) {
 const [couponCode, setCouponCode] = useState("");

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const calculatedFinalTotal =
    finalTotal !== undefined
      ? finalTotal
      : totalPrice - discountAmount;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    onPlaceOrder();
  };

  const handleCouponApply = () => {
    onApplyCoupon(couponCode);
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

            <button
              type="submit"
              disabled={cartItems.length === 0}
            >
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
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </span>
            </div>
          ))}

          <hr />

          <h3>
            Subtotal: ₹{totalPrice.toLocaleString("en-IN")}
          </h3>

          {/* Coupon Section */}
          <div className="coupon-section">
            <h3>🎟️ Apply Coupon</h3>

            {!appliedCoupon ? (
              <div className="coupon-input-box">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) =>
                    setCouponCode(e.target.value.toUpperCase())
                  }
                />

                <button
                  type="button"
                  onClick={handleCouponApply}
                >
                  Apply
                </button>
              </div>
            ) : (
              <div className="applied-coupon">
                <p>
                  ✅ {appliedCoupon.code} Applied Successfully!
                </p>

                <button
                  type="button"
                  onClick={onRemoveCoupon}
                >
                  Remove Coupon
                </button>
              </div>
            )}

            {couponMessage && (
              <p className="coupon-message">
                {couponMessage}
              </p>
            )}
          </div>

          <hr />

          <div className="summary-item">
            <span>Subtotal</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>

          <div className="summary-item discount-row">
            <span>Discount</span>
            <span>
              - ₹{discountAmount.toLocaleString("en-IN")}
            </span>
          </div>

          <hr />

          <h2 className="final-total">
            Final Total: ₹
            {calculatedFinalTotal.toLocaleString("en-IN")}
          </h2>
        </div>

      </div>
    </section>
  );
}

export default Checkout;
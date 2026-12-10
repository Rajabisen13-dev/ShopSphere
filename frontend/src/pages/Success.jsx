function Success({ onContinueShopping }) {
  return (
    <section className="success-section">

      <div className="success-card">
        <div className="success-icon">✅</div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with ShopSphere.
          Your order has been placed successfully.
        </p>

        <button onClick={onContinueShopping}>
          Continue Shopping →
        </button>
      </div>

    </section>
  );
}

export default Success;
function Cart({
  cartItems,
  updateQuantity,
  removeFromCart,
  onContinueShopping
}) {

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section">

      <h2>My Shopping Cart 🛒</h2>

      {cartItems.length === 0 ? (

        <div className="empty-cart">

          <div className="empty-cart-icon">
            🛒
          </div>

          <h3>Your Cart is Empty!</h3>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <button
            className="continue-shopping-btn"
            onClick={onContinueShopping}
          >
            Continue Shopping →
          </button>

        </div>

      ) : (

        <>
          <div className="cart-items">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                  <p>₹{item.price.toLocaleString("en-IN")}</p>

                  <div className="quantity-controls">

                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

         <div className="cart-total">
  <h2>Total: ₹{totalPrice.toLocaleString("en-IN")}</h2>

  <button
    className="checkout-btn"
    onClick={() => alert("Checkout feature coming soon!")}
  >
    Proceed to Checkout →
  </button>
</div>

        </>

      )}

    </section>
  );
}

export default Cart;
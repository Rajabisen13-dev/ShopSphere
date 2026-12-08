function Cart({ cartItems, updateQuantity, removeFromCart }) {

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section">

      <h2>My Shopping Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <h3>Your Cart is Empty!</h3>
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
  <button onClick={() => updateQuantity(item.id, -1)}>
    -
  </button>

  <span>{item.quantity}</span>

  <button onClick={() => updateQuantity(item.id, 1)}>
    +
  </button>
</div>

<button
  className="remove-btn"
  onClick={() => removeFromCart(item.id)}
>
  Remove
</button>

                  <p>
                    Subtotal: ₹
                    {(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-total">
            <h2>
              Total: ₹{totalPrice.toLocaleString("en-IN")}
            </h2>
          </div>

        </>

      )}

    </section>
  );
}

export default Cart;
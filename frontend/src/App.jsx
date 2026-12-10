import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
function App() {
  const [theme, setTheme] = useState("dark");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [activePage, setActivePage] = useState("home");

  // Theme Toggle
  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "dark" ? "light" : "dark"
    );
  };

  // Add Product to Cart
  const handleAddToCart = (product) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  };

  // Increase / Decrease Product Quantity
const updateQuantity = (productId, change) => {
  setCartItems((previousItems) =>
    previousItems
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

// Remove Product from Cart
const removeFromCart = (productId) => {
  setCartItems((previousItems) =>
    previousItems.filter((item) => item.id !== productId)
  );
};
 
const handlePlaceOrder = () => {
  setCartItems([]);
  setActivePage("success");
};


  // Calculate Total Cart Quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className={`app ${theme}`}>

     <Navbar
  theme={theme}
  toggleTheme={toggleTheme}
  onSearch={setSearchQuery}
  cartCount={cartCount}
  onCartClick={() => setActivePage("cart")}
/>

{activePage === "success" ? (
  <Success
    onContinueShopping={() => setActivePage("home")}
  />
) : activePage === "checkout" ? (

  
<Checkout
  cartItems={cartItems}
  onPlaceOrder={handlePlaceOrder}
/>
) : activePage === "cart" ? (
  <Cart
    cartItems={cartItems}
    updateQuantity={updateQuantity}
    removeFromCart={removeFromCart}
    onContinueShopping={() => setActivePage("home")}
    onCheckout={() => setActivePage("checkout")}
  />
) : (
  <Home
    searchQuery={searchQuery}
    selectedCategory={selectedCategory}
    onCategorySelect={setSelectedCategory}
    onAddToCart={handleAddToCart}
  />
)}

    </div>
  );
}

export default App;
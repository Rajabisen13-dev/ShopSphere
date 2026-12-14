import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Orders from "./pages/Orders";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";

function App() {
  const [theme, setTheme] = useState("dark");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [activePage, setActivePage] = useState("home");

  // Orders State
  const [orders, setOrders] = useState(() => {
    return JSON.parse(
      localStorage.getItem("shopSphereOrders")
    ) || [];
  });

  // User Profile State
  const [userProfile, setUserProfile] = useState(() => {
    return JSON.parse(
      localStorage.getItem("shopSphereProfile")
    ) || {
      name: "ShopSphere User",
      email: "user@example.com",
      phone: "",
      address: "",
      image: "",
    };
  });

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

  // View Product Details
  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setActivePage("productDetails");
  };

  // Update Quantity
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

  // Remove Product
  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  };

  // Place Order
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrder = {
      id: "ORD-" + Date.now(),
      date: new Date().toLocaleDateString("en-IN"),
      items: [...cartItems],
      total: cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    };

    const updatedOrders = [...orders, newOrder];

    setOrders(updatedOrders);

    localStorage.setItem(
      "shopSphereOrders",
      JSON.stringify(updatedOrders)
    );

    setCartItems([]);
    setActivePage("success");
  };

  // Login
  const handleLogin = () => {
    alert("Login successful! 🎉");
    setActivePage("home");
  };

  // Signup
  const handleSignup = (formData) => {
    console.log("Signup Details:", formData);

    alert("Account created successfully! 🎉");

    setActivePage("login");
  };

  // Save Profile
  const handleSaveProfile = (updatedProfile) => {
    setUserProfile(updatedProfile);

    localStorage.setItem(
      "shopSphereProfile",
      JSON.stringify(updatedProfile)
    );
  };

  // Cart Count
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
        onOrdersClick={() => setActivePage("orders")}
        onLoginClick={() => setActivePage("login")}
        onProfileClick={() => setActivePage("profile")}
      />

      {activePage === "profile" ? (

        <Profile
          profile={userProfile}
          onSave={handleSaveProfile}
        />

      ) : activePage === "signup" ? (

        <Signup
          onSignup={handleSignup}
          onLoginClick={() => setActivePage("login")}
        />

      ) : activePage === "forgotPassword" ? (

        <ForgotPassword
          onBackToLogin={() => setActivePage("login")}
        />

      ) : activePage === "login" ? (

        <Login
          onLogin={handleLogin}
          onCreateAccount={() => setActivePage("signup")}
          onForgotPassword={() => setActivePage("forgotPassword")}
        />

      ) : activePage === "productDetails" ? (

        <ProductDetails
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onContinueShopping={() => setActivePage("home")}
        />

      ) : activePage === "orders" ? (

        <Orders orders={orders} />

      ) : activePage === "success" ? (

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
          onViewDetails={handleViewDetails}
        />

      )}

    </div>
  );
}

export default App;
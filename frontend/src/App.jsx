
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
import Wishlist from "./pages/Wishlist";

function App() {
  const [theme, setTheme] = useState("dark");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState("home");

  // Orders
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopSphereOrders")) || [];
    } catch {
      return [];
    }
  });

  // Profile
  const [userProfile, setUserProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopSphereProfile")) || {
        name: "ShopSphere User",
        email: "user@example.com",
        phone: "",
        address: "",
        image: "",
      };
    } catch {
      return {
        name: "ShopSphere User",
        email: "user@example.com",
        phone: "",
        address: "",
        image: "",
      };
    }
  });

  // Wishlist
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopSphereWishlist")) || [];
    } catch {
      return [];
    }
  });

  // Product Reviews
  const [reviews, setReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopSphereReviews")) || {};
    } catch {
      return {};
    }
  });

  // Theme
  const toggleTheme = () => {
    setTheme((prev) => prev === "dark" ? "light" : "dark");
  };

  // Cart
  const handleAddToCart = (product) => {
    setCartItems((previousItems) => {
      const existing = previousItems.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  };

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

  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  };

  // Product Details
  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setActivePage("productDetails");
  };

  // Wishlist
  const handleAddToWishlist = (product) => {
    if (wishlistItems.some((item) => item.id === product.id)) {
      alert("Product already in Wishlist! ❤️");
      return;
    }

    const updated = [...wishlistItems, product];

    setWishlistItems(updated);
    localStorage.setItem("shopSphereWishlist", JSON.stringify(updated));

    alert("Added to Wishlist! ❤️");
  };

  const handleRemoveFromWishlist = (productId) => {
    const updated = wishlistItems.filter(
      (item) => item.id !== productId
    );

    setWishlistItems(updated);
    localStorage.setItem("shopSphereWishlist", JSON.stringify(updated));
  };

  const handleWishlistAddToCart = (product) => {
    handleAddToCart(product);
    setActivePage("cart");
  };

  // Submit Review
  const handleAddReview = (productId, reviewData) => {
    const updatedReviews = {
      ...reviews,
      [productId]: [
        ...(reviews[productId] || []),
        {
          id: Date.now(),
          ...reviewData,
          date: new Date().toLocaleDateString("en-IN"),
        },
      ],
    };

    setReviews(updatedReviews);

    localStorage.setItem(
      "shopSphereReviews",
      JSON.stringify(updatedReviews)
    );
  };

  // Get Product Average Rating
  const getProductRating = (product) => {
    const productReviews = reviews[product.id] || [];

    if (productReviews.length === 0) {
      return {
        average: product.rating || 0,
        count: 0,
      };
    }

    const total = productReviews.reduce(
      (sum, review) => sum + Number(review.rating),
      0
    );

    return {
      average: (total / productReviews.length).toFixed(1),
      count: productReviews.length,
    };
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

    const updated = [...orders, newOrder];

    setOrders(updated);
    localStorage.setItem("shopSphereOrders", JSON.stringify(updated));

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

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlistItems.length;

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
        onWishlistClick={() => setActivePage("wishlist")}
        wishlistCount={wishlistCount}
      />

      {activePage === "wishlist" ? (

        <Wishlist
          wishlistItems={wishlistItems}
          onRemove={handleRemoveFromWishlist}
          onAddToCart={handleWishlistAddToCart}
        />

      ) : activePage === "profile" ? (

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
          reviews={reviews[selectedProduct?.id] || []}
          onAddReview={handleAddReview}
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
  onAddToWishlist={handleAddToWishlist}
  wishlistItems={wishlistItems}
  reviews={reviews}
  getProductRating={getProductRating}
  onSearch={setSearchQuery}
/>

      )}

    </div>
  );
}

export default App;

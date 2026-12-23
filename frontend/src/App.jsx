import { useEffect, useState } from "react";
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
import AdminDashboard from "./pages/AdminDashboard";
import products from "./data/products";
import coupons from "./data/coupons";

function App() {
  const [theme, setTheme] = useState("dark");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState("home");

  // Browser Back/Forward Navigation
  useEffect(() => {
    // Mark the current browser-history entry as the ShopSphere home page.
    window.history.replaceState({ page: "home" }, "");

    const handlePopState = (event) => {
      setActivePage(event.state?.page || "home");
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Navigate without reloading the website.
  const navigateTo = (page) => {
    if (page === activePage) return;

    window.history.pushState({ page }, "");
    setActivePage(page);
  };

  // Go to the previous ShopSphere page.
  const handleGoBack = () => {
    if (window.history.state?.page) {
      window.history.back();
    } else {
      navigateTo("home");
    }
  };

  // Coupon States
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");

  // Inventory Management
  const [inventory, setInventory] = useState(() => {
    try {
      const savedInventory = JSON.parse(
        localStorage.getItem("shopSphereInventory")
      );

      if (savedInventory) {
        return {
          ...Object.fromEntries(
            products.map((product) => [product.id, product.stock])
          ),
          ...savedInventory,
        };
      }
    } catch {
      // Use default product stock
    }

    return Object.fromEntries(
      products.map((product) => [product.id, product.stock])
    );
  });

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
      return (
        JSON.parse(localStorage.getItem("shopSphereProfile")) || {
          name: "ShopSphere User",
          email: "user@example.com",
          phone: "",
          address: "",
          image: "",
        }
      );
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
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Calculate Subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate Discount
  const discountAmount = appliedCoupon
    ? appliedCoupon.type === "percentage"
      ? (subtotal * appliedCoupon.value) / 100
      : Math.min(subtotal, appliedCoupon.value)
    : 0;

  // Final Amount
  const finalTotal = Math.max(0, subtotal - discountAmount);

  // Apply Coupon
  const handleApplyCoupon = (couponCode) => {
    const code = (couponCode || "").trim().toUpperCase();

    if (!code) {
      setCouponMessage("Please enter a coupon code!");
      setAppliedCoupon(null);
      return;
    }

    const coupon = coupons.find((item) => item.code === code);

    if (!coupon) {
      setCouponMessage("Invalid coupon code!");
      setAppliedCoupon(null);
      return;
    }

    if (subtotal < coupon.minOrder) {
      setCouponMessage(
        `Minimum order amount ₹${coupon.minOrder.toLocaleString(
          "en-IN"
        )} required!`
      );
      setAppliedCoupon(null);
      return;
    }

    setAppliedCoupon(coupon);
    setCouponMessage(`${coupon.code} applied successfully! 🎉`);
  };

  // Remove Coupon
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponMessage("Coupon removed!");
  };

  // Get Available Stock
  const getAvailableStock = (productId) => {
    const productStock = inventory[productId] ?? 0;

    const cartItem = cartItems.find(
      (item) => item.id === productId
    );

    const cartQuantity = cartItem ? cartItem.quantity : 0;

    return Math.max(0, productStock - cartQuantity);
  };

  // Cart - Add Product
  const handleAddToCart = (product) => {
    const availableStock = getAvailableStock(product.id);

    if (availableStock <= 0) {
      alert("Sorry! This product is out of stock.");
      return;
    }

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

    alert("Product added to cart! 🛒");
  };

  // Update Cart Quantity
  const updateQuantity = (productId, change) => {
    setCartItems((previousItems) => {
      const existing = previousItems.find(
        (item) => item.id === productId
      );

      if (!existing) return previousItems;

      const newQuantity = existing.quantity + change;

      if (newQuantity <= 0) {
        return previousItems.filter(
          (item) => item.id !== productId
        );
      }

      const availableStock = inventory[productId] ?? 0;

      if (newQuantity > availableStock) {
        alert(`Only ${availableStock} items available in stock!`);
        return previousItems;
      }

      return previousItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  };

  // Remove From Cart
  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  };

  // Product Details
  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    navigateTo("productDetails");
  };

  // Wishlist
  const handleAddToWishlist = (product) => {
    if (wishlistItems.some((item) => item.id === product.id)) {
      alert("Product already in Wishlist! ❤️");
      return;
    }

    const updated = [...wishlistItems, product];

    setWishlistItems(updated);

    localStorage.setItem(
      "shopSphereWishlist",
      JSON.stringify(updated)
    );

    alert("Added to Wishlist! ❤️");
  };

  const handleRemoveFromWishlist = (productId) => {
    const updated = wishlistItems.filter(
      (item) => item.id !== productId
    );

    setWishlistItems(updated);

    localStorage.setItem(
      "shopSphereWishlist",
      JSON.stringify(updated)
    );
  };

  const handleWishlistAddToCart = (product) => {
    handleAddToCart(product);
    navigateTo("cart");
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

  // Place Order with Stock Validation
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Validate Stock
    for (const item of cartItems) {
      const availableStock = inventory[item.id] ?? 0;

      if (item.quantity > availableStock) {
        alert(
          `Insufficient stock for ${item.name}. Available: ${availableStock}`
        );
        return;
      }
    }

    // Validate Coupon Minimum Order
    if (appliedCoupon && subtotal < appliedCoupon.minOrder) {
      alert(
        `Coupon requires a minimum order of ₹${appliedCoupon.minOrder}!`
      );

      setAppliedCoupon(null);

      setCouponMessage(
        "Coupon removed because cart total is below minimum."
      );

      return;
    }

    // Reduce Inventory
    const updatedInventory = { ...inventory };

    cartItems.forEach((item) => {
      updatedInventory[item.id] -= item.quantity;
    });

    // Create New Order
    const newOrder = {
      id: "ORD-" + Date.now(),
      date: new Date().toLocaleDateString("en-IN"),
      items: [...cartItems],
      subtotal: subtotal,
      discount: discountAmount,
      couponCode: appliedCoupon?.code || null,
      total: finalTotal,
      status: "Order Placed",
    };

    const updatedOrders = [...orders, newOrder];

    // Update Inventory
    setInventory(updatedInventory);

    localStorage.setItem(
      "shopSphereInventory",
      JSON.stringify(updatedInventory)
    );

    // Update Orders
    setOrders(updatedOrders);

    localStorage.setItem(
      "shopSphereOrders",
      JSON.stringify(updatedOrders)
    );

    // Clear Cart and Coupon
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponMessage("");

    navigateTo("success");
  };

  // ADMIN: Update Order Status
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? { ...order, status: newStatus }
        : order
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "shopSphereOrders",
      JSON.stringify(updatedOrders)
    );

    alert("Order status updated successfully! 🎉");
  };

  // Login
  const handleLogin = () => {
    alert("Login successful! 🎉");
    navigateTo("home");
  };

  // Signup
  const handleSignup = (formData) => {
    console.log("Signup Details:", formData);
    alert("Account created successfully! 🎉");
    navigateTo("login");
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

  const wishlistCount = wishlistItems.length;

  return (
    <div className={`app ${theme}`}>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onSearch={setSearchQuery}
        cartCount={cartCount}
        onCartClick={() => navigateTo("cart")}
        onOrdersClick={() => navigateTo("orders")}
        onLoginClick={() => navigateTo("login")}
        onProfileClick={() => navigateTo("profile")}
        onWishlistClick={() => navigateTo("wishlist")}
        wishlistCount={wishlistCount}
        onAdminClick={() => navigateTo("admin")}
      />

      {activePage !== "home" && (
        <div className="page-back-wrapper">
          <button
            type="button"
            className="page-back-button"
            onClick={handleGoBack}
          >
            <span aria-hidden="true">←</span> Back
          </button>
        </div>
      )}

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

      ) : activePage === "admin" ? (

        <AdminDashboard
          orders={orders}
          onUpdateOrderStatus={handleUpdateOrderStatus}
        />

      ) : activePage === "signup" ? (

        <Signup
          onSignup={handleSignup}
          onLoginClick={() => navigateTo("login")}
        />

      ) : activePage === "forgotPassword" ? (

        <ForgotPassword
          onBackToLogin={() => navigateTo("login")}
        />

      ) : activePage === "login" ? (

        <Login
          onLogin={handleLogin}
          onCreateAccount={() => navigateTo("signup")}
          onForgotPassword={() => navigateTo("forgotPassword")}
        />

      ) : activePage === "productDetails" ? (

        <ProductDetails
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onContinueShopping={() => navigateTo("home")}
          reviews={reviews[selectedProduct?.id] || []}
          onAddReview={handleAddReview}
          availableStock={
            selectedProduct
              ? getAvailableStock(selectedProduct.id)
              : 0
          }
        />

      ) : activePage === "orders" ? (

        <Orders orders={orders} />

      ) : activePage === "success" ? (

        <Success
          onContinueShopping={() => navigateTo("home")}
        />

      ) : activePage === "checkout" ? (

        <Checkout
          cartItems={cartItems}
          onPlaceOrder={handlePlaceOrder}
          appliedCoupon={appliedCoupon}
          couponMessage={couponMessage}
          onApplyCoupon={handleApplyCoupon}
          onRemoveCoupon={handleRemoveCoupon}
          discountAmount={discountAmount}
          finalTotal={finalTotal}
        />

      ) : activePage === "cart" ? (

        <Cart
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          onContinueShopping={() => navigateTo("home")}
          onCheckout={() => navigateTo("checkout")}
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
          getAvailableStock={getAvailableStock}
          cartItems={cartItems}
        />

      )}

    </div>
  );
}

export default App;
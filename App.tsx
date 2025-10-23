import React, { useState, useMemo, useEffect } from "react";
import Header from "./src/components/Header";
import Hero from "./src/components/Hero";
import CategoryGrid from "./src/components/CategoryGrid";
import ProductGrid from "./src/components/ProductGrid";
import Footer from "./src/components/Footer";
import ProductDetail from "./src/components/ProductDetail";
import ShopPage from "./src/pages/ShopPage";
import ShoppingBag from "./src/components/ShoppingBag";
import CheckoutPage from "./src/pages/CheckoutPage";
import OrderConfirmationPage from "./src/pages/OrderConfirmationPage";
import WishlistPage from "./src/pages/WishlistPage";
import ProfilePage from "./src/pages/ProfilePage";
import OrderTrackingPage from "./src/pages/OrderTrackingPage";
import OrderDetailsPage from "./src/pages/OrderDetailsPage";
import { PRODUCTS } from "./constants";
import type {
  Product,
  Page,
  BagItem,
  ConfirmedOrder,
  OrderStatus,
} from "./types";

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [currentCategoryPage, setCurrentCategoryPage] = useState<string | null>(
    null
  );
  const [shoppingBag, setShoppingBag] = useState<BagItem[]>([]);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  const [wishlist, setWishlist] = useState<number[]>(() => {
    try {
      const items = window.localStorage.getItem("wishlist");
      return items ? JSON.parse(items) : [];
    } catch (error) {
      console.error("Failed to parse wishlist from localStorage", error);
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState<ConfirmedOrder[]>(() => {
    try {
      const items = window.localStorage.getItem("orderHistory");
      return items ? JSON.parse(items) : [];
    } catch (error) {
      console.error("Failed to parse order history from localStorage", error);
      return [];
    }
  });

  // Filter and Sort State
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [sortOption, setSortOption] = useState("default");

  // Persist wishlist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem("wishlist", JSON.stringify(wishlist));
    } catch (error) {
      console.error("Failed to save wishlist to localStorage", error);
    }
  }, [wishlist]);

  // Persist order history to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
    } catch (error) {
      console.error("Failed to save order history to localStorage", error);
    }
  }, [orderHistory]);

  // Derive available filters from PRODUCTS
  const allCategories = useMemo(
    () => [...new Set(PRODUCTS.map((p) => p.category))],
    []
  );
  const allSizes = useMemo(
    () => [...new Set(PRODUCTS.flatMap((p) => p.sizes))].sort(),
    []
  );

  const handleSelectProduct = (id: number) => {
    setSelectedProductId(id);
    window.scrollTo(0, 0);
  };

  const handleBackToShop = () => {
    setSelectedProductId(null);
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setSelectedProductId(null);
    setCurrentCategoryPage(null);
    setSelectedOrderId(null);
    setTrackingOrderId(null);
    window.scrollTo(0, 0);
  };

  const handleNavigateToTracking = (orderId: string) => {
    setTrackingOrderId(orderId);
    setCurrentPage("order-tracking");
    setSelectedProductId(null);
    setCurrentCategoryPage(null);
    setSelectedOrderId(null);
    window.scrollTo(0, 0);
  };

  const handleNavigateToCategory = (category: string) => {
    setCurrentCategoryPage(category);
    setCurrentPage("home"); // Ensure other page states are reset
    setSelectedProductId(null);
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (
    product: Product,
    size: string,
    color: string,
    quantity: number
  ) => {
    setShoppingBag((prevBag) => {
      const itemId = `${product.id}-${size}-${color}`;
      const existingItem = prevBag.find((item) => item.id === itemId);

      if (existingItem) {
        return prevBag.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        const newItem: BagItem = {
          id: itemId,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
        };
        return [...prevBag, newItem];
      }
    });
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setShoppingBag((prevBag) =>
      prevBag.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setShoppingBag((prevBag) => prevBag.filter((item) => item.id !== itemId));
  };

  const handlePlaceOrder = () => {
    if (shoppingBag.length === 0) return;
    const total = shoppingBag.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );
    const orderId = `SD-${Math.floor(Math.random() * 900000) + 100000}`;
    const date = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const newOrder: ConfirmedOrder = {
      orderId,
      items: [...shoppingBag],
      total,
      date,
      status: "Processing",
    };

    setConfirmedOrder(newOrder);
    setOrderHistory((prevHistory) => [newOrder, ...prevHistory]);
    setShoppingBag([]);
    handleNavigate("order-confirmation");
  };

  const handleToggleWishlist = (productId: number) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      } else {
        return [...prevWishlist, productId];
      }
    });
  };

  const handleViewOrderDetails = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCurrentPage("order-details");
    setSelectedProductId(null);
    setCurrentCategoryPage(null);
    setTrackingOrderId(null);
    window.scrollTo(0, 0);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrderHistory((prevHistory) =>
      prevHistory.map((order) =>
        order.orderId === orderId ? { ...order, status } : order
      )
    );
  };

  const bagItemCount = shoppingBag.reduce(
    (total, item) => total + item.quantity,
    0
  );
  const wishlistCount = wishlist.length;

  const toggleFilters = () => setShowFilters(!showFilters);
  const handleCategoryChange = (category: string) =>
    setSelectedCategory(category);
  const handleSizeChange = (size: string) => setSelectedSize(size);
  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSelectedSize("All");
  };
  const handleSortChange = (option: string) => setSortOption(option);

  const filteredProducts = useMemo(() => {
    const filtered = PRODUCTS.filter((product) => {
      const matchesSearch =
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSize =
        selectedSize === "All" || product.sizes.includes(selectedSize);

      return matchesSearch && matchesCategory && matchesSize;
    });

    if (sortOption === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortOption === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [searchQuery, selectedCategory, selectedSize, sortOption]);

  const pageProducts = useMemo(() => {
    let products: Product[] = [];
    switch (currentPage) {
      case "new-arrivals":
        products = PRODUCTS.filter((p) => p.isNew);
        break;
      case "artist-collection":
        products = PRODUCTS.filter((p) => p.collection === "Artist");
        break;
      case "room-501-collection":
        products = PRODUCTS.filter((p) => p.collection === "Room 501");
        break;
      default:
        return [];
    }
    // Apply search query to page-specific products
    return products.filter(
      (product) =>
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [currentPage, searchQuery]);

  const pageTitle = useMemo(() => {
    switch (currentPage) {
      case "new-arrivals":
        return "New Arrivals";
      case "artist-collection":
        return "Artist Collection";
      case "room-501-collection":
        return "Room 501 Collection";
      default:
        return "";
    }
  }, [currentPage]);

  const featuredProducts = PRODUCTS.slice(0, 4);
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId);
  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const shopAllGridProps = {
    showFilters,
    toggleFilters,
    filters: { selectedCategory, selectedSize },
    filterHandlers: {
      handleCategoryChange,
      handleSizeChange,
      handleClearFilters,
    },
    allCategories,
    allSizes,
    productCount: filteredProducts.length,
    sortOption,
    onSortChange: handleSortChange,
    wishlist,
    onToggleWishlist: handleToggleWishlist,
  };

  const renderPage = () => {
    if (selectedProduct) {
      const relatedProducts = PRODUCTS.filter(
        (p) =>
          p.category === selectedProduct.category && p.id !== selectedProduct.id
      ).slice(0, 4);

      return (
        <ProductDetail
          product={selectedProduct}
          onBack={handleBackToShop}
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          relatedProducts={relatedProducts}
          onProductSelect={handleSelectProduct}
        />
      );
    }

    switch (currentPage) {
      case "order-tracking": {
        const order = orderHistory.find((o) => o.orderId === trackingOrderId);
        return order ? (
          <OrderTrackingPage
            order={order}
            onUpdateStatus={handleUpdateOrderStatus}
            onGoToAccount={() => handleNavigate("profile")}
            onContinueShopping={() => handleNavigate("home")}
          />
        ) : (
          <div className="text-center py-24">Order not found.</div>
        );
      }
      case "order-details": {
        const order = orderHistory.find((o) => o.orderId === selectedOrderId);
        return order ? (
          <OrderDetailsPage
            order={order}
            onBack={() => handleNavigate("profile")}
          />
        ) : (
          <div className="text-center py-24">Order not found.</div>
        );
      }
      case "profile":
        return (
          <ProfilePage
            orderHistory={orderHistory}
            onContinueShopping={() => handleNavigate("home")}
            onViewOrderDetails={handleViewOrderDetails}
            onTrackOrder={handleNavigateToTracking}
          />
        );
      case "wishlist":
        return (
          <WishlistPage
            wishlistProducts={wishlistProducts}
            onProductSelect={handleSelectProduct}
            onRemoveFromWishlist={handleToggleWishlist}
            onContinueShopping={() => handleNavigate("home")}
          />
        );
      case "shopping-bag":
        return (
          <ShoppingBag
            bagItems={shoppingBag}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onContinueShopping={() => handleNavigate("home")}
            onCheckout={() => handleNavigate("checkout")}
          />
        );
      case "checkout":
        return (
          <CheckoutPage
            bagItems={shoppingBag}
            onPlaceOrder={handlePlaceOrder}
          />
        );
      case "order-confirmation":
        return confirmedOrder ? (
          <OrderConfirmationPage
            order={confirmedOrder}
            onContinueShopping={() => handleNavigate("home")}
            onTrackOrder={handleNavigateToTracking}
          />
        ) : (
          <p>No order confirmation found.</p>
        ); // Fallback

      case "home":
        if (currentCategoryPage) {
          const categoryProducts = PRODUCTS.filter(
            (p) => p.category === currentCategoryPage
          ).filter(
            (
              product // Also apply search
            ) =>
              !searchQuery ||
              product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              product.category.toLowerCase().includes(searchQuery.toLowerCase())
          );

          return (
            <ShopPage
              title={currentCategoryPage}
              products={categoryProducts}
              onProductSelect={handleSelectProduct}
              onBack={() => setCurrentCategoryPage(null)}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
            />
          );
        }
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <CategoryGrid onCategorySelect={handleNavigateToCategory} />
            <ProductGrid
              products={featuredProducts}
              title="Featured Products"
              onProductSelect={handleSelectProduct}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
            />
            <ProductGrid
              products={filteredProducts}
              title="Shop All Products"
              searchQuery={searchQuery}
              onProductSelect={handleSelectProduct}
              {...shopAllGridProps}
            />
          </>
        );

      default:
        return (
          <ShopPage
            title={pageTitle}
            products={pageProducts}
            onProductSelect={handleSelectProduct}
            onBack={() => handleNavigate("home")}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        );
    }
  };

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={handleNavigate}
        bagItemCount={bagItemCount}
        wishlistCount={wishlistCount}
      />
      <main>{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </>
  );
};

export default App;

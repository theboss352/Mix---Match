import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import AuthPage from "./pages/AuthPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { getDiscountedPrice, initialProducts } from "./data/products";
import { api } from "./lib/api";

const PRODUCTS_KEY = "mixmatch_products_catalog";
const CART_KEY = "mixmatch_cart_v2";
const WISHLIST_KEY = "mixmatch_wishlist_v2";
const ADDRESS_PREFIX = "mixmatch_shipping_address_";

function readStoredProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return initialProducts;
    }
    return parsed;
  } catch {
    return initialProducts;
  }
}

function readStoredWishlistIds() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];

    if (!Array.isArray(parsed)) {
      return [];
    }

    if (parsed.length > 0 && typeof parsed[0] === "object") {
      return parsed.map((item) => Number(item.id)).filter(Boolean);
    }

    return parsed.map((id) => Number(id)).filter(Boolean);
  } catch {
    return [];
  }
}

function readStoredCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter((item) => item && Number(item.id))
      .map((item) => {
        const selectedSize = item.selectedSize || "Standard";
        const selectedColor = item.selectedColor || "Default";
        return {
          ...item,
          qty: Number(item.qty) > 0 ? Number(item.qty) : 1,
          selectedSize,
          selectedColor,
          variantKey: item.variantKey || `${item.id}-${selectedSize}-${selectedColor}`,
        };
      });
  } catch {
    return [];
  }
}

function HomePage({ products, onAddToCart, onToggleFavorite, favoriteIds, cartQtyById }) {
  return (
    <main className="min-h-screen bg-[#F5F5F7] text-[#000000]">
      <Hero />

      <section id="collections" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">
              Curated Selection
            </p>
            <h2 className="text-2xl font-light sm:text-3xl">Featured Pieces</h2>
          </div>
          <Link
            to="/shop"
            className="hidden border border-[#000000]/20 px-5 py-2 text-sm transition hover:border-[#D4AF37] hover:text-[#D4AF37] sm:block"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favoriteIds.has(product.id)}
              cartQty={cartQtyById[product.id] || 0}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function ProductsPage({ title, products, onAddToCart, onToggleFavorite, favoriteIds, cartQtyById }) {
  return (
    <main className="min-h-[70vh] bg-[#F5F5F7] px-4 py-16 text-[#000000] sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Mix & Match</p>
        <h1 className="text-3xl font-light sm:text-4xl">{title}</h1>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favoriteIds.has(product.id)}
              cartQty={cartQtyById[product.id] || 0}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function PlaceholderPage({ title }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#F5F5F7] px-6 text-center">
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Mix & Match</p>
        <h1 className="text-3xl font-light text-[#000000] sm:text-4xl">{title}</h1>
      </div>
    </main>
  );
}

function ProfilePage() {
  const { currentUser, isAuthenticated } = useAuth();

  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#F5F5F7] px-6 text-center">
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Mix & Match Profile</p>
        <h1 className="text-3xl font-light text-[#000000] sm:text-4xl">
          {isAuthenticated ? `Welcome, ${currentUser.fullName}` : "Please sign in"}
        </h1>
        <p className="mt-3 text-sm text-black/60">
          {isAuthenticated
            ? `Your username is @${currentUser.username}`
            : "Create an account to unlock your personalized experience."}
        </p>
      </div>
    </main>
  );
}

function WishlistPage({ wishlistProducts, onToggleFavorite, onAddToCart }) {
  return (
    <main className="min-h-[65vh] bg-[#F5F5F7] px-4 py-16 text-[#000000] sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Your Curation</p>
        <h1 className="text-3xl font-light sm:text-4xl">Wishlist</h1>
        <p className="mt-2 text-sm text-black/60">Pieces you marked as favorites.</p>

        {wishlistProducts.length === 0 ? (
          <div className="mt-10 border border-black/10 bg-white p-10 text-center">
            <p className="text-black/70">Your wishlist is empty.</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wishlistProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                isFavorite
                cartQty={0}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function CartPage({ cartItems, onAddToCart, onDecreaseQty, onRemoveFromCart }) {
  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + getDiscountedPrice(item) * item.qty,
        0
      ),
    [cartItems]
  );

  const beforeDiscountTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.qty, 0),
    [cartItems]
  );

  return (
    <main className="min-h-[65vh] bg-[#F5F5F7] px-4 py-16 text-[#000000] sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl">
        <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Shopping Bag</p>
        <h1 className="text-3xl font-light sm:text-4xl">Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="mt-10 border border-black/10 bg-white p-10 text-center">
            <p className="text-black/70">Your cart is empty.</p>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {cartItems.map((item) => (
              <article
                key={item.variantKey}
                className="grid grid-cols-1 gap-4 border border-black/10 bg-white p-4 sm:grid-cols-[100px_1fr_auto] sm:items-center"
              >
                <img src={item.image} alt={item.name} className="h-28 w-full object-cover sm:h-24" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">{item.category}</p>
                  <h3 className="text-xl font-light">{item.name}</h3>
                  <p className="mt-1 text-xs text-black/70">
                    Size: {item.selectedSize} | Color: {item.selectedColor}
                  </p>
                  <p className="mt-1 text-sm text-black/70">
                    ${getDiscountedPrice(item).toFixed(2)} each
                    <span className="ml-2 text-black/35 line-through">${item.price.toFixed(2)}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2 sm:justify-self-end">
                  <button
                    onClick={() => onDecreaseQty(item.variantKey)}
                    className="border border-black/20 px-3 py-1 text-sm hover:border-[#D4AF37] hover:text-[#D4AF37]"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="min-w-8 text-center text-sm">{item.qty}</span>
                  <button
                    onClick={() =>
                      onAddToCart(item, {
                        qty: 1,
                        selectedSize: item.selectedSize,
                        selectedColor: item.selectedColor,
                      })
                    }
                    className="border border-black/20 px-3 py-1 text-sm hover:border-[#D4AF37] hover:text-[#D4AF37]"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                  <button
                    onClick={() => onRemoveFromCart(item.variantKey)}
                    className="ml-2 text-xs uppercase tracking-[0.1em] text-black/60 hover:text-[#D4AF37]"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}

            <div className="mt-8 border border-black/10 bg-white p-5 text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">Before Discount</p>
              <p className="text-xl text-black/45 line-through">${beforeDiscountTotal.toFixed(2)}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-black/50">Estimated Total</p>
              <p className="mt-2 text-3xl font-light">${cartTotal.toFixed(2)}</p>
              <Link
                to="/checkout"
                className="mt-5 inline-block bg-[#D4AF37] px-5 py-2 text-xs uppercase tracking-[0.18em] text-black"
              >
                Proceed to checkout
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function AppShell() {
  const { currentUser, isAuthenticated } = useAuth();
  const [products, setProducts] = useState(readStoredProducts);
  const [wishlistIds, setWishlistIds] = useState(readStoredWishlistIds);
  const [cartItems, setCartItems] = useState(readStoredCart);

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const favoriteIds = useMemo(() => new Set(wishlistIds), [wishlistIds]);

  const cartQtyById = useMemo(() => {
    return cartItems.reduce((acc, item) => {
      acc[item.id] = (acc[item.id] || 0) + item.qty;
      return acc;
    }, {});
  }, [cartItems]);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.qty, 0),
    [cartItems]
  );

  const wishlistProducts = useMemo(
    () => products.filter((product) => favoriteIds.has(product.id)),
    [products, favoriteIds]
  );

  const getCartQtyForProduct = useCallback(
    (productId) => cartItems.reduce((total, item) => (item.id === productId ? total + item.qty : total), 0),
    [cartItems]
  );

  const toggleFavorite = (product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        return prev.filter((id) => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  const addToCart = (product, options = {}) => {
    const selectedSize = options.selectedSize || product.sizes?.[0] || "Standard";
    const selectedColor = options.selectedColor || product.colors?.[0]?.name || "Default";
    const requestedQty = Number(options.qty) > 0 ? Number(options.qty) : 1;
    const inCartForProduct = getCartQtyForProduct(product.id);
    const available = Math.max(product.stock - inCartForProduct, 0);

    if (available <= 0) {
      return { ok: false, message: "This product is out of stock." };
    }

    const qtyToAdd = Math.min(requestedQty, available);
    const variantKey = `${product.id}-${selectedSize}-${selectedColor}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.variantKey === variantKey);
      if (!existing) {
        return [
          ...prev,
          {
            ...product,
            selectedSize,
            selectedColor,
            qty: qtyToAdd,
            variantKey,
          },
        ];
      }

      return prev.map((item) =>
        item.variantKey === variantKey ? { ...item, qty: item.qty + qtyToAdd } : item
      );
    });

    if (qtyToAdd < requestedQty) {
      return { ok: true, message: `Only ${qtyToAdd} pieces were added due to stock limits.` };
    }

    return { ok: true, message: "Added to cart." };
  };

  const decreaseQty = (variantKey) => {
    setCartItems((prev) => {
      const target = prev.find((item) => item.variantKey === variantKey);
      if (!target) {
        return prev;
      }
      if (target.qty <= 1) {
        return prev.filter((item) => item.variantKey !== variantKey);
      }
      return prev.map((item) =>
        item.variantKey === variantKey ? { ...item, qty: item.qty - 1 } : item
      );
    });
  };

  const removeFromCart = (variantKey) => {
    setCartItems((prev) => prev.filter((item) => item.variantKey !== variantKey));
  };

  const getSavedAddress = useCallback(() => {
    if (!currentUser?.id) {
      return null;
    }

    try {
      const raw = localStorage.getItem(`${ADDRESS_PREFIX}${currentUser.id}`);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [currentUser]);

  const validateCoupon = async (code, subtotalAfterDiscount) => {
    return api.coupons.validate({
      code,
      subtotal: subtotalAfterDiscount,
    });
  };

  const loadOrders = async () => {
    return api.orders.list();
  };

  const placeOrder = async ({ address, couponCode, totals }) => {
    if (!isAuthenticated || !currentUser) {
      return { ok: false, message: "Please sign in first." };
    }

    if (cartItems.length === 0) {
      return { ok: false, message: "Your cart is empty." };
    }

    const qtyByProduct = cartItems.reduce((acc, item) => {
      acc[item.id] = (acc[item.id] || 0) + item.qty;
      return acc;
    }, {});

    const hasStockIssue = products.some((product) => {
      const needed = qtyByProduct[product.id] || 0;
      return needed > product.stock;
    });

    if (hasStockIssue) {
      return { ok: false, message: "Some items exceeded available stock." };
    }

    const updatedProducts = products.map((product) => {
      const needed = qtyByProduct[product.id] || 0;
      return needed > 0 ? { ...product, stock: product.stock - needed } : product;
    });

    try {
      const orderPayload = {
        items: cartItems.map((item) => ({
          productId: item.id,
          name: item.name,
          image: item.image,
          qty: item.qty,
          priceBeforeDiscount: item.price,
          priceAfterDiscount: getDiscountedPrice(item),
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
        })),
        address,
        couponCode,
        subtotalBeforeDiscount: totals.subtotalBeforeDiscount,
        productsDiscount: totals.productsDiscount,
        couponDiscount: totals.couponDiscount,
        total: totals.finalTotal,
      };

      await api.orders.create(orderPayload);
  setProducts(updatedProducts);
  setCartItems([]);
      localStorage.setItem(`${ADDRESS_PREFIX}${currentUser.id}`, JSON.stringify(address));
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message || "Failed to place order." };
    }
  };

  return (
    <Router>
      <div className="relative overflow-x-hidden">
        <Navbar cartCount={cartCount} favoritesCount={wishlistIds.length} />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                products={products}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
                favoriteIds={favoriteIds}
                cartQtyById={cartQtyById}
              />
            }
          />
          <Route
            path="/shop"
            element={
              <ProductsPage
                title="Shop Collection"
                products={products}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
                favoriteIds={favoriteIds}
                cartQtyById={cartQtyById}
              />
            }
          />
          <Route
            path="/new"
            element={
              <ProductsPage
                title="New Arrivals"
                products={products.slice(0, 3)}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
                favoriteIds={favoriteIds}
                cartQtyById={cartQtyById}
              />
            }
          />
          <Route path="/journal" element={<PlaceholderPage title="Editorial Journal" />} />
          <Route path="/about" element={<PlaceholderPage title="About Mix & Match" />} />
          <Route path="/account" element={<AuthPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route
            path="/orders"
            element={<OrdersPage isAuthenticated={isAuthenticated} loadOrders={loadOrders} />}
          />
          <Route
            path="/wishlist"
            element={
              <WishlistPage
                wishlistProducts={wishlistProducts}
                onToggleFavorite={toggleFavorite}
                onAddToCart={addToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cartItems={cartItems}
                onAddToCart={addToCart}
                onDecreaseQty={decreaseQty}
                onRemoveFromCart={removeFromCart}
              />
            }
          />
          <Route
            path="/product/:productId"
            element={
              <ProductDetailsPage
                products={products}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
                favoriteIds={favoriteIds}
                getCartQtyForProduct={getCartQtyForProduct}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                cartItems={cartItems}
                isAuthenticated={isAuthenticated}
                currentUser={currentUser}
                onPlaceOrder={placeOrder}
                getSavedAddress={getSavedAddress}
                onValidateCoupon={validateCoupon}
              />
            }
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

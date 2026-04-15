import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function OrdersPage({ isAuthenticated, loadOrders }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function run() {
      setLoading(true);
      setError("");

      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      try {
        const result = await loadOrders();
        if (active) {
          setOrders(result.orders || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load orders.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    run();

    return () => {
      active = false;
    };
  }, [isAuthenticated, loadOrders]);

  if (!isAuthenticated) {
    return (
      <main className="min-h-[65vh] bg-[#F5F5F7] px-4 py-16 text-center">
        <h1 className="text-3xl font-light">Please sign in to view your orders</h1>
        <Link to="/account" className="mt-6 inline-block border border-black/20 px-5 py-2 text-sm">
          Go to Account
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-[#F5F5F7] px-4 py-16 text-[#000000] sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Order History</p>
        <h1 className="text-3xl font-light sm:text-4xl">My Orders</h1>

        {loading && <p className="mt-8 text-sm text-black/70">Loading orders...</p>}
        {error && <p className="mt-8 text-sm text-red-600">{error}</p>}

        {!loading && !error && orders.length === 0 && (
          <div className="mt-8 border border-black/10 bg-white p-10 text-center">
            <p className="text-black/70">No orders yet.</p>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="mt-8 space-y-5">
            {orders.map((order) => (
              <article key={order._id} className="border border-black/10 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-3">
                  <p className="text-sm text-black/60">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#8c6f13]">{order.status}</p>
                </div>

                <div className="mt-4 space-y-2">
                  {order.items.map((item, index) => (
                    <div key={`${order._id}-${index}`} className="text-sm text-black/75">
                      {item.name} - Qty {item.qty} - {item.selectedSize} - {item.selectedColor}
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-black/50">Before Discount</p>
                    <p>${Number(order.subtotalBeforeDiscount).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-black/50">Discounts</p>
                    <p>
                      - ${Number(order.productsDiscount + order.couponDiscount).toFixed(2)}
                      {order.couponCode ? ` (${order.couponCode})` : ""}
                    </p>
                  </div>
                  <div>
                    <p className="text-black/50">Total</p>
                    <p className="text-base">${Number(order.total).toFixed(2)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

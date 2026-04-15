import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getDiscountedPrice } from "../data/products";

const emptyAddress = {
  fullName: "",
  phone: "",
  country: "Egypt",
  city: "",
  area: "",
  street: "",
  building: "",
  notes: "",
};

export default function CheckoutPage({
  cartItems,
  isAuthenticated,
  currentUser,
  onPlaceOrder,
  getSavedAddress,
  onValidateCoupon,
}) {
  const navigate = useNavigate();
  const [address, setAddress] = useState(emptyAddress);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponInfo, setCouponInfo] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");

  useEffect(() => {
    const savedAddress = getSavedAddress();
    if (savedAddress) {
      setAddress((prev) => ({ ...prev, ...savedAddress }));
      return;
    }
    if (currentUser) {
      setAddress((prev) => ({ ...prev, fullName: currentUser.fullName }));
    }
  }, [currentUser, getSavedAddress]);

  const totals = useMemo(() => {
    const subtotalBeforeDiscount = cartItems.reduce((total, item) => total + item.price * item.qty, 0);
    const subtotalAfterDiscount = cartItems.reduce(
      (total, item) => total + getDiscountedPrice(item) * item.qty,
      0
    );
    const productsDiscount = subtotalBeforeDiscount - subtotalAfterDiscount;
    const couponDiscount = couponInfo?.discount || 0;
    const finalTotal = Math.max(subtotalAfterDiscount - couponDiscount, 0);
    return { subtotalBeforeDiscount, subtotalAfterDiscount, productsDiscount, couponDiscount, finalTotal };
  }, [cartItems, couponInfo]);

  const handleApplyCoupon = async () => {
    setCouponMessage("");
    setError("");

    if (!couponCode.trim()) {
      setCouponInfo(null);
      setCouponMessage("Enter coupon code first.");
      return;
    }

    try {
      const result = await onValidateCoupon(couponCode.trim(), totals.subtotalAfterDiscount);
      setCouponInfo(result);
      setCouponMessage(`Coupon ${result.code} applied (${result.percentOff}% off).`);
    } catch (err) {
      setCouponInfo(null);
      setCouponMessage(err.message || "Invalid coupon.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    setError("");

    if (!isAuthenticated) {
      setError("Please sign in first to place your order.");
      return;
    }

    const requiredFields = ["fullName", "phone", "city", "area", "street", "building"];
    const hasMissing = requiredFields.some((field) => !address[field].trim());

    if (hasMissing) {
      setError("Please fill all required shipping fields.");
      return;
    }

    const result = await onPlaceOrder({
      address,
      couponCode: couponInfo?.code || "",
      totals,
    });
    if (!result.ok) {
      setError(result.message);
      return;
    }

    setStatus("Order placed successfully. Thank you for shopping with Mix & Match.");
    navigate("/", { replace: true });
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-[65vh] bg-[#F5F5F7] px-4 py-16 text-[#000000] sm:px-6 lg:px-8">
        <section className="mx-auto max-w-3xl border border-black/10 bg-white p-10 text-center">
          <h1 className="text-3xl font-light">Your cart is empty</h1>
          <p className="mt-3 text-sm text-black/70">Add products first to proceed to checkout.</p>
          <Link
            to="/"
            className="mt-6 inline-block border border-black/20 px-5 py-2 text-xs uppercase tracking-[0.18em]"
          >
            Continue Shopping
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-[#F5F5F7] px-4 py-12 text-[#000000] sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="border border-black/10 bg-white p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Shipping Details</p>
          <h1 className="mt-2 text-3xl font-light">Checkout</h1>

          <form className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Full Name</span>
              <input
                type="text"
                value={address.fullName}
                onChange={(event) => setAddress((prev) => ({ ...prev, fullName: event.target.value }))}
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Phone</span>
              <input
                type="tel"
                value={address.phone}
                onChange={(event) => setAddress((prev) => ({ ...prev, phone: event.target.value }))}
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Country</span>
              <input
                type="text"
                value={address.country}
                onChange={(event) => setAddress((prev) => ({ ...prev, country: event.target.value }))}
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">City</span>
              <input
                type="text"
                value={address.city}
                onChange={(event) => setAddress((prev) => ({ ...prev, city: event.target.value }))}
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Area</span>
              <input
                type="text"
                value={address.area}
                onChange={(event) => setAddress((prev) => ({ ...prev, area: event.target.value }))}
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Street</span>
              <input
                type="text"
                value={address.street}
                onChange={(event) => setAddress((prev) => ({ ...prev, street: event.target.value }))}
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Building / Apartment</span>
              <input
                type="text"
                value={address.building}
                onChange={(event) => setAddress((prev) => ({ ...prev, building: event.target.value }))}
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Notes (Optional)</span>
              <textarea
                rows={3}
                value={address.notes}
                onChange={(event) => setAddress((prev) => ({ ...prev, notes: event.target.value }))}
                className="w-full resize-none border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
            </label>

            {error && <p className="sm:col-span-2 text-sm text-red-600">{error}</p>}
            {status && <p className="sm:col-span-2 text-sm text-green-700">{status}</p>}

            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-black/60">Coupon Code</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(event) => setCouponCode(event.target.value.toUpperCase())}
                  className="w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
                  placeholder="LUXE10"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="border border-black/20 px-4 py-3 text-xs uppercase tracking-[0.16em] hover:border-[#D4AF37]"
                >
                  Apply
                </button>
              </div>
              {couponMessage && <p className="mt-2 text-xs text-black/65">{couponMessage}</p>}
            </label>

            <button
              type="submit"
              className="sm:col-span-2 bg-black px-6 py-3 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-black/85"
            >
              Place Order
            </button>
          </form>
        </article>

        <article className="h-fit border border-black/10 bg-white p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Order Summary</p>
          <div className="mt-5 space-y-4">
            {cartItems.map((item) => (
              <div key={item.variantKey} className="border-b border-black/10 pb-3">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="mt-1 text-xs text-black/65">
                  Qty {item.qty} - {item.selectedSize} - {item.selectedColor}
                </p>
                <p className="mt-1 text-xs text-black/65">
                  ${getDiscountedPrice(item).toFixed(2)} each (before ${item.price.toFixed(2)})
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-black/70">Before Discount</span>
              <span>${totals.subtotalBeforeDiscount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-black/70">Products Discount</span>
              <span>- ${totals.productsDiscount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-black/70">Coupon Discount</span>
              <span>- ${totals.couponDiscount.toFixed(2)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-3 text-base">
              <span>Total</span>
              <span>${totals.finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

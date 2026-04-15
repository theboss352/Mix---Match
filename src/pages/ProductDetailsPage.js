import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { getDiscountedPrice } from "../data/products";

export default function ProductDetailsPage({
  products,
  onAddToCart,
  onToggleFavorite,
  favoriteIds,
  getCartQtyForProduct,
}) {
  const { productId } = useParams();
  const product = useMemo(
    () => products.find((item) => String(item.id) === String(productId)),
    [products, productId]
  );

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || "");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) {
    return (
      <main className="min-h-[60vh] bg-[#F5F5F7] px-4 py-16 text-center">
        <h1 className="text-3xl font-light text-black">Product not found</h1>
        <Link to="/" className="mt-6 inline-block border border-black/20 px-5 py-2 text-sm">
          Back to Home
        </Link>
      </main>
    );
  }

  const discountedPrice = getDiscountedPrice(product);
  const inCartForThisProduct = getCartQtyForProduct(product.id);
  const availableStock = Math.max(product.stock - inCartForThisProduct, 0);
  const isFavorite = favoriteIds.has(product.id);

  const handleAddToCart = () => {
    const result = onAddToCart(product, {
      qty,
      selectedSize,
      selectedColor,
    });

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    setMessage("Added to cart successfully.");
  };

  return (
    <main className="min-h-[70vh] bg-[#F5F5F7] px-4 py-12 text-[#000000] sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2">
        <article className="overflow-hidden border border-black/10 bg-white">
          <img src={product.image} alt={product.name} className="h-[520px] w-full object-cover" />
        </article>

        <article>
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">{product.category}</p>
          <h1 className="mt-2 text-4xl font-light sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-sm leading-relaxed text-black/70">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <p className="text-3xl font-light">${discountedPrice.toFixed(2)}</p>
            <p className="text-lg text-black/35 line-through">${product.price.toFixed(2)}</p>
            <span className="border border-[#D4AF37]/40 px-2 py-1 text-xs text-[#8c6f13]">
              -{product.discountPercent}%
            </span>
          </div>

          <p className="mt-4 text-sm text-black/70">Stock left: {availableStock} pieces</p>

          <div className="mt-7">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-black/60">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={[
                    "border px-4 py-2 text-xs uppercase tracking-[0.15em]",
                    selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-black/25 hover:border-[#D4AF37] hover:text-[#D4AF37]",
                  ].join(" ")}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-black/60">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  className={[
                    "inline-flex items-center gap-2 border px-3 py-2 text-xs",
                    selectedColor === color.name
                      ? "border-black bg-black text-white"
                      : "border-black/25 hover:border-[#D4AF37]",
                  ].join(" ")}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-black/30"
                    style={{ backgroundColor: color.hex }}
                  />
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-black/60">Quantity</p>
            <div className="inline-flex items-center border border-black/20">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(prev - 1, 1))}
                className="px-4 py-2 text-sm hover:text-[#D4AF37]"
              >
                -
              </button>
              <span className="min-w-10 text-center text-sm">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((prev) => Math.min(prev + 1, Math.max(availableStock, 1)))}
                className="px-4 py-2 text-sm hover:text-[#D4AF37]"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={availableStock === 0}
              className="inline-flex items-center gap-2 bg-black px-6 py-3 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:bg-black/30"
            >
              <ShoppingBag size={15} />
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(product)}
              className="inline-flex items-center gap-2 border border-black/20 px-6 py-3 text-xs uppercase tracking-[0.18em] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <Heart size={15} className={isFavorite ? "text-[#D4AF37]" : ""} />
              {isFavorite ? "Remove favorite" : "Add favorite"}
            </button>
            <Link
              to="/checkout"
              className="inline-flex items-center gap-2 bg-[#D4AF37] px-6 py-3 text-xs uppercase tracking-[0.18em] text-black transition hover:bg-[#c8a12d]"
            >
              Check out
            </Link>
          </div>

          {message && <p className="mt-4 text-sm text-black/70">{message}</p>}
        </article>
      </section>
    </main>
  );
}

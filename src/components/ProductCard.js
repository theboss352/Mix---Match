import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { getDiscountedPrice } from "../data/products";

export default function ProductCard({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false,
  cartQty = 0,
}) {
  const finalPrice = getDiscountedPrice(product);

  return (
    <article className="group overflow-hidden border border-black/10 bg-white">
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <button
          onClick={() => onToggleFavorite(product)}
          className={[
            "absolute right-3 top-3 rounded-full bg-white/90 p-2 transition",
            isFavorite ? "text-[#D4AF37]" : "text-black hover:text-[#D4AF37]",
          ].join(" ")}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={16} />
        </button>
      </div>

      <div className="space-y-3 p-5">
        <p className="text-xs uppercase tracking-[0.24em] text-[#D4AF37]">{product.category}</p>
        <Link to={`/product/${product.id}`} className="block text-lg font-light text-black hover:text-[#9e7f18]">
          {product.name}
        </Link>

        <div className="flex items-center justify-between pt-1">
          <div>
            <p className="text-sm text-black/80">${finalPrice.toFixed(2)}</p>
            <p className="text-xs text-black/35 line-through">${product.price.toFixed(2)}</p>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center gap-2 border border-black/20 px-4 py-2 text-xs uppercase tracking-[0.15em] text-black transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <ShoppingBag size={14} />
            Add
          </button>
        </div>
        {cartQty > 0 && <p className="text-xs text-black/55">In cart: {cartQty}</p>}
      </div>
    </article>
  );
}

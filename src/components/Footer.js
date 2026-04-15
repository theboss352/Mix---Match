import React from "react";
import { Instagram, Twitter, Facebook, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#F5F5F7] text-black">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-lg tracking-[0.2em]">
            MIX <span className="text-[#D4AF37]">&</span> MATCH
          </h3>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-black/70">
            Luxury essentials in fashion, accessories, and beauty. Curated for elevated everyday style.
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Navigate</p>
          <ul className="space-y-2 text-sm text-black/80">
            <li>Shop</li>
            <li>New Arrivals</li>
            <li>Journal</li>
            <li>About</li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Support</p>
          <ul className="space-y-2 text-sm text-black/80">
            <li>Shipping</li>
            <li>Returns</li>
            <li>Care Guide</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Insider Notes</p>
          <form className="flex items-center border border-black/20 bg-white px-3">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-black/40"
            />
            <button className="text-black transition hover:text-[#D4AF37]" aria-label="Submit email">
              <Send size={16} />
            </button>
          </form>

          <div className="mt-5 flex items-center gap-4">
            <button className="text-black/80 transition hover:text-[#D4AF37]" aria-label="Instagram">
              <Instagram size={16} />
            </button>
            <button className="text-black/80 transition hover:text-[#D4AF37]" aria-label="Twitter">
              <Twitter size={16} />
            </button>
            <button className="text-black/80 transition hover:text-[#D4AF37]" aria-label="Facebook">
              <Facebook size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-black/10 py-5 text-center text-xs tracking-[0.14em] text-black/60">
        (c) 2026 Mix & Match. All rights reserved.
      </div>
    </footer>
  );
}

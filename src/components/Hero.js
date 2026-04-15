import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[78vh] bg-[#000000] text-[#F5F5F7]">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury editorial fashion"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/20" />
        <div className="absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 border border-[#D4AF37]/50 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#D4AF37]">
            <Sparkles size={14} />
            New Season Editorial
          </p>

          <h1 className="text-4xl font-light leading-tight sm:text-6xl lg:text-7xl">
            Define Presence with
            <span className="block text-[#D4AF37]">Luxury Essentials</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F5F7]/80 sm:text-lg">
            Discover curated fashion, accessories, and beauty crafted for modern sophistication.
            Minimal lines, premium textures, timeless impact.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#D4AF37] px-6 py-3 text-sm uppercase tracking-[0.15em] text-black transition hover:bg-[#c8a12d]"
            >
              Shop Collection
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/journal"
              className="inline-flex items-center border border-[#F5F5F7]/40 px-6 py-3 text-sm uppercase tracking-[0.15em] text-[#F5F5F7] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Explore Editorial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

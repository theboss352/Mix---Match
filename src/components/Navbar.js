import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, Menu, X, Search, ShoppingBag, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { label: "Shop", to: "/shop" },
  { label: "New", to: "/new" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
];

export default function Navbar({ cartCount = 0, favoritesCount = 0 }) {
  const [open, setOpen] = useState(false);
  const { currentUser, isAuthenticated, logout } = useAuth();

  const accountTarget = isAuthenticated ? "/profile" : "/account";
  const accountLabel = isAuthenticated ? `@${currentUser.username}` : "Account";

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-black/35 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl tracking-[0.25em] text-[#F5F5F7]">
          MIX <span className="text-[#D4AF37]">&</span> MATCH
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  [
                    "text-sm uppercase tracking-[0.2em] transition",
                    isActive ? "text-[#D4AF37]" : "text-[#F5F5F7] hover:text-[#D4AF37]",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <button className="text-[#F5F5F7] transition hover:text-[#D4AF37]" aria-label="Search">
            <Search size={18} />
          </button>
          <NavLink
            to={accountTarget}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#F5F5F7] transition hover:text-[#D4AF37]"
            aria-label="Account"
          >
            <User size={18} />
            <span>{accountLabel}</span>
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to="/orders"
              className="text-xs uppercase tracking-[0.12em] text-[#F5F5F7] transition hover:text-[#D4AF37]"
            >
              Orders
            </NavLink>
          )}
          {isAuthenticated && (
            <button
              onClick={logout}
              className="text-xs uppercase tracking-[0.15em] text-[#F5F5F7] transition hover:text-[#D4AF37]"
            >
              Logout
            </button>
          )}
          <NavLink
            to="/wishlist"
            className="relative text-[#F5F5F7] transition hover:text-[#D4AF37]"
            aria-label="Wishlist"
          >
            <Heart size={18} />
            {favoritesCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] text-black">
                {favoritesCount}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/cart"
            className="relative text-[#F5F5F7] transition hover:text-[#D4AF37]"
            aria-label="Cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] text-black">
                {cartCount}
              </span>
            )}
          </NavLink>
        </div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="text-[#F5F5F7] md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/15 bg-black/90 px-4 py-4 md:hidden">
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block py-1 text-sm uppercase tracking-[0.2em] text-[#F5F5F7] transition hover:text-[#D4AF37]"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-4 border-t border-white/15 pt-4">
            <button className="text-[#F5F5F7] transition hover:text-[#D4AF37]" aria-label="Search">
              <Search size={18} />
            </button>
            <NavLink
              to={accountTarget}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#F5F5F7] transition hover:text-[#D4AF37]"
              aria-label="Account"
            >
              <User size={18} />
              <span>{accountLabel}</span>
            </NavLink>
            {isAuthenticated && (
              <NavLink
                to="/orders"
                onClick={() => setOpen(false)}
                className="text-xs uppercase tracking-[0.12em] text-[#F5F5F7] transition hover:text-[#D4AF37]"
              >
                Orders
              </NavLink>
            )}
            {isAuthenticated && (
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="text-xs uppercase tracking-[0.15em] text-[#F5F5F7] transition hover:text-[#D4AF37]"
              >
                Logout
              </button>
            )}
            <NavLink
              to="/wishlist"
              onClick={() => setOpen(false)}
              className="relative text-[#F5F5F7] transition hover:text-[#D4AF37]"
              aria-label="Wishlist"
            >
              <Heart size={18} />
              {favoritesCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] text-black">
                  {favoritesCount}
                </span>
              )}
            </NavLink>
            <NavLink
              to="/cart"
              onClick={() => setOpen(false)}
              className="relative text-[#F5F5F7] transition hover:text-[#D4AF37]"
              aria-label="Cart"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] text-black">
                  {cartCount}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}

export const initialProducts = [
  {
    id: 1,
    name: "Silk Contour Blazer",
    category: "Clothing",
    price: 249,
    discountPercent: 18,
    stock: 14,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Midnight Black", hex: "#000000" },
      { name: "Champagne", hex: "#E8D7A7" },
    ],
    description:
      "Structured silk blend blazer with a fluid drape and sharp shoulders for an editorial silhouette.",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Auric Leather Tote",
    category: "Accessories",
    price: 189,
    discountPercent: 12,
    stock: 20,
    sizes: ["One Size"],
    colors: [
      { name: "Obsidian", hex: "#111111" },
      { name: "Sand Gold", hex: "#C2A86D" },
    ],
    description:
      "Premium full-grain leather tote with magnetic closure and internal suede compartments.",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Velvet Matte Lip Kit",
    category: "Makeup",
    price: 58,
    discountPercent: 10,
    stock: 35,
    sizes: ["Standard"],
    colors: [
      { name: "Ruby Noir", hex: "#7A1C2F" },
      { name: "Desert Rose", hex: "#C0757D" },
    ],
    description:
      "Ultra-rich matte lip duo with precision liner and long-wear velvet texture.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Tailored Wide-Leg Trousers",
    category: "Clothing",
    price: 139,
    discountPercent: 15,
    stock: 18,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Graphite", hex: "#3E3E3E" },
      { name: "Ivory", hex: "#F3EFE6" },
    ],
    description:
      "High-rise tailored trousers with elongated drape and refined stitched pleats.",
    image:
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Monogram Chain Bracelet",
    category: "Accessories",
    price: 92,
    discountPercent: 8,
    stock: 26,
    sizes: ["16 cm", "18 cm", "20 cm"],
    colors: [
      { name: "Gold", hex: "#D4AF37" },
      { name: "Silver", hex: "#BFC5CE" },
    ],
    description:
      "Minimal chain bracelet with engraved monogram clasp and polished premium finish.",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Luminous Skin Veil",
    category: "Makeup",
    price: 74,
    discountPercent: 14,
    stock: 28,
    sizes: ["30 ml", "50 ml"],
    colors: [
      { name: "Porcelain", hex: "#F9E5D3" },
      { name: "Honey", hex: "#C1875A" },
    ],
    description:
      "Radiant complexion veil with soft-focus finish, hydration complex, and buildable coverage.",
    image:
      "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=900&q=80",
  },
];

export function getDiscountedPrice(product) {
  return Number((product.price * (1 - product.discountPercent / 100)).toFixed(2));
}

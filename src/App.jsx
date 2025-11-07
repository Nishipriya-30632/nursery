import React, { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Landing from "./components/Landing.jsx";
import ProductsPage from "./components/ProductsPage.jsx";
import CartPage from "./components/CartPage.jsx";

const SAMPLE_PRODUCTS = [
  { id: "p1", name: "Fiddle Leaf Fig", price: 45, category: "Foliage", img: "https://images.unsplash.com/photo-1524594154905-5d8b2f8f7d9c?auto=format&fit=crop&w=800&q=60" },
  { id: "p2", name: "Snake Plant", price: 18.5, category: "Easy Care", img: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=800&q=60" },
  { id: "p3", name: "Monstera Deliciosa", price: 34, category: "Foliage", img: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=60" },
  { id: "p4", name: "ZZ Plant", price: 22, category: "Easy Care", img: "https://images.unsplash.com/photo-1603575448363-43a39c3f0c92?auto=format&fit=crop&w=800&q=60" },
  { id: "p5", name: "Peace Lily", price: 27.5, category: "Flowering", img: "https://images.unsplash.com/photo-1524594189663-6d8a0b7a1c88?auto=format&fit=crop&w=800&q=60" },
  { id: "p6", name: "Pothos (Golden)", price: 12, category: "Trailing", img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=60" },
  { id: "p7", name: "String of Pearls", price: 16, category: "Trailing", img: "https://images.unsplash.com/photo-1583001257766-7fb75a2c8a4b?auto=format&fit=crop&w=800&q=60" }
];

export default function App() {
  const [page, setPage] = useState("landing");
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("paradise_cart_v1");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("paradise_cart_v1", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev[product.id];
      return { ...prev, [product.id]: { product, qty: existing ? existing.qty + 1 : 1 } };
    });
  };

  const updateQty = (id, qty) => {
    setCart((prev) => {
      if (qty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...prev[id], qty } };
    });
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const { [id]: _, ...rest } = prev;
      return rest;
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b.qty, 0);

  return (
    <>
      <Header cartCount={totalItems} onNavigate={setPage} currentPage={page} />
      {page === "landing" && <Landing onStart={() => setPage("products")} />}
      {page === "products" && <ProductsPage products={SAMPLE_PRODUCTS} onAddToCart={addToCart} />}
      {page === "cart" && (
        <CartPage cart={cart} onUpdateQuantity={updateQty} onRemove={removeItem} onContinue={() => setPage("products")} />
      )}
      <footer>© {new Date().getFullYear()} Paradise Nursery</footer>
    </>
  );
}

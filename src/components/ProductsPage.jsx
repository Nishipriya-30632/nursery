import React from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductsPage({ products, onAddToCart }) {
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <div className="container">
      <h2>Plants for Sale</h2>
      {categories.map((cat) => (
        <div key={cat}>
          <h3>{cat}</h3>
          <div className="grid">
            {products.filter((p) => p.category === cat).map((p) => (
              <ProductCard key={p.id} product={p} onAdd={onAddToCart} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

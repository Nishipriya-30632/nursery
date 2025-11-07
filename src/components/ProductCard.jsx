import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.img} alt={product.name} />
      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.category}</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <strong>${product.price.toFixed(2)}</strong>
          <button className="primary" onClick={() => onAdd(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

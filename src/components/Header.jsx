import React from "react";

export default function Header({ cartCount, onNavigate, currentPage }) {
  return (
    <header>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Paradise Nursery</h1>
        <nav>
          {currentPage !== "landing" && <button onClick={() => onNavigate("landing")}>Home</button>}
          {currentPage !== "products" && <button onClick={() => onNavigate("products")}>Products</button>}
          {currentPage !== "cart" && (
            <button onClick={() => onNavigate("cart")}>Cart ({cartCount})</button>
          )}
        </nav>
      </div>
    </header>
  );
}

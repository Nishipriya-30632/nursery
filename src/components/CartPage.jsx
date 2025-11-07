import React from "react";

export default function CartPage({ cart, onUpdateQuantity, onRemove, onContinue }) {
  const items = Object.values(cart);
  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}
      {items.map(({ product, qty }) => (
        <div key={product.id} className="cart-item">
          <img src={product.img} alt={product.name} />
          <div style={{ flex: 1 }}>
            <h4>{product.name}</h4>
            <p>${product.price.toFixed(2)} each</p>
            <div>
              <button onClick={() => onUpdateQuantity(product.id, qty - 1)} disabled={qty <= 1}>-</button>
              <span style={{ margin: "0 10px" }}>{qty}</span>
              <button onClick={() => onUpdateQuantity(product.id, qty + 1)}>+</button>
              <button style={{ marginLeft: "10px", color: "red" }} onClick={() => onRemove(product.id)}>
                Delete
              </button>
            </div>
          </div>
          <strong>${(product.price * qty).toFixed(2)}</strong>
        </div>
      ))}
      {items.length > 0 && (
        <div className="cart-footer">
          <button onClick={onContinue}>Continue Shopping</button>
          <button className="primary">Checkout</button>
        </div>
      )}
      {items.length > 0 && <p>Total: ${total.toFixed(2)}</p>}
    </div>
  );
}

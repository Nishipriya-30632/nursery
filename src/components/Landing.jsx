import React from "react";

export default function Landing({ onStart }) {
  return (
    <section className="landing">
      <div className="landing-content">
        <h2>Paradise Nursery</h2>
        <p>
          Welcome to Paradise Nursery — your one-stop shop for healthy, beautiful houseplants that bring
          life and freshness to your home.
        </p>
        <button className="primary" onClick={onStart}>Get Started</button>
      </div>
    </section>
  );
}

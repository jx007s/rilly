import React from 'react';

export default function ProductCard({ product }) {
  return (
    <article className="card product-card">
      <div className="product-top">
        <span className="code-tag">CODE {product.code}</span>
        <span className="cat-tag">{product.category}</span>
      </div>
      <h3>{product.name}</h3>
      <p className="eng-sub">{product.engName}</p>
      <ul className="point-list">
        {product.points.map((pt) => (
          <li key={pt}>✓ {pt}</li>
        ))}
      </ul>
    </article>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';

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
      <Link
        to="/contact"
        state={{ defaultType: '제품 문의', defaultSubject: `[${product.code}] ${product.name} 문의` }}
        className="btn btn-outline btn-sm"
      >
        제품 문의하기
      </Link>
    </article>
  );
}
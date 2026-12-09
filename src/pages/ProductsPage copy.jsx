import React, { useState } from 'react';
import { CATEGORIES, PRODUCTS, SIZE_GUIDE, TECH_FEATURES } from '../data/siteData';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const filteredProducts =
    selectedCategory === '전체'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="section">
      <div className="container">
        <div className="page-header">
          <h1>제품소개 및 핵심 기술</h1>
          <p>부위별 전문 보호대·보조기 라인업(200~1100)과 체형별 사이즈 안내</p>
        </div>

        <div className="filter-bar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-3 mb-48">
          {filteredProducts.map((product) => (
            <ProductCard key={product.code} product={product} />
          ))}
        </div>

        <h2 className="mb-16">핵심 기술 및 차별화</h2>
        <div className="grid-4 mb-48">
          {TECH_FEATURES.map((tech) => (
            <div className="card" key={tech.title}>
              <h3>{tech.title}</h3>
              <p>{tech.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="mb-16">사이즈 안내 (S ~ 3XL)</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>사이즈</th>
                <th>권장 연령대</th>
                <th>체형 기준</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_GUIDE.map((row) => (
                <tr key={row.size}>
                  <td><strong>{row.size}</strong></td>
                  <td>{row.age}</td>
                  <td>{row.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
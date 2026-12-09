import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO, KEY_METRICS, PAGE_IMAGES, PRODUCTS, TECH_FEATURES } from '../data/siteData';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 6);

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="pill">{BRAND_INFO.origin} · {BRAND_INFO.foundedNote}</span>
            <h1>40년 기술력으로 완성한<br />프리미엄 관절 보호대, {BRAND_INFO.name}</h1>
            <p className="hero-desc">
              대한민국 대통령상 수상 기업인이 개발한 인체공학적 보호대·보조기 라인업.
              {BRAND_INFO.ageRange}하며 일상부터 스포츠, 재활까지 든든하게 지지합니다.
            </p>
            <div className="btn-group">
              <Link to="/products" className="btn btn-primary">제품 라인업 보기</Link>
              <Link to="/company" className="btn btn-secondary">회사소개 보기</Link>
            </div>
          </div>
          <div className="hero-card">
            <h3>{BRAND_INFO.ceo}</h3>
            <p>건강한 삶을 위한 동반자, {BRAND_INFO.engName}</p>
            <ul>
              <li>• 연락처: {BRAND_INFO.phone}</li>
              <li>• 이메일: {BRAND_INFO.email}</li>
              <li>• 주소: {BRAND_INFO.address}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="metrics-grid">
            {KEY_METRICS.map((m) => (
              <div className="card metric-card" key={m.label}>
                <span className="metric-label">{m.label}</span>
                <strong className="metric-value">{m.value}</strong>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>브랜드 포스터 및 구성 목차</h2>
              <p>닥터 서포트 주요 현황과 섹션별 안내 자료</p>
            </div>
          </div>
          <div className="grid-2">
            <div className="card visual-card">
              <img src={PAGE_IMAGES.mainPoster} alt="닥터 서포트 메인 브랜드 포스터" className="sheet-img" />
            </div>
            <div className="card visual-card">
              <img src={PAGE_IMAGES.toc} alt="닥터 서포트 전체 목차 안내" className="sheet-img" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>주요 부위별 보호대 라인업</h2>
              <p>코드 200번대부터 1100번대까지 부위별 맞춤 설계</p>
            </div>
            <Link to="/products" className="btn btn-outline btn-sm">전체 10종 보기 →</Link>
          </div>
          <div className="grid-3">
            {featuredProducts.map((item) => (
              <ProductCard key={item.code} product={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>핵심 기술 경쟁력</h2>
              <p>일반 평면·저가 원단 보호대와 차별화된 착용감과 지지력</p>
            </div>
            <Link to="/products" className="btn btn-outline btn-sm">기술 상세 보기 →</Link>
          </div>
          <div className="grid-4">
            {TECH_FEATURES.map((tech) => (
              <div className="card" key={tech.title}>
                <h3>{tech.title}</h3>
                <p>{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
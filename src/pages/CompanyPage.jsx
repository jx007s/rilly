import React from 'react';
import { BRAND_INFO, KEY_METRICS, PAGE_IMAGES } from '../data/siteData';

export default function CompanyPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="page-header">
          <h1>회사소개</h1>
          <p>40년 기술력과 신뢰를 바탕으로 건강한 일상을 만드는 {BRAND_INFO.name}</p>
        </div>

        <div className="grid-2 mb-32">
          <div className="card">
            <h2>대표 인사말</h2>
            <p>
              안녕하십니까. {BRAND_INFO.name}는 지난 40년간 보호대·보조기 분야에 전념하며
              보다 편안하고 안정적인 제품을 만들기 위해 연구와 개발을 이어왔습니다.
            </p>
            <p>
              정부 포상과 특허·지식재산권 축적을 바탕으로 국내외 고객과 파트너에게
              신뢰받는 브랜드로 성장해 나가겠습니다.
            </p>
            <p className="sign"><strong>{BRAND_INFO.ceo}</strong></p>
          </div>

          <div className="card">
            <h2>회사 개요</h2>
            <dl className="info-list">
              <div><dt>회사명</dt><dd>{BRAND_INFO.name} ({BRAND_INFO.engName})</dd></div>
              <div><dt>대표이사</dt><dd>{BRAND_INFO.ceo}</dd></div>
              <div><dt>연혁·경험</dt><dd>{BRAND_INFO.foundedNote}</dd></div>
              <div><dt>주요 품목</dt><dd>팔꿈치·무릎·발목·손목·늑골·허리·목·꼬리뼈 보호대 및 보조기</dd></div>
              <div><dt>소재지</dt><dd>{BRAND_INFO.address}</dd></div>
              <div><dt>비전·목표</dt><dd>건강한 삶을 위한 보호대 전문기업 · 글로벌 시장 도약</dd></div>
            </dl>
          </div>
        </div>

        <h2 className="mb-16">수상 · 지식재산권 · 사회적 가치</h2>
        <div className="metrics-grid mb-32">
          {KEY_METRICS.map((item) => (
            <div className="card metric-card" key={item.label}>
              <span className="metric-label">{item.label}</span>
              <strong className="metric-value">{item.value}</strong>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid-2">
          <div className="card visual-card">
            <img src={PAGE_IMAGES.company} alt="회사 소개 및 대표 인사말 자료" className="sheet-img" />
          </div>
          <div className="card visual-card">
            <img src={PAGE_IMAGES.awards} alt="수상 내역, 특허 219건 및 사회공헌 자료" className="sheet-img" />
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { BRAND_INFO, FAQS } from '../data/siteData';

export default function ContactPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="page-header">
          <h1>안내 및 연락처</h1>
          <p>제품 상담, OEM·해외 수출, 제휴 및 투자 관련 공식 연락처와 자주 묻는 질문입니다.</p>
        </div>

        <div className="grid-2 mb-48">
          <div className="card">
            <h2>연락처 및 본사 위치</h2>
            <dl className="info-list">
              <div><dt>회사명</dt><dd>{BRAND_INFO.name} ({BRAND_INFO.engName})</dd></div>
              <div><dt>대표이사</dt><dd>{BRAND_INFO.ceo}</dd></div>
              <div><dt>대표전화</dt><dd>{BRAND_INFO.phone}</dd></div>
              <div><dt>이메일</dt><dd>{BRAND_INFO.email}</dd></div>
              <div><dt>홈페이지</dt><dd>{BRAND_INFO.website}</dd></div>
              <div><dt>주소</dt><dd>{BRAND_INFO.address}</dd></div>
            </dl>
          </div>

          <div className="card">
            <h2>자주 묻는 질문 (FAQ)</h2>
            <div className="faq-list">
              {FAQS.map((f) => (
                <div key={f.q} className="faq-item">
                  <strong>Q. {f.q}</strong>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
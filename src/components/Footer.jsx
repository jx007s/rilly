import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>{BRAND_INFO.name} ({BRAND_INFO.engName})</h3>
          <p>대표이사: {BRAND_INFO.ceo} · {BRAND_INFO.origin}</p>
          <p>{BRAND_INFO.address}</p>
          <p>전화: {BRAND_INFO.phone} · 이메일: {BRAND_INFO.email}</p>
        </div>

        <div className="footer-links">
          <h4>바로가기</h4>
          <Link to="/company">회사소개</Link>
          <Link to="/products">제품소개 (200~1100)</Link>
          <Link to="/business">사업·글로벌</Link>
          <Link to="/ir">투자·제휴</Link>
          <Link to="/contact">문의하기</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} {BRAND_INFO.engName}. All rights reserved.</span>
          <span>{BRAND_INFO.ageRange}</span>
        </div>
      </div>
    </footer>
  );
}
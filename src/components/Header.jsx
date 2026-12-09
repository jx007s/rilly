import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { BRAND_INFO } from '../data/siteData';

const NAV_ITEMS = [
  { to: '/', label: '홈', end: true },
  { to: '/company', label: '회사소개' },
  { to: '/products', label: '제품소개' },
  { to: '/business', label: '사업·글로벌' },
  { to: '/ir', label: '투자·제휴' },
  { to: '/contact', label: '문의하기' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo">
          <span className="brand-badge">+</span>
          <div>
            <strong>{BRAND_INFO.name}</strong>
            <small>{BRAND_INFO.engName}</small>
          </div>
        </Link>

        <nav className="main-nav" aria-label="주요 메뉴">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="btn btn-primary btn-sm">
          견적·제휴 문의
        </Link>
      </div>
    </header>
  );
}
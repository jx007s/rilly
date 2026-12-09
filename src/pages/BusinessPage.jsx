import React from 'react';
import { Link } from 'react-router-dom';
import { PAGE_IMAGES } from '../data/siteData';

const BUSINESS_MODELS = [
  { title: '보호대·보조기 제품 판매', desc: '부위별 라인업 중심의 B2C 및 병원·스포츠·유통 채널 공급' },
  { title: 'OEM 생산 공급', desc: '40년 제조 노하우와 설계 기반의 국내외 OEM 생산 전개' },
  { title: '글로벌 수출 및 파트너십', desc: '해외 바이어 상담 및 수출 시장 확대, 유통·제휴 네트워크 구축' },
  { title: '온·오프라인 통합 마케팅', desc: '공식 홈페이지, SNS·영상 콘텐츠, 대리점·전시회·박람회 연계' },
];

export default function BusinessPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="page-header">
          <h1>사업 전략 및 글로벌 진출</h1>
          <p>국내 기반을 넘어 해외 시장과 파트너십으로 확장하는 비즈니스 모델</p>
        </div>

        <div className="grid-2 mb-40">
          {BUSINESS_MODELS.map((item) => (
            <div className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid-2 mb-40">
          <div className="card visual-card">
            <img src={PAGE_IMAGES.strategy} alt="사업 전략 및 글로벌 진출 자료" className="sheet-img" />
          </div>
          <div className="card visual-card">
            <img src={PAGE_IMAGES.marketing} alt="온·오프라인 마케팅 전략 자료" className="sheet-img" />
          </div>
        </div>

        <div className="callout-box">
          <div>
            <h2>글로벌 수출 · OEM · 대리점 제휴 안내</h2>
            <p>해외 수출, OEM 생산, 병원·스포츠센터·유통 파트너십 연락처는 안내 페이지에서 확인하실 수 있습니다.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">연락처 안내 보기</Link>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';
import { ROADMAP_STAGES } from '../data/siteData';

export default function IrPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="page-header">
          <h1>투자 및 제휴 안내</h1>
          <p>단계별 성장 로드맵과 전략적 협력·투자 검토 안내</p>
        </div>

        <div className="grid-3 mb-40">
          {ROADMAP_STAGES.map((r) => (
            <div className="card" key={r.stage}>
              <h3>{r.stage}</h3>
              <ul className="point-list">
                {r.items.map((txt) => (
                  <li key={txt}>• {txt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="card ir-notice">
          <h3>상세 투자 제안서 및 재무·인증 자료 요청</h3>
          <p>
            상세 IR 자료, 특허·인증 증빙, 전략적 투자 및 제휴 조건은 검토 절차를 거쳐 별도로 안내해 드립니다.
          </p>
          <Link
            to="/contact"
            state={{ defaultType: '투자·IR 문의', defaultSubject: '투자 제안 및 상세 자료 요청' }}
            className="btn btn-primary"
          >
            투자·IR 자료 문의
          </Link>
        </div>
      </div>
    </div>
  );
}
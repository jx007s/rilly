import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_INFO, FAQS } from '../data/siteData';

const INQUIRY_TYPES = ['제품 문의', 'OEM·수출·제휴 문의', '투자·IR 문의', '기타 문의'];

export default function ContactPage() {
  const location = useLocation();
  const initialState = location.state || {};

  const [form, setForm] = useState({
    type: initialState.defaultType || '제품 문의',
    name: '',
    company: '',
    phone: '',
    email: '',
    subject: initialState.defaultSubject || '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section">
      <div className="container">
        <div className="page-header">
          <h1>문의하기</h1>
          <p>제품 상담, OEM·해외 수출, 제휴 및 투자 관련 문의를 남겨주세요.</p>
        </div>

        <div className="grid-2 mb-48">
          <form className="card form-card" onSubmit={handleSubmit}>
            <h2>온라인 문의 접수</h2>

            <label>
              문의 유형
              <select name="type" value={form.type} onChange={handleChange}>
                {INQUIRY_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>

            <label>
              이름 / 담당자명 *
              <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="홍길동" />
            </label>

            <label>
              회사명 / 기관명
              <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="선택 입력" />
            </label>

            <label>
              연락처 *
              <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="010-0000-0000" />
            </label>

            <label>
              이메일 *
              <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="example@domain.com" />
            </label>

            <label>
              제목 *
              <input type="text" name="subject" required value={form.subject} onChange={handleChange} placeholder="문의 제목을 입력하세요" />
            </label>

            <label>
              문의 내용 *
              <textarea name="message" rows="4" required value={form.message} onChange={handleChange} placeholder="제품 코드, 수량, 희망 일정 등을 적어주세요" />
            </label>

            <button type="submit" className="btn btn-primary">문의 내용 확인하기</button>

            {submitted && (
              <div className="notice-box">
                입력하신 문의 내용이 확인되었습니다. 실제 이메일·DB 자동 발송을 연결하려면{' '}
                <strong>{BRAND_INFO.email}</strong> 또는 <strong>{BRAND_INFO.phone}</strong>으로 직접 연락하시거나
                폼 전송 API(Web3Forms / Cloudflare Worker)를 연동해 주세요.
              </div>
            )}
          </form>

          <div className="stack-col">
            <div className="card">
              <h2>연락처 및 본사 위치</h2>
              <dl className="info-list">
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
    </div>
  );
}
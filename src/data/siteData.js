export const BRAND_INFO = {
  name: '닥터 서포트',
  engName: 'DR. SUPPORT',
  ceo: '유영호 대표이사',
  phone: '010-8518-6395',
  email: 'drsupport@naver.com',
  website: 'www.drsupport.co.kr',
  address: '부산시 사하구 장림로 50 지원시티 1206호',
  foundedNote: '1980년 보호대 사업 시작 · 40년 기술력',
  ageRange: '남녀노소 10세~100세 사용 가능',
  origin: 'MADE IN KOREA',
};

export const PAGE_IMAGES = {
  mainPoster: '/images/01-main-poster.jpg',
  toc: '/images/11-toc.webp',
  company: '/images/21-company.jpg',
  awards: '/images/31-awards.jpg',
  tech: '/images/41-tech.jpg',
  lineup: '/images/51-lineup.jpg',
  strategy: '/images/61-strategy.jpg',
  marketing: '/images/71-marketing.jpg',
  finance: '/images/81-finance.jpg',
};

export const KEY_METRICS = [
  { label: '정부 포상', value: '대통령상 1회 · 장관상 20회', desc: '기술력과 산업 공로 인정' },
  { label: '지식재산권', value: '총 219건 등록', desc: '독자적 설계 및 구조 기술 보유' },
  { label: '사회공헌 기부', value: '누적 약 50억 원', desc: '세무서 등록 기부금 약 35억 원' },
  { label: '사용 연령대', value: '10세 ~ 100세', desc: '일상·스포츠·재활 전 세대 대응' },
];

export const CATEGORIES = ['전체', '상지 보호대', '하지 보호대', '척추·체간 보호대/보조기'];

export const PRODUCTS = [
  {
    code: '200',
    name: '팔꿈치 보호대',
    engName: 'ELBOW SUPPORT',
    category: '상지 보호대',
    points: ['압박 & 지지', '관절 안정화', '통증 완화 도움'],
  },
  {
    code: '300',
    name: '무릎 보호대',
    engName: 'KNEE SUPPORT',
    category: '하지 보호대',
    points: ['무릎 안정화', '충격 흡수', '활동성 향상'],
  },
  {
    code: '400',
    name: '발목 보호대',
    engName: 'ANKLE SUPPORT',
    category: '하지 보호대',
    points: ['발목 고정', '염좌 예방', '균형 & 안정'],
  },
  {
    code: '501',
    name: '손목 보호대',
    engName: 'WRIST SUPPORT',
    category: '상지 보호대',
    points: ['손목 지지', '통증 완화', '일상 사용 편리'],
  },
  {
    code: '600',
    name: '늑골 보호대',
    engName: 'RIB SUPPORT',
    category: '척추·체간 보호대/보조기',
    points: ['늑골 보호', '가슴 압박 완화', '호흡 편안함'],
  },
  {
    code: '700',
    name: '허리 보호대 (요추 지지)',
    engName: 'LUMBAR SUPPORT',
    category: '척추·체간 보호대/보조기',
    points: ['요추 안정화', '허리 지지', '올바른 자세 유지'],
  },
  {
    code: '800',
    name: '목 보호대 (경추 지지)',
    engName: 'CERVICAL SUPPORT',
    category: '척추·체간 보호대/보조기',
    points: ['경추 안정화', '목 통증 완화', '자세 교정 도움'],
  },
  {
    code: '900',
    name: '허리 보조기 (LSO)',
    engName: 'LUMBAR SACRAL ORTHOSIS',
    category: '척추·체간 보호대/보조기',
    points: ['허리 강력 지지', '척추 안정화', '재활 & 회복 지원'],
  },
  {
    code: '1000',
    name: '흉·요추 보조기 (TLSO)',
    engName: 'THORACO LUMBAR ORTHOSIS',
    category: '척추·체간 보호대/보조기',
    points: ['흉·요추 지지', '척추 안정화', '재활 & 보호 강화'],
  },
  {
    code: '1100',
    name: '꼬리뼈 보호대',
    engName: 'COCCYX SUPPORT',
    category: '척추·체간 보호대/보조기',
    points: ['꼬리뼈 보호', '통증 완화', '장시간 좌식 편안'],
  },
];

export const SIZE_GUIDE = [
  { size: 'S', age: '10세~20대', body: '소형 체형' },
  { size: 'M', age: '20~40대', body: '보통 체형' },
  { size: 'L', age: '40~60대', body: '중형 체형' },
  { size: 'XL', age: '60~80대', body: '대형 체형' },
  { size: '2XL', age: '80대~90대', body: '특대형 체형' },
  { size: '3XL', age: '90대~100세', body: '초특대형 체형' },
];

export const TECH_FEATURES = [
  { title: '4D 입체 설계', desc: '인체 곡선에 맞춘 입체 구조로 최적의 지지력과 착용감 제공' },
  { title: '고탄력 프리미엄 원단', desc: '우수한 신축성과 복원력, 내구성 및 피부 친화적 감촉' },
  { title: '통기성 3D 메쉬', desc: '땀과 열을 빠르게 배출해 장시간 착용에도 쾌적함 유지' },
  { title: '안정 지지 구조', desc: '관절과 근육의 흔들림을 최소화하고 일상·스포츠 활동 보호' },
];

export const ROADMAP_STAGES = [
  {
    stage: '1단계 기반 구축 (1년)',
    items: ['생산 체계 및 유통망 구축', '브랜드 인지도 강화', '핵심 라인업 안정화'],
  },
  {
    stage: '2단계 성장 확대 (2년)',
    items: ['국내 온·오프라인 시장 확대', '해외 수출 본격화', '매출 및 수익 성장'],
  },
  {
    stage: '3단계 안정적 수익화 (3년 이후)',
    items: ['글로벌 브랜드 입지 확립', '지속적인 매출 성장', '수익성 극대화'],
  },
];

export const FAQS = [
  {
    q: '어떤 연령대까지 사용할 수 있나요?',
    a: 'S(10세~20대)부터 3XL(90대~100세)까지 체형과 연령대에 맞춘 사이즈 라인업을 갖추고 있습니다.',
  },
  {
    q: 'OEM 생산 및 해외 수출·바이어 상담도 가능한가요?',
    a: '네, 국내외 유통 확대 및 OEM 생산 공급, 글로벌 수출·파트너십 문의를 받고 있습니다.',
  },
  {
    q: '상담 및 자료 요청은 어떻게 하나요?',
    a: '대표 연락처(010-8518-6395) 또는 이메일(drsupport@naver.com)을 통해 직접 연락하실 수 있습니다.',
  },
];
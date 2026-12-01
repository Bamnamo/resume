export type LobbySection = 'PROJECTS' | 'ABOUT ME' | 'TECH STACK' | 'EXPERIENCE' | 'CONTACT';

export interface CoreStat {
  id: string;
  label: string;
  value: string;
  unit?: string;
  context: string;
  accent: 'orange' | 'cyan';
}

export interface HeroAbility {
  id: string;
  keybind: string;
  roleType: 'PRIMARY' | 'SECONDARY' | 'ABILITY' | 'ULTIMATE' | 'PASSIVE';
  name: string;
  category: string;
  proficiency: string;
  tags: string[];
  summary: string;
  highlights: string[];
  accent: 'orange' | 'cyan';
}

export interface SkillGroup {
  id: string;
  title: string;
  roleTag: string;
  items: {
    name: string;
    detail: string;
    badge?: string;
  }[];
}

export interface ProjectHighlight {
  id: string;
  tag: string;
  title: string;
  shortTitle: string;
  period: string;
  company: string;
  stack: string[];
  role: string;
  metrics: string[];
  heroMetric: string;
  summary: string;
  bullets: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  department: string;
  period: string;
  durationBadge: string;
  meta: string;
  summary: string;
  responsibilities: string[];
  projects?: ProjectHighlight[];
}

export interface PersonalProject {
  id: string;
  title: string;
  period: string;
  scope: string;
  stack: string[];
  url?: string;
  summary: string;
  details: string[];
}

export interface TroubleshootingItem {
  id: string;
  category: string;
  title: string;
  metricBadge: string;
  context: string;
  problem: string;
  rootCause: string;
  solution: string[];
  outcome: string;
  tags: string[];
}

export interface BackgroundEntry {
  category: '학력' | '교육 · 인턴' | '자격 · 병역';
  title: string;
  period: string;
  detail: string;
}

export const resumeData = {
  profile: {
    name: '박성범',
    nickname: 'BAMNAMO',
    englishName: 'Park Sungbeom',
    lobbyTitle: 'FRONTEND & WEB DEVELOPER',
    roleClass: 'FRONTEND · UI PUBLISHER',
    level: '5년차',
    status: 'AVAILABLE FOR WORK',
    subtitle: '웹 퍼블리셔 · 프론트엔드 개발자',
    experienceSummary: '웹개발 경력 5년 (총 경력 7년 3개월)',
    headline:
      '탄탄한 웹 퍼블리싱 감각과 React 기반 프론트엔드 실무로 체감 성능과 UI 완성도를 함께 책임지는 5년차 개발자입니다.',
    summary:
      '웹개발 경력 5년(총 경력 7년 3개월)을 바탕으로 React, JavaScript, HTML5, CSS3, jQuery 기반 프론트엔드 개발과 RESTful API 연동 실무를 수행했습니다. 처음 마주하는 어려운 문제도 끝까지 원인을 파고들어 해결하며, AI 개발 도구와 TypeScript 등 새로운 기술을 꾸준히 학습해 서비스 품질을 끌어올립니다.',
    email: 'shivash@naver.com',
    phone: '010-8724-6023',
    location: '경기 시흥시 하중동',
    githubUrl: 'https://github.com/Bamnamo',
    githubProjectUrl: 'https://github.com/Bamnamo/bookstore-webservice',
    githubLabel: 'github.com/Bamnamo',
    desiredSalary: '회사내규에 따름',
  },

  coreStats: [
    {
      id: 'exp-years',
      label: '웹개발 실무 경력',
      value: '5년',
      unit: '총 7년 3개월',
      context: '더블랙 웹개발 재직중 (2021.04~)',
      accent: 'cyan',
    },
    {
      id: 'loading-perf',
      label: '체감 로딩 완료 시간',
      value: '-60%',
      unit: '단축',
      context: 'WebP · 스켈레톤 UI · Optimistic UI',
      accent: 'orange',
    },
    {
      id: 'responsive-zero',
      label: 'UI 깨짐 · 사용성 오류',
      value: '0건',
      unit: '유지',
      context: '320px~데스크톱 · 44px 터치 타겟',
      accent: 'cyan',
    },
    {
      id: 'contest-engagement',
      label: '평균 방문 시간 / 이탈률',
      value: '+20%',
      unit: '이탈 -10%',
      context: '장애인 유튜브 콘테스트 웹 플랫폼',
      accent: 'orange',
    },
  ] satisfies CoreStat[],

  /* F1 영웅 스킬 설명창(Hero Information) + stack.json 카테고리 카드 전용 데이터 */
  heroAbilities: [
    {
      id: 'react-ui',
      keybind: 'LMB',
      roleType: 'PRIMARY',
      name: 'Frontend Core',
      category: '프론트엔드 개발',
      proficiency: '실무 주력 (5년)',
      tags: ['React', 'ReactJS', 'JavaScript (ES6+)', 'jQuery'],
      summary:
        '컴포넌트 기반 UI 아키텍처 설계, ES6+ 비동기 상태 제어, 사용자 인터랙션 및 서비스 기능 구현을 전담합니다.',
      highlights: [
        '역할별 컴포넌트 분리 및 공통 UI 요소 재사용성 극대화',
        '낙관적 업데이트(Optimistic UI)와 스켈레톤 UI로 즉각적인 반응성 확보',
      ],
      accent: 'orange',
    },
    {
      id: 'publishing-responsive',
      keybind: 'RMB',
      roleType: 'SECONDARY',
      name: 'Publishing & UI',
      category: '웹 표준 · 반응형 퍼블리싱',
      proficiency: '실무 주력 (5년)',
      tags: ['HTML5', 'CSS3', 'Responsive Web', 'Web Accessibility', 'Cross Browsing'],
      summary:
        '시맨틱 마크업과 웹 접근성을 기반으로 디자인 시안을 픽셀 단위까지 정교하게 구현하고 전 해상도 무결성을 보장합니다.',
      highlights: [
        '320px 초소형 모바일~대형 데스크톱 가변 그리드 설계',
        '모바일 최소 44px 터치 영역 준수로 디바이스별 UI 깨짐·오류 0건 유지',
      ],
      accent: 'cyan',
    },
    {
      id: 'api-sync',
      keybind: 'LSHIFT',
      roleType: 'ABILITY',
      name: 'API & State Sync',
      category: '데이터 통신 · 상태 분리',
      proficiency: '실무 적용',
      tags: ['RESTful API', 'CORS Handling', 'Dev Proxy', 'Loading / Error / Empty 분리'],
      summary:
        '로딩·오류·빈 데이터 상태를 뷰 표현과 명확히 분리하고, 중복 요청 제어 및 교차 출처(CORS) 통신 문제를 해결합니다.',
      highlights: [
        '진행 중 요청 가드 및 폴백 UI로 빈 화면·중복 호출 사고 예방',
        '개발 프록시 및 서버 허용 출처 정책 정렬로 환경별 CORS 이슈 해소',
      ],
      accent: 'cyan',
    },
    {
      id: 'web-perf',
      keybind: 'E',
      roleType: 'ABILITY',
      name: 'Web Performance',
      category: '렌더링 · 체감 속도 개선',
      proficiency: '체감 로딩 60%↓',
      tags: ['WebP', 'Skeleton UI', 'Optimistic UI', 'UX Optimization'],
      summary:
        '느린 네트워크 환경에서의 화면 깜빡임(CLS)과 이탈을 잡기 위해 이미지 경량화와 로딩 UX 전략을 유기적으로 결합합니다.',
      highlights: [
        '이미지 WebP 변환 + 스켈레톤 UI + Optimistic UI 조합으로 체감 로딩 60% 단축',
        '장애인 유튜브 콘테스트 웹 플랫폼 평균 방문 시간 +20% · 이탈률 -10%',
      ],
      accent: 'orange',
    },
    {
      id: 'ts-ai-growth',
      keybind: 'Q',
      roleType: 'ULTIMATE',
      name: 'TypeScript & AI Workflow',
      category: '지속 성장 · 생산성 확장',
      proficiency: '학습 및 실전 적용',
      tags: ['TypeScript (학습 중)', 'AI Dev Tools', 'Git', 'Modern Web Standards'],
      summary:
        'React·JS 실무에 TypeScript 타입 안정성을 더하고, 빠르게 변하는 기술 시장에 맞춰 AI 개발 도구와 신규 언어를 지속 습득합니다.',
      highlights: [
        'Props·API 응답 스키마 타입 설계 연습 및 포트폴리오 실전 적용',
        'AI 코딩 어시스턴트·자동화 워크플로우 활용으로 개발 생산성 극대화',
      ],
      accent: 'orange',
    },
    {
      id: 'hardware-structure',
      keybind: 'PASSIVE',
      roleType: 'PASSIVE',
      name: 'Architecture & Collaboration',
      category: '설계 기반 협업 패시브',
      proficiency: '설계 1년 7개월 + 웹 5년',
      tags: ['표준 모듈화', '요구사항 구조화', '유관 부서 조율', '트러블슈팅'],
      summary:
        '하드웨어 설계 실무에서 익힌 표준 모듈화·유관 부서 조율 역량을 바탕으로, 처음 겪는 난제도 끝까지 원인을 추적해 해결합니다.',
      highlights: [
        '기획·디자인·백엔드 간 API 스펙과 UI 인터랙션 명확히 조율',
        '재현 조건과 네트워크 로그 기반의 집요한 근본 원인 분석',
      ],
      accent: 'cyan',
    },
  ] satisfies HeroAbility[],

  skillLoadout: [
    {
      id: 'frontend-core',
      title: '프론트엔드 · 웹 퍼블리싱',
      roleTag: 'PRIMARY WEAPON',
      items: [
        {
          name: 'JavaScript',
          detail: 'ES6+ 비동기 통신, DOM 제어, 사용자 인터랙션 및 서비스 기능 구현',
          badge: '실무 주력',
        },
        {
          name: 'React / ReactJS',
          detail: '컴포넌트 기반 UI 설계, 로딩·오류·빈 데이터 상태 분리, Optimistic UI 구현',
          badge: '실무 주력',
        },
        {
          name: 'HTML5 / CSS3',
          detail: '시맨틱 마크업, 320px~데스크톱 반응형 그리드, 애니메이션 및 웹 접근성 확보',
          badge: '실무 주력',
        },
        {
          name: 'jQuery',
          detail: '운영 웹 서비스 UI 유지보수, 크로스브라우징 및 레거시 인터랙션 개선',
          badge: '실무 활용',
        },
        {
          name: 'TypeScript',
          detail: '컴포넌트 Props 및 API 응답 데이터 타입 정의를 중심으로 학습·연습 중',
          badge: '학습 및 연습 중',
        },
      ],
    },
    {
      id: 'integration-perf',
      title: 'API 연동 · 성능 최적화',
      roleTag: 'TACTICAL KIT',
      items: [
        {
          name: 'RESTful API 연동',
          detail: '비동기 데이터 패칭, 요청 상태(로딩/오류/빈 화면)와 뷰 계층 분리',
          badge: '실무 적용',
        },
        {
          name: '웹 성능 최적화',
          detail: 'WebP 이미지 경량화, 스켈레톤 UI 레이아웃 고정, 낙관적 업데이트 적용',
          badge: '체감 로딩 60%↓',
        },
        {
          name: '반응형 웹 · 접근성',
          detail: '320px 초소형 모바일~와이드 데스크톱 대응, 최소 44px 터치 영역 준수',
          badge: '오류 0건',
        },
      ],
    },
    {
      id: 'collab-structure',
      title: '협업 · 구조화 역량',
      roleTag: 'PASSIVE TRAIT',
      items: [
        {
          name: '표준 모듈화 · 협업 조율',
          detail: '하드웨어 설계 실무(1년 7개월) 기반 요구사항 구조화 및 유관 부서 사양 조율',
          badge: '설계 실무',
        },
        {
          name: 'AI 도구 · 신기술 학습',
          detail: '변화하는 프론트엔드 생태계에 맞춘 AI 도구 활용 및 지속적 기술 습득',
          badge: '지속 성장',
        },
      ],
    },
  ] satisfies SkillGroup[],

  featuredProjects: [
    {
      id: 'web-app-ops',
      tag: 'FEATURED // PERFORMANCE',
      title: '[웹 애플리케이션 운영] 프론트엔드 고도화',
      shortTitle: '웹 성능 · 반응형 고도화',
      period: '2021.04 ~ 재직중',
      company: '더블랙',
      stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'RESTful API'],
      role: '웹 화면 개발 · 반응형 설계 · 성능 최적화 · API 연동',
      metrics: ['체감 로딩 완료 시간 60% 단축', '디바이스별 UI 깨짐 · 사용성 오류 0건'],
      heroMetric: '체감 로딩 -60% · 오류 0건',
      summary:
        '느린 네트워크 환경에서의 이탈을 줄이고 모바일(320px)부터 대형 데스크톱까지 일관된 사용성을 유지하기 위해 프론트엔드 렌더링 및 API 상태 구조를 고도화했습니다.',
      bullets: [
        '웹 애플리케이션 UI 개발, 반응형 웹 구현, RESTful API 연동, 애니메이션 및 상호작용 적용',
        '이미지 WebP 변환 · 스켈레톤 UI · 낙관적 업데이트(Optimistic UI)를 유기적으로 적용하여 체감 로딩 완료 시간 60% 단축',
        '모바일 저해상도(320px)부터 대형 데스크톱까지 반응형 그리드 설계, 모바일 터치 영역(최소 44px)과 가독성 보장으로 디바이스별 UI 깨짐 및 사용성 오류 0건 유지',
        'RESTful API 연동 시 로딩, 오류, 빈 데이터 등의 상태 처리와 화면 표현을 분리해 유지보수 용이성 확보',
      ],
      featured: true,
    },
    {
      id: 'youtube-contest',
      tag: 'FEATURED // UI & UX',
      title: '장애인 유튜브 콘테스트 웹 플랫폼 구축',
      shortTitle: '유튜브 콘테스트 웹 플랫폼',
      period: '2021.10 ~ 2022.01',
      company: '더블랙',
      stack: ['React', 'JavaScript', 'HTML5', 'CSS3'],
      role: 'UI 구조 설계 · 사용자 흐름 반영 · 인터랙션 구현',
      metrics: ['평균 방문 시간 20% 증가', '이탈률 10% 감소'],
      heroMetric: '방문 시간 +20% · 이탈 -10%',
      summary:
        '다양한 환경의 사용자가 불편 없이 참여할 수 있도록 화면 설계와 서비스 기획 의도를 바탕으로 정보 계층과 탐색 동선을 직관적으로 재정리해 체류와 참여도를 개선했습니다.',
      bullets: [
        '화면 설계와 서비스 기획 기반의 UI 구조 정리 및 사용자 흐름 반영',
        '웹 표준·접근성 기반 반응형 인터랙션 구현으로 다양한 기기 참여 장벽 완화',
        '평균 방문 시간 20% 증가, 이탈률 10% 감소 달성',
      ],
      featured: true,
    },
  ] satisfies ProjectHighlight[],

  experiences: [
    {
      id: 'the-black',
      company: '더블랙',
      department: '웹개발 · 사원',
      period: '2021.04 ~ 재직중',
      durationBadge: '웹개발 5년차',
      meta: 'HTML5 · CSS3 · JavaScript · React · jQuery · RESTful API',
      summary:
        'HTML, CSS, JavaScript, React 기반 웹 애플리케이션 UI 개발 및 운영을 전담하며 반응형 구현, API 연동, 체감 성능 최적화로 서비스 완성도를 높였습니다.',
      responsibilities: [
        'HTML, CSS, JavaScript를 활용한 웹 화면 개발 및 유지보수',
        '디자인을 반영한 반응형 화면 구현과 기기별 사용성 개선',
        'REST API 연동 및 데이터 처리, 화면 기능 개선',
        '사용자 인터랙션과 애니메이션 구현, 오류 수정 및 UX 개선',
        '컴포넌트 기반 UI 개발 및 기능 개선',
      ],
    },
    {
      id: 'z1ev',
      company: '제트원이브이',
      department: '기업부설연구소 · 사원',
      period: '2018.04 ~ 2019.10',
      durationBadge: '1년 7개월',
      meta: '서울 · 표준 모듈화 · 설계 요구사항 분석 · 유관 부서 협업',
      summary:
        '제품 사양 분석과 표준 모듈 구조 설계를 수행하며 복잡한 요구사항을 구조화하고 가공·생산·품질 부서와 사양을 조율하는 협업 역량을 다졌습니다.',
      responsibilities: [
        '고객사 요구사항과 제품 사양을 분석하고 설계 요구사항 정리',
        '공차 분석과 간섭 검토를 통해 설계상 문제를 확인하고 구조 개선',
        '표준화된 모듈 구조를 적용해 반복 수정 감소 및 설계 품질 개선',
        '가공, 생산 기술, 품질 관리 등 유관 부서와 변경 사양 및 이슈 조율',
        '프로젝트 일정에 맞춰 설계 산출물 관리 및 양산 설계 수행',
      ],
    },
  ] satisfies ExperienceItem[],

  personalProjects: [
    {
      id: 'bookstore-webservice',
      title: '온라인 서점 웹서비스 (bookstore-webservice)',
      period: '2020.10.01 ~ 2020.12.31',
      scope: '1인 개발 · GitHub 공개 저장소',
      stack: ['HTML/CSS', 'JavaScript', 'REST API'],
      url: 'https://github.com/Bamnamo/bookstore-webservice',
      summary:
        '서버-클라이언트 간 API 연동 및 데이터 처리 흐름을 직접 설계·구현하며 웹 서비스 전반의 통신 구조를 익힌 1인 프로젝트입니다.',
      details: [
        '클라이언트와 서버 간 요청/응답 데이터 흐름 및 화면 연동 직접 구현',
        '프론트엔드 실무에서 백엔드 API 스펙 이해와 협업 커뮤니케이션 기반 마련',
      ],
    },
  ] satisfies PersonalProject[],

  highlights: [
    {
      id: 'perf-webp-optimistic',
      category: 'PERFORMANCE // 체감 로딩 최적화',
      title: '네트워크 지연 환경 체감 로딩 60% 단축',
      metricBadge: '체감 로딩 완료 시간 60% 단축',
      context: '더블랙 웹 애플리케이션 운영 (2021.04 ~ 재직중)',
      problem:
        '느린 네트워크 환경에서 고용량 이미지와 API 응답 대기 중 화면 깜빡임(CLS) 및 빈 화면 노출로 사용자 이탈 우려가 발생했습니다.',
      rootCause:
        '이미지 포맷 비최적화, 비동기 데이터 수신 전 레이아웃 높이 미확보, 서버 응답 완료까지 사용자 피드백이 지연되는 동기적 UI 흐름이 겹쳐 체감 속도가 저하되었습니다.',
      solution: [
        '이미지 리소스를 WebP 포맷으로 변환·적용해 네트워크 전송 부하를 경량화',
        '콘텐츠 크기와 구조를 선점하는 스켈레톤 UI를 배치해 로딩 중 화면 흔들림 차단',
        '사용자 액션 직후 UI 상태를 선반영하고 실패 시 복구하는 낙관적 업데이트(Optimistic UI) 결합',
      ],
      outcome: '실무 서비스 기준 체감 로딩 완료 시간 60% 단축 및 쾌적한 인터랙션 제공',
      tags: ['WebP', '스켈레톤 UI', 'Optimistic UI', '성능 최적화'],
    },
    {
      id: 'responsive-44px-zero',
      category: 'RESPONSIVE // 크로스 디바이스 무결성',
      title: '320px~데스크톱 반응형 & 44px 터치 무결성',
      metricBadge: 'UI 깨짐 · 사용성 오류 0건',
      context: '더블랙 웹 애플리케이션 운영 (2021.04 ~ 재직중)',
      problem:
        '초소형 모바일(320px)부터 대형 데스크톱 모니터까지 해상도 편차가 큰 환경에서 레이아웃 깨짐과 모바일 오터치 위험을 원천 차단해야 했습니다.',
      rootCause:
        '고정 폭 기반 CSS 배치와 모바일 환경의 협소한 클릭 영역이 중첩될 경우 텍스트 잘림, 가로 스크롤, 터치 미스가 반복 발생합니다.',
      solution: [
        '320px 저해상도 기준부터 확장되는 반응형 그리드와 유연한 컨테이너 폭 설계',
        '모든 버튼·링크·탭 등 인터랙티브 요소에 최소 44px × 44px 터치 타겟 보장',
        '뷰포트별 타이포그래피 행간·명도 대비 검증으로 가독성 일관성 확보',
      ],
      outcome: '전 해상도 구간에서 디바이스별 UI 깨짐 및 사용성 오류 0건 유지',
      tags: ['320px Responsive', '44px Touch Target', 'CSS Grid', '웹 접근성'],
    },
    {
      id: 'cors-boundary',
      category: 'NETWORK // 교차 출처 통신',
      title: '클라이언트-서버 분리 환경 CORS 이슈 해결',
      metricBadge: 'Preflight · 프록시 통신 정상화',
      context: 'RESTful API 연동 실무',
      problem:
        '프론트엔드 개발 서버와 백엔드 API 서버의 도메인/포트가 분리된 환경에서 요청 차단 및 OPTIONS Preflight 오류가 발생했습니다.',
      rootCause:
        '브라우저 동일 출처 정책(SOP)과 인증·커스텀 헤더 포함 요청 시 선행되는 Preflight 응답에서 허용 출처·메서드·자격증명 헤더 설정이 불일치했습니다.',
      solution: [
        '개발 환경에서는 Dev Proxy로 동일 출처 경로를 구성해 개발 생산성 유지',
        '백엔드와 허용 출처·메서드·인증 헤더 정책을 명시적으로 정렬해 환경별 통신 오류 해소',
      ],
      outcome: '로컬 개발 및 분리 배포 환경 모두에서 안정적인 REST API 연동 환경 확립',
      tags: ['CORS', 'Preflight OPTIONS', 'Dev Proxy', 'RESTful API'],
    },
    {
      id: 'async-dedup-state',
      category: 'STATE // 비동기 API 제어',
      title: '비동기 API 중복 요청 방어 및 상태 분리 설계',
      metricBadge: '로딩 · 오류 · 빈 데이터 상태 격리',
      context: '더블랙 RESTful API 연동 실무',
      problem:
        '사용자의 빠른 연속 클릭이나 필터 전환 시 동일 API가 중복 호출되거나 이전 응답이 최신 응답을 덮어쓰는 상태 불일치 위험이 존재했습니다.',
      rootCause:
        '네트워크 요청 생명주기와 UI 표현 컴포넌트가 강결합되어 있어, 진행 중 요청 제어와 로딩/오류/빈 데이터 분기 관리가 산발적으로 처리되고 있었습니다.',
      solution: [
        '요청 진행 중(In-flight) 중복 클릭 제어 및 이전 요청 취소로 중복 호출·경쟁 상태 방어',
        '로딩(Loading) · 오류(Error) · 빈 데이터(Empty) · 정상(Success) 상태 처리 계층을 뷰 표현과 분리',
        '오류 발생 시 명확한 폴백 UI와 복구 액션을 안내하는 예측 가능한 흐름 유지',
      ],
      outcome: '비동기 데이터 흐름의 가독성·유지보수성 향상 및 중복 처리 오류 예방',
      tags: ['상태 분리', '중복 요청 방지', '폴백 UI', 'React'],
    },
  ] satisfies TroubleshootingItem[],

  background: [
    {
      category: '학력',
      title: '강릉원주대학교 (4년제) · 자동차공학',
      period: '2010.03 ~ 2017.02 졸업',
      detail: '학점 3.5 / 4.5 · 강원',
    },
    {
      category: '학력',
      title: '은행고등학교 · 이과계열',
      period: '2007.03 ~ 2010.02 졸업',
      detail: '이과계열 졸업',
    },
    {
      category: '자격 · 병역',
      title: '1종보통운전면허 · 육군 병장 만기전역',
      period: '2014.09 취득 · 2011.08 ~ 2013.05 전역',
      detail: '자격 및 병역 사항',
    },
  ] satisfies BackgroundEntry[],
};

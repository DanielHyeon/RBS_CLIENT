# 법률문서 AI - 회생·파산 문서 자동화 플랫폼

## 📋 프로젝트 개요

**법률문서 AI**는 기업/개인 회생·파산 법률 문서를 AI 기반으로 자동 생성하는 풀스택 웹 애플리케이션입니다. 사용자가 엑셀, PDF, 한글, 워드, 이미지 등 다양한 파일을 업로드하면, AI가 데이터를 분석하고 법원 양식에 맞는 법률 문서를 3분 내에 자동으로 생성합니다.

> 📘 **상세 문서**: API 및 데이터베이스 스키마는 [API_DATABASE_SCHEMA.md](./API_DATABASE_SCHEMA.md)를 참조하세요.

### 핵심 가치 제안
- ⚡ **3분 내 문서 생성**: 기존 수일 소요되던 법률 문서 작성을 3분으로 단축
- 🎯 **도메인 분리**: 기업 회생/파산과 개인 회생/파산을 독립 도메인으로 분리하여 맞춤형 UX 제공
- 🤖 **AI 자동화**: 데이터 추출, 분석, 문서 생성, 품질 확인까지 전 과정 자동화
- 📊 **다양한 파일 지원**: Excel, PDF, 한글(HWP), Word, 이미지 등 다양한 형식 지원
- ✅ **품질 보증**: 자동 데이터 검증 및 품질 확인 시스템
- 📝 **템플릿 관리**: 법원별·절차별 문서 양식 버전 관리

---

## 🏗️ 시스템 아키텍처

### 전체 구조
```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                            │
│                   (React + TypeScript)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  랜딩    │  │ 기업/개인 │  │ 프로젝트  │  │ 문서생성  │   │
│  │  페이지  │  │ 대시보드  │  │  관리    │  │  페이지  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ 파일업로드│  │ 엑셀매핑  │  │품질리포트│  │ 템플릿관리│   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                           ↕
┌─────────────────────────────────────────────────────────────┐
│                    Backend (시뮬레이션)                      │
│                     FastAPI + LangGraph                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              AI 작업 처리 과정                         │  │
│  │  1. 파일 수집 → 2. 데이터 추출 → 3. 확인 및 정리     │  │
│  │  4. 재무지표 분석 → 5. AI 내용 준비 → 6. 문서 생성   │  │
│  │  7. 문서 양식 작성 → 8. 품질 확인 → 9. PDF 변환      │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 주요 기능

### 1. 랜딩 페이지
- **목적**: 서비스 소개 및 사용자 유입
- **주요 구성**:
  - Hero 섹션: AI 기반 자동 문서 생성 가치 제안
  - 도메인 선택: 기업 회생/파산 vs 개인 회생/파산
  - 3단계 프로세스 소개: 파일 업로드 → AI 자동 분석 → 문서 다운로드
  - 주요 기능 소개: 8가지 핵심 기능 카드
  - 통계 섹션: 처리 문서 수, 시간 절감, 정확도
  - 실제 사용 후기 (고객 평점)

### 2. 대시보드 (기업/개인 분리)

#### 기업 회생/파산 대시보드
- **프로젝트 생성**: 신규 프로젝트 생성 및 관리
- **진행 중인 프로젝트**: 상태별 필터링 (전체, 진행중, 완료, 검토중)
- **프로젝트 카드**:
  - 프로젝트명, 법원, 절차 유형
  - 진행률 표시 (%)
  - 최종 수정일
  - 상태 배지
- **주요 절차**:
  - 회생 신청
  - 회생 계획안
  - 파산 신청
  - 채권자 목록

#### 개인 회생/파산 대시보드
- 기업 대시보드와 동일한 구조
- **개인 맞춤 절차**:
  - 개인회생 신청
  - 변제계획안
  - 개인파산 신청
  - 면책 신청
- **5단계 프로세스 표시**:
  1. 프로젝트 생성
  2. 절차 선택
  3. 파일 업로드
  4. 문서 생성
  5. 법원 제출

### 3. 프로젝트 상세 페이지

#### 탭 구조
1. **개요 탭**:
   - 프로젝트 기본 정보 (법원, 절차, 생성일, 상태)
   - AI 작업 진행 상태 (8단계 시각화)
   - 빠른 액션 카드: 엑셀 매핑, 문서 생성, 품질 리포트
   - 경고 알림 (필요시)

2. **파일 관리 탭**:
   - 업로드된 파일 목록
   - 파일 유형별 필터링 (Excel, 문서, 이미지)
   - 파일 정보: 이름, 크기, 업로드 시간, 상태
   - 파일 다운로드/삭제 기능

3. **생성 문서 탭**:
   - 생성된 문서 목록
   - 문서 정보: 제목, 생성 시간, 페이지 수, 버전
   - 워드/PDF 다운로드 버튼
   - 재생성 옵션

4. **작업 진행 탭**:
   - AI 작업 진행 상세 정보
   - 각 단계별 상태 (완료/진행중/대기)
   - 실행 시간 및 출력 결과
   - 노드별 기술적 세부사항

5. **감사 로그 탭**:
   - 전체 작업 이력 추적
   - 사용자 액션 기록
   - 타임스탬프 및 상세 정보

### 4. 파일 업로드 페이지

#### 지원 파일 형식
- **Excel**: .xlsx, .xls, .csv
- **문서**: .pdf, .doc, .docx, .hwp, .hwpx
- **이미지**: .jpg, .jpeg, .png, .gif, .bmp, .webp

#### 주요 기능
- **드래그 앤 드롭**: 직관적인 파일 업로드
- **다중 파일 업로드**: 여러 파일 동시 업로드
- **파일 유형별 아이콘**: 시각적 파일 구분
- **업로드 진행률 표시**: 실시간 진행 상태
- **파일 검증**: 크기, 형식 자동 확인
- **업로드된 파일 목록**: 파일 관리 및 삭제

#### 업로드 후 안내
- 다음 단계: 엑셀 매핑 또는 문서 생성
- 필수 파일 가이드
- 권장 파일 구조 안내

### 5. 엑셀 매핑 페이지

#### 목적
엑셀 데이터를 법률 문서 필드에 자동/수동 매핑

#### 주요 기능
- **파일 선택**: 업로드된 엑셀 파일 중 선택
- **시트 선택**: 엑셀 내 특정 시트 선택
- **자동 매핑**:
  - AI가 컬럼명 분석하여 자동 매핑
  - 매칭 정확도 표시
- **수동 매핑**:
  - 문서 필드 ↔ 엑셀 컬럼 드롭다운 연결
  - 미리보기 데이터 표시
- **매핑 템플릿**:
  - 자주 사용하는 매핑 저장
  - 재사용 가능
- **검증**:
  - 필수 필드 누락 확인
  - 데이터 타입 검증

#### 매핑 대상 필드 예시
- **기업**: 회사명, 대표자명, 사업자번호, 자산총계, 부채총계, DSCR, D/E 비율
- **개인**: 성명, 주민등록번호, 주소, 월소득, 가처분소득, 채무총액, 채권자 정보

### 6. 문서 생성 페이지

#### 문서 생성 프로세스 (5단계)
1. **AI 내용 준비** (2초)
   - 업로드된 데이터 컨텍스트화
   - 법률 문서 요구사항 분석

2. **서술형 문단 생성** (8초)
   - AI 모델 활용 (OpenAI GPT-4o / Upstage Solar)
   - 법률 문서 특화 문장 생성
   - 한국어 법률 용어 최적화

3. **문서 양식 작성** (3초)
   - 법원 양식 템플릿에 데이터 삽입
   - 표, 목록, 서식 자동 적용

4. **품질 확인** (2초)
   - 누락 필드 확인
   - 데이터 정합성 검증
   - 법률 용어 검증

5. **PDF 변환** (2초)
   - 워드 파일을 PDF로 변환
   - 법원 제출용 최종 문서 생성

#### 설정 옵션
- **문서 템플릿 선택**:
  - 법원별 양식 (서울중앙지법, 수원지법 등)
  - 절차별 양식 (회생신청, 파산신청 등)
  - 예상 페이지 수 표시
  - 포함 섹션 미리보기

- **AI 모델 선택**:
  - OpenAI GPT-4o (권장 - 한국어 우수)
  - Upstage Solar (국내 재무/법률 용어 강점)
  - 자동 선택 (문서 유형별 최적 모델)

- **AI 안전 규칙**:
  - 민감정보/허위 생성 금지
  - 불확실한 내용은 "[확인필요]" 표식
  - 모든 숫자는 엑셀 출처 명시

#### 생성 결과
- **다운로드**: 워드(.docx), PDF
- **미리보기**: 문서 내용 확인
- **재생성**: 설정 변경 후 재생성
- **이력 관리**: 생성된 모든 버전 저장

### 7. 품질 확인 리포트

#### 자동 검사 항목
1. **데이터 누락**:
   - 필수 필드 누락 확인
   - 채권자 정보 누락 체크
   - 재무 데이터 완전성 검증

2. **데이터 모순**:
   - 재무상태표 차변/대변 일치
   - 채권자명 중복 확인
   - 날짜 논리성 검증

3. **이상치 탐지**:
   - 전년 대비 급격한 변화
   - 비정상적 재무 비율
   - 현금흐름 연속 마이너스

4. **데이터 정합성**:
   - 계정과목 합계 검증
   - 비율 계산 정확성
   - 법률 문서 필수 요건 충족

#### 리포트 구조
- **전체 개요**:
  - 품질 확인 통과/실패 상태
  - 총 이슈 수 (오류/경고/정보)
  - 다음 액션 제안

- **통계 카드**:
  - 총 이슈, 오류, 경고, 정보 각각 카운트
  - 색상별 시각적 구분

- **이슈 탭**:
  - **전체**: 모든 이슈 통합 뷰
  - **오류**: 필수 수정 사항
  - **경고**: 권장 수정 사항
  - **확인 규칙**: 적용된 검사 규칙 목록

#### 이슈 상세 정보
- **심각도**: 오류(빨강), 경고(노랑), 정보(파랑)
- **카테고리**: 데이터 누락, 모순, 이상치, 현금흐름 등
- **제목**: 이슈 요약
- **설명**: 상세 설명
- **출처**: 파일명 및 셀 위치
- **해결 방법**: AI 제안 수정 방안

#### 액션
- **오류 있음**: 파일 다시 업로드 (문서 생성 불가)
- **경고만 있음**: 문서 생성 시작 (계속 진행 가능)
- **문제 없음**: 즉시 문서 생성 가능

### 8. 템플릿 관리 (관리자 전용)

#### 목적
법원별·절차별 문서 양식을 버전 관리하고 편집

#### 주요 기능
- **템플릿 목록**:
  - 절차별 분류 (회생신청, 파산신청, 변제계획안 등)
  - 법원별 버전 관리
  - 마지막 수정일, 활성/비활성 상태

- **템플릿 업로드**:
  - 새로운 워드 양식 업로드
  - 버전 정보 입력
  - 변경 사항 기록

- **템플릿 편집**:
  - 필드 플레이스홀더 편집
  - 섹션 구조 수정
  - 서술형 문단 위치 설정

- **문서 양식 시스템 안내**:
  - 법원별·절차별 양식 차이 관리
  - 데이터 필드는 엑셀 자동 입력
  - 서술형 문단은 AI 생성

#### 버전 관리
- 메이저 버전 (법원 양식 변경)
- 마이너 버전 (내부 수정)
- 활성화/비활성화 토글
- 이전 버전 롤백 가능

---

## 🎯 사용자 플로우

### 기업 회생 문서 생성 플로우
```
1. 랜딩 페이지 접속
   ↓
2. "기업 회생/파산" 선택
   ↓
3. 기업 대시보드 → "새 프로젝트 생성"
   ↓
4. 프로젝트 정보 입력 (회사명, 법원, 절차 선택)
   ↓
5. 프로젝트 상세 → "생성 및 파일 업로드"
   ↓
6. 파일 업로드 (재무상태표, 손익계산서, 채권자목록 등)
   ↓
7. 엑셀 매핑 (선택사항)
   ↓
8. 품질 확인 리포트 확인
   ↓
9. 문서 생성 페이지
   - 템플릿 선택
   - AI 모델 선택
   - 생성 실행
   ↓
10. 문서 다운로드 (워드/PDF)
```

### 개인 회생 문서 생성 플로우
```
1. 랜딩 페이지 접속
   ↓
2. "개인 회생/파산" 선택
   ↓
3. 개인 대시보드 → "새 프로젝트 생성"
   ↓
4. 프로젝트 정보 입력 (이름, 법원, 절차 선택)
   ↓
5. 프로젝트 상세 → "생성 및 파일 업로드"
   ↓
6. 파일 업로드 (소득증빙, 채무내역, 재산목록 등)
   ↓
7. 엑셀 매핑 (소득, 지출, 채무, 재산)
   ↓
8. 품질 확인 리포트 확인
   ↓
9. 문서 생성
   - 변제계획안 자동 작성
   - 가처분소득 자동 계산
   - 변제율 자동 산정
   ↓
10. 문서 다운로드 및 법원 제출
```

---

## 💻 기술 스택

### 프론트엔드

#### 핵심 프레임워크 & 라이브러리
- **React 18**: 컴포넌트 기반 UI 프레임워크
- **TypeScript**: 타입 안정성 및 개발 생산성
- **React Router v6**: 클라이언트 사이드 라우팅
- **Vite**: 빠른 개발 서버 및 빌드 도구

#### 스타일링
- **Tailwind CSS v4.0**: 유틸리티 퍼스트 CSS 프레임워크
- **CSS Variables**: 다크모드 및 테마 관리
- **Responsive Design**: 모바일 우선 반응형 디자인

#### UI 컴포넌트
- **shadcn/ui**: 재사용 가능한 고품질 컴포넌트 라이브러리
  - Button, Card, Dialog, Tabs, Badge, Alert 등 40+ 컴포넌트
  - Radix UI 기반 접근성 보장
  - Tailwind CSS로 완전 커스터마이징 가능

#### 애니메이션 & UX
- **Motion (Framer Motion)**: 부드러운 애니메이션 및 전환 효과
  - Fade In/Out
  - Slide Up/Down
  - Stagger Animation
  - Page Transition

#### 아이콘
- **Lucide React**: 일관성 있는 아이콘 세트
  - 300+ 아이콘
  - 커스터마이징 가능
  - 트리쉐이킹 지원

#### 상태 관리
- **React Hooks**: useState, useEffect, useNavigate 등
- **Context API**: ThemeProvider (다크모드)
- **로컬 상태 관리**: 컴포넌트별 독립 상태

#### 다크모드
- **완벽한 다크모드 지원**:
  - CSS Variables 기반 테마 시스템
  - `dark:` 유틸리티 클래스 활용
  - localStorage를 통한 사용자 선호 저장
  - 시스템 설정 자동 감지

### 백엔드 (시뮬레이션)

**현재 프론트엔드는 백엔드 API를 시뮬레이션하고 있습니다.**

#### 예상 백엔드 기술 스택
- **FastAPI**: 고성능 Python 웹 프레임워크
- **LangGraph**: AI 워크플로우 오케스트레이션
- **OpenAI API**: GPT-4o 모델 활용
- **Upstage Solar API**: 한국어 법률/재무 특화 모델
- **pandas**: 엑셀 데이터 처리
- **openpyxl**: 엑셀 파일 읽기/쓰기
- **python-docx**: 워드 문서 생성
- **PyPDF2**: PDF 변환
- **Pydantic**: 데이터 검증
- **PostgreSQL**: 프로젝트 및 파일 메타데이터 저장
- **S3**: 파일 스토리지
- **Redis**: 캐싱 및 세션 관리

#### AI 작업 처리 과정 (LangGraph 기반)

**노드 구조**:
1. **ingest_files**: 파일 수집 및 저장
2. **extract_excel**: 엑셀 데이터 추출
3. **validate_normalize**: 데이터 확인 및 정리
4. **feature_engineering**: 재무지표 분석 (DSCR, D/E, LTV 등)
5. **generate_context**: AI 내용 준비
6. **generate_narrative**: 서술형 문단 생성 (OpenAI/Upstage)
7. **template_binding**: 문서 양식 작성
8. **quality_check**: 품질 확인
9. **export_pdf**: PDF 변환 및 최종 출력

**데이터 플로우**:
```python
# 의사 코드
uploaded_files → extract_data() → validate_data() → 
calculate_features() → llm_generate() → bind_template() → 
validate_output() → export_documents()
```

---

## 📂 프로젝트 파일 구조

```
legal-doc-ai/
├── App.tsx                          # 메인 앱 컴포넌트 및 라우팅 설정
│
├── components/                      # React 컴포넌트
│   ├── LandingPage.tsx             # 랜딩 페이지 (서비스 소개)
│   ├── ProjectDetail.tsx           # 프로젝트 상세 페이지 (5개 탭)
│   ├── FileUpload.tsx              # 파일 업로드 페이지
│   ├── ExcelMapping.tsx            # 엑셀 매핑 페이지
│   ├── DocumentGeneration.tsx      # 문서 생성 페이지
│   ├── QualityReport.tsx           # 품질 확인 리포트
│   │
│   ├── corporate/                  # 기업 도메인 컴포넌트
│   │   └── CorporateDashboard.tsx # 기업 회생/파산 대시보드
│   │
│   ├── personal/                   # 개인 도메인 컴포넌트
│   │   └── PersonalDashboard.tsx  # 개인 회생/파산 대시보드
│   │
│   ├── admin/                      # 관리자 컴포넌트
│   │   └── TemplateManager.tsx    # 문서 템플릿 관리
│   │
│   ├── figma/                      # Figma 통합 컴포넌트
│   │   └── ImageWithFallback.tsx  # 이미지 폴백 처리
│   │
│   ├── ThemeProvider.tsx           # 다크모드 테마 프로바이더
│   ├── ThemeToggle.tsx             # 다크모드 토글 버튼
│   │
│   └── ui/                         # shadcn/ui 컴포넌트 (40+)
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── tabs.tsx
│       ├── badge.tsx
│       ├── alert.tsx
│       ├── progress.tsx
│       ├── select.tsx
│       ├── input.tsx
│       ├── table.tsx
│       ├── tooltip.tsx
│       ├── accordion.tsx
│       ├── alert-dialog.tsx
│       ├── aspect-ratio.tsx
│       ├── avatar.tsx
│       ├── breadcrumb.tsx
│       ├── calendar.tsx
│       ├── carousel.tsx
│       ├── chart.tsx
│       ├── checkbox.tsx
│       ├── collapsible.tsx
│       ├── command.tsx
│       ├── context-menu.tsx
│       ├── drawer.tsx
│       ├── dropdown-menu.tsx
│       ├── form.tsx
│       ├── hover-card.tsx
│       ├── input-otp.tsx
│       ├── label.tsx
│       ├── menubar.tsx
│       ├── navigation-menu.tsx
│       ├── pagination.tsx
│       ├── popover.tsx
│       ├── radio-group.tsx
│       ├── resizable.tsx
│       ├── scroll-area.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── sidebar.tsx
│       ├── skeleton.tsx
│       ├── slider.tsx
│       ├── sonner.tsx
│       ├── switch.tsx
│       ├── textarea.tsx
│       ├── toggle-group.tsx
│       ├── toggle.tsx
│       ├── use-mobile.ts
│       └── utils.ts
│
├── styles/                          # 스타일 파일
│   └── globals.css                 # 전역 CSS (Tailwind, 테마 변수)
│
├── guidelines/                      # 프로젝트 가이드라인
│   └── Guidelines.md               # 개발 가이드라인
│
├── Attributions.md                  # 라이선스 및 크레딧
├── DARK_MODE_IMPLEMENTATION.md      # 다크모드 구현 문서
└── PROJECT_DOCUMENTATION.md         # 본 문서 (프로젝트 전체 문서)
```

### 파일 역할 상세 설명

#### 핵심 페이지 컴포넌트

**LandingPage.tsx**
- 서비스 첫 진입점
- Hero 섹션, 도메인 선택, 기능 소개, 통계, 후기
- Motion 애니메이션으로 화려한 UX

**CorporateDashboard.tsx / PersonalDashboard.tsx**
- 도메인별 독립 대시보드
- 프로젝트 목록, 생성, 필터링
- 절차별 맞춤 UI

**ProjectDetail.tsx**
- 5개 탭 (개요, 파일, 문서, 작업진행, 감사로그)
- 프로젝트 전체 정보 통합 뷰
- 빠른 액션 카드

**FileUpload.tsx**
- 다중 파일 드래그 앤 드롭
- 엑셀, PDF, 한글, 워드, 이미지 지원
- 업로드 진행률 표시

**ExcelMapping.tsx**
- 엑셀 컬럼 ↔ 문서 필드 매핑
- 자동/수동 매핑
- 미리보기 및 검증

**DocumentGeneration.tsx**
- 5단계 AI 문서 생성 프로세스
- 템플릿 선택, AI 모델 선택
- 실시간 진행 상태 표시

**QualityReport.tsx**
- 데이터 품질 자동 검사
- 오류/경고/정보 분류
- 해결 방법 제안

**TemplateManager.tsx** (관리자)
- 법원별 문서 양식 관리
- 버전 관리 및 업로드
- 활성화/비활성화

#### 공통 컴포넌트

**ThemeProvider.tsx**
- 다크모드 상태 관리
- Context API 활용
- localStorage 연동

**ThemeToggle.tsx**
- 다크모드 토글 UI
- Sun/Moon 아이콘 전환

**ui/ 폴더**
- shadcn/ui 컴포넌트 집합
- 모든 페이지에서 재사용
- Radix UI + Tailwind CSS

#### 스타일

**globals.css**
- Tailwind CSS 임포트
- CSS Variables (라이트/다크 테마)
- 전역 타이포그래피 설정

---

## 🎨 디자인 시스템

### 색상 팔레트

#### 라이트 모드
- **Primary**: Blue 600 → Violet 600 (그라데이션)
- **Background**: White (#FFFFFF)
- **Foreground**: Slate 900
- **Card**: White
- **Border**: Slate 200
- **Muted**: Slate 100
- **Accent**: Blue 50, Violet 50, Emerald 50 등

#### 다크 모드
- **Primary**: Blue 500 → Violet 500 (그라데이션)
- **Background**: Slate 950
- **Foreground**: Slate 100
- **Card**: Slate 900
- **Border**: Slate 800
- **Muted**: Slate 800
- **Accent**: Blue 950, Violet 950, Emerald 950 등

### 타이포그래피
- **제목 (h1)**: 2.25rem (36px) ~ 3.75rem (60px)
- **부제목 (h2)**: 1.5rem (24px) ~ 2.25rem (36px)
- **본문 (p)**: 1rem (16px)
- **작은 글씨 (small)**: 0.875rem (14px) ~ 0.75rem (12px)
- **Font Weight**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### 간격 (Spacing)
- **Container**: max-width: 1280px, padding: 1.5rem
- **Card Padding**: 1.5rem ~ 2rem
- **Gap**: 0.75rem ~ 1.5rem
- **Margin**: 1rem ~ 4rem

### Border Radius
- **Small**: 0.5rem (8px)
- **Medium**: 0.75rem (12px)
- **Large**: 1rem (16px)
- **XL**: 1.5rem (24px)
- **Full**: 9999px (완전한 원)

### 그림자 (Shadow)
- **Small**: shadow-sm
- **Medium**: shadow-md
- **Large**: shadow-lg
- **XL**: shadow-xl
- **2XL**: shadow-2xl
- **Color Shadow**: shadow-blue-500/30 (그라데이션 버튼)

### 애니메이션
- **Duration**: 0.3s ~ 0.5s
- **Easing**: ease-in-out
- **Transition**: all, opacity, transform
- **Hover**: scale(1.05), opacity(0.8)

---

## 🚀 주요 기술적 특징

### 1. 완벽한 다크모드 지원
- CSS Variables 기반 테마 시스템
- 모든 컴포넌트에 `dark:` 클래스 적용
- localStorage를 통한 사용자 선호 저장
- 시스템 설정 자동 감지 (prefers-color-scheme)
- 부드러운 전환 애니메이션

### 2. Motion 애니메이션
- **페이지 진입 애니메이션**: Fade In + Slide Up
- **Stagger Animation**: 순차적 요소 등장
- **호버 효과**: Scale, Shadow, Color 변화
- **진행 표시**: Progress Bar, Spinner
- **부드러운 페이지 전환**

### 3. 반응형 디자인
- **모바일 우선**: Mobile First Approach
- **Breakpoints**:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
  - 2xl: 1536px
- **Grid System**: Tailwind의 grid 및 flexbox 활용
- **동적 레이아웃**: 화면 크기에 따라 열 개수 조정

### 4. 컴포넌트 재사용성
- **shadcn/ui**: 40+ 재사용 가능 컴포넌트
- **Composition Pattern**: 작은 컴포넌트 조합
- **Props Drilling 최소화**: Context API 활용

### 5. 타입 안정성
- **TypeScript**: 모든 컴포넌트 타입 정의
- **Interface 정의**: Props, State, Data 모델
- **타입 추론**: 자동 타입 체크

### 6. 접근성 (Accessibility)
- **Radix UI**: 키보드 네비게이션 지원
- **ARIA 속성**: 스크린 리더 지원
- **Focus 관리**: Tab 순서 및 Focus Trap
- **색상 대비**: WCAG 2.1 AA 기준 준수

### 7. 성능 최적화
- **Lazy Loading**: React.lazy() 및 Suspense
- **Tree Shaking**: Vite 빌드 최적화
- **Code Splitting**: 라우트별 번들 분리
- **이미지 최적화**: WebP, 지연 로딩

---

## 📊 데이터 모델 (예상)

### Project
```typescript
interface Project {
  id: string;
  name: string;
  type: 'corporate' | 'personal';
  procedure: string; // '회생신청', '파산신청' 등
  court: string; // '서울중앙지법' 등
  status: 'draft' | 'inProgress' | 'review' | 'complete';
  progress: number; // 0-100
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}
```

### UploadedFile
```typescript
interface UploadedFile {
  id: string;
  projectId: string;
  filename: string;
  fileType: 'excel' | 'document' | 'image';
  fileExtension: string;
  size: number;
  uploadedAt: Date;
  s3Url: string;
  status: 'uploaded' | 'processing' | 'processed' | 'error';
}
```

### ExcelMapping
```typescript
interface ExcelMapping {
  id: string;
  projectId: string;
  fileId: string;
  sheetName: string;
  mappings: {
    documentField: string;
    excelColumn: string;
    dataType: 'string' | 'number' | 'date';
    required: boolean;
  }[];
  createdAt: Date;
}
```

### GeneratedDocument
```typescript
interface GeneratedDocument {
  id: string;
  projectId: string;
  templateId: string;
  templateVersion: string;
  title: string;
  pages: number;
  generatedAt: Date;
  docxUrl: string;
  pdfUrl: string;
  aiModel: 'gpt4o' | 'solar';
  status: 'generating' | 'complete' | 'error';
}
```

### QualityIssue
```typescript
interface QualityIssue {
  id: string;
  projectId: string;
  severity: 'error' | 'warning' | 'info';
  category: string; // '데이터 누락', '모순', '이상치' 등
  title: string;
  description: string;
  source: string; // 파일명 및 위치
  suggestion?: string;
  resolvedAt?: Date;
}
```

### Template
```typescript
interface Template {
  id: string;
  name: string;
  procedure: string;
  court: string;
  version: string;
  estimatedPages: number;
  sections: string[];
  active: boolean;
  docxUrl: string;
  updatedAt: Date;
}
```

---

## 🔐 보안 고려사항

### 1. 데이터 보호
- **암호화**: 전송 중(TLS/SSL), 저장 시(AES-256) 암호화
- **개인정보**: 주민등록번호, 재무정보 등 민감 데이터 마스킹
- **접근 제어**: 프로젝트별 사용자 권한 관리

### 2. AI 안전장치
- **허위 정보 생성 방지**: 프롬프트 엔지니어링
- **출처 명시**: 모든 데이터는 엑셀 출처 표시
- **불확실성 표기**: "[확인필요]" 플래그

### 3. 파일 업로드 보안
- **파일 크기 제한**: 최대 50MB
- **파일 형식 검증**: 화이트리스트 방식
- **바이러스 스캔**: 업로드 파일 자동 검사

---

## 📈 향후 계획

### Phase 1: MVP (현재)
- ✅ 프론트엔드 완성
- ✅ 백엔드 시뮬레이션
- ✅ 다크모드 구현
- ✅ 모든 주요 페이지 구현

### Phase 2: 백엔드 통합
- FastAPI 백엔드 구축
- LangGraph AI 워크플로우 구현
- OpenAI & Upstage API 통합
- PostgreSQL 데이터베이스 연동
- S3 파일 스토리지 연동

### Phase 3: 고급 기능
- 실시간 협업 (멀티 유저)
- 문서 버전 관리 및 비교
- AI 챗봇 (문서 작성 도우미)
- 법원 전자제출 시스템 연동
- 모바일 앱 (React Native)

### Phase 4: 확장
- 추가 법률 분야 지원 (이혼, 상속 등)
- 영어/중국어 다국어 지원
- SaaS 모델 전환 (구독제)
- API 개방 (파트너 연동)

---

## 🤝 기여 가이드

### 개발 환경 설정
```bash
# 저장소 클론
git clone <repository-url>

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

### 코드 스타일
- **ESLint**: 코드 품질 검사
- **Prettier**: 코드 포맷팅
- **TypeScript**: 타입 안정성
- **Conventional Commits**: 커밋 메시지 규칙

### 브랜치 전략
- `main`: 프로덕션
- `develop`: 개발
- `feature/*`: 새 기능
- `bugfix/*`: 버그 수정
- `hotfix/*`: 긴급 수정

---

## 📝 라이선스

본 프로젝트는 상업적 목적으로 개발되었으며, 모든 권리는 개발팀에 있습니다.

### 사용된 오픈소스 라이선스
- React: MIT License
- Tailwind CSS: MIT License
- shadcn/ui: MIT License
- Lucide Icons: ISC License
- Motion (Framer Motion): MIT License

자세한 내용은 `Attributions.md`를 참조하세요.

---

## 📞 연락처

- **프로젝트 관리자**: [이메일 주소]
- **기술 지원**: [이메일 주소]
- **버그 리포트**: [GitHub Issues URL]
- **기능 요청**: [GitHub Discussions URL]

---

## 🎓 참고 자료

### 기술 문서
- [React 공식 문서](https://react.dev)
- [Tailwind CSS 문서](https://tailwindcss.com)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [Motion 문서](https://motion.dev)
- [FastAPI 문서](https://fastapi.tiangolo.com)
- [LangGraph 문서](https://langchain-ai.github.io/langgraph/)

### 법률 참고
- 채무자 회생 및 파산에 관한 법률
- 법원 양식 및 작성례
- 개인정보 보호법

---

## 📊 프로젝트 통계

- **총 컴포넌트**: 50+ (페이지 8개 + UI 40+)
- **총 코드 라인**: ~5,000 lines
- **지원 파일 형식**: 8가지 (Excel, PDF, Word, HWP, 이미지)
- **AI 모델**: 2개 (GPT-4o, Upstage Solar)
- **문서 생성 시간**: 평균 3분
- **다크모드**: 완벽 지원 (100%)
- **반응형**: 모든 디바이스 지원

---

**마지막 업데이트**: 2025-10-14  
**버전**: 1.0.0  
**상태**: MVP 완성 (프론트엔드)

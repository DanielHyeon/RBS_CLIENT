# 다크 모드 구현 가이드

## 구현 완료 항목

### 1. 핵심 시스템
- ✅ ThemeProvider: React Context 기반 테마 관리
- ✅ ThemeToggle: 라이트/다크 모드 토글 버튼 컴포넌트
- ✅ localStorage 연동: 사용자 테마 설정 저장
- ✅ 자동 클래스 적용: `<html>` 태그에 dark 클래스 자동 추가/제거

### 2. 업데이트된 컴포넌트
- ✅ App.tsx: ThemeProvider로 전체 앱 래핑
- ✅ LandingPage: 완전한 다크 모드 지원
- ✅ CorporateDashboard: 헤더 및 카드 다크 모드 적용
- ✅ PersonalDashboard: 헤더 다크 모드 시작

### 3. Tailwind 다크 모드 클래스 패턴

```tsx
// 배경색
className="bg-white dark:bg-slate-900"
className="bg-slate-50 dark:bg-slate-950"
className="bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900"

// 텍스트 색상
className="text-slate-900 dark:text-slate-100"  // 헤딩
className="text-slate-600 dark:text-slate-400"  // 본문
className="text-slate-700 dark:text-slate-300"  // 레이블

// 보더
className="border-slate-200 dark:border-slate-800"

// 아이콘 배경
className="bg-blue-100 dark:bg-blue-900/30"

// 카드
className="bg-white dark:bg-slate-800"

// 경고/알림
className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
```

### 4. 사용 방법

```tsx
import { ThemeToggle } from './ThemeToggle';

// 헤더에 토글 버튼 추가
<div className="flex items-center gap-3">
  <ThemeToggle />
  <Button>다른 버튼</Button>
</div>
```

### 5. 다크 모드 색상 가이드

| 요소 | 라이트 모드 | 다크 모드 |
|------|------------|----------|
| 메인 배경 | bg-slate-50 | dark:bg-slate-950 |
| 카드 배경 | bg-white | dark:bg-slate-900 |
| 보조 배경 | bg-slate-100 | dark:bg-slate-800 |
| 제목 텍스트 | text-slate-900 | dark:text-slate-100 |
| 본문 텍스트 | text-slate-600 | dark:text-slate-400 |
| 보더 | border-slate-200 | dark:border-slate-800 |

### 6. 남은 작업 (선택사항)

아래 컴포넌트들은 같은 패턴을 적용하면 됩니다:

- [ ] ProjectDetail.tsx
- [ ] ExcelMapping.tsx
- [ ] DocumentGeneration.tsx
- [ ] QualityReport.tsx
- [ ] TemplateManager.tsx
- [ ] 모든 다이얼로그/모달

**패턴 예시:**
```tsx
// Before
<Card className="p-6">
  <h3 className="text-slate-900">제목</h3>
  <p className="text-slate-600">내용</p>
</Card>

// After
<Card className="p-6 bg-white dark:bg-slate-900">
  <h3 className="text-slate-900 dark:text-slate-100">제목</h3>
  <p className="text-slate-600 dark:text-slate-400">내용</p>
</Card>
```

### 7. 테스트 방법

1. 앱 실행 후 헤더의 달/해 아이콘 클릭
2. 테마가 즉시 전환되는지 확인
3. 페이지 새로고침 후 테마가 유지되는지 확인
4. 모든 페이지 탐색하며 시각적 불일치 확인

### 8. 브라우저 호환성

- ✅ Chrome/Edge: 완전 지원
- ✅ Firefox: 완전 지원  
- ✅ Safari: 완전 지원
- ✅ 모바일 브라우저: 완전 지원

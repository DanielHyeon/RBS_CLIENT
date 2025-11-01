import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileSpreadsheet, FileText, AlertCircle, Download, Play, CheckCircle2, Clock, Upload, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ThemeToggle } from './ThemeToggle';

export function ProjectDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // 프로젝트 타입 구분 (URL에 'personal'이 포함되어 있으면 개인 회생)
  const isPersonal = id?.includes('personal');

  const mockCorporateProject = {
    id,
    name: '(주)테크솔루션 회생신청',
    company: '(주)테크솔루션',
    type: '회생' as const,
    status: '진행중' as const,
    court: '서울회생법원',
    created: '2025-10-10',
    domain: 'corporate' as const,
    files: [
      { name: '재무상태표_2023.xlsx', type: 'excel', status: 'processed', size: '245KB' },
      { name: '손익계산서_2022-2024.xlsx', type: 'excel', status: 'processed', size: '189KB' },
      { name: '채권자목록.xlsx', type: 'excel', status: 'warning', size: '67KB', issue: '3개 행 검증 필요' },
      { name: '현금흐름표.xlsx', type: 'excel', status: 'processed', size: '134KB' }
    ],
    documents: [
      { name: '회생계획안 초안', status: 'generated', version: 'v2.1', date: '2025-10-12' },
      { name: '채권자목록', status: 'generated', version: 'v1.0', date: '2025-10-11' },
      { name: '재무현황표', status: 'draft', version: 'v1.0', date: '2025-10-10' }
    ]
  };

  const mockPersonalProject = {
    id,
    name: '김철수 개인회생 신청',
    company: '김철수 (개인)',
    type: '회생' as const,
    status: '진행중' as const,
    court: '서울중앙지방법원',
    created: '2025-10-14',
    domain: 'personal' as const,
    files: [
      { name: '급여명세서_2024.xlsx', type: 'excel', status: 'processed', size: '85KB' },
      { name: '통장거래내역.xlsx', type: 'excel', status: 'processed', size: '156KB' },
      { name: '채권자목록.xlsx', type: 'excel', status: 'processed', size: '42KB' },
      { name: '신용카드내역.xlsx', type: 'excel', status: 'processed', size: '67KB' }
    ],
    documents: [
      { name: '개인회생 변제계획안', status: 'generated', version: 'v1.0', date: '2025-10-14' },
      { name: '채권자목록', status: 'generated', version: 'v1.0', date: '2025-10-14' },
      { name: '소명서', status: 'draft', version: 'v1.0', date: '2025-10-14' }
    ]
  };

  const mockProject = isPersonal ? mockPersonalProject : mockCorporateProject;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate(isPersonal ? '/personal' : '/corporate')}
                className="text-slate-600 dark:text-slate-400"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                목록으로
              </Button>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  isPersonal 
                    ? 'bg-emerald-100 dark:bg-emerald-900/30' 
                    : 'bg-blue-100 dark:bg-blue-900/30'
                }`}>
                  {isPersonal ? (
                    <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  )}
                </div>
                <div>
                  <h1 className="text-slate-900 dark:text-slate-100">{mockProject.name}</h1>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{mockProject.court} · {mockProject.created}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Badge variant={isPersonal ? "outline" : "default"} className={
                isPersonal 
                  ? "border-emerald-500 dark:border-emerald-600 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30"
                  : ""
              }>
                {isPersonal ? '개인' : '기업'} {mockProject.type}
              </Badge>
              <Badge variant="outline" className="border-blue-500 dark:border-blue-600 text-blue-700 dark:text-blue-400">
                {mockProject.status}
              </Badge>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                전체 다운로드
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="files">파일 관리</TabsTrigger>
            <TabsTrigger value="documents">생성 문서</TabsTrigger>
            <TabsTrigger value="pipeline">작업 진행</TabsTrigger>
            <TabsTrigger value="audit">감사 로그</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Pipeline Status */}
            <Card className="p-6 bg-white dark:bg-slate-900">
              <h3 className="text-slate-900 dark:text-slate-100 mb-4">AI 작업 진행 상태</h3>
              <div className="space-y-4">
                {(isPersonal ? [
                  { step: '파일 업로드', status: 'complete', progress: 100 },
                  { step: '데이터 추출 및 분석', status: 'complete', progress: 100 },
                  { step: '가처분소득 계산', status: 'complete', progress: 100 },
                  { step: '채권자별 변제율 산정', status: 'inProgress', progress: 75 },
                  { step: 'AI 내용 준비', status: 'pending', progress: 0 },
                  { step: '변제계획안 생성', status: 'pending', progress: 0 },
                  { step: '문서 양식 작성', status: 'pending', progress: 0 },
                  { step: '품질 확인 및 마무리', status: 'pending', progress: 0 }
                ] : [
                  { step: '파일 업로드', status: 'complete', progress: 100 },
                  { step: '데이터 추출 및 확인', status: 'complete', progress: 100 },
                  { step: '데이터 정리 및 정규화', status: 'complete', progress: 100 },
                  { step: '재무 지표 분석 (DSCR, D/E)', status: 'inProgress', progress: 75 },
                  { step: 'AI 내용 준비', status: 'pending', progress: 0 },
                  { step: '문서 서술형 생성', status: 'pending', progress: 0 },
                  { step: '문서 양식 작성', status: 'pending', progress: 0 },
                  { step: '품질 확인 및 마무리', status: 'pending', progress: 0 }
                ]).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.status === 'complete' ? 'bg-emerald-100' :
                      item.status === 'inProgress' ? 'bg-blue-100' :
                      'bg-slate-100'
                    }`}>
                      {item.status === 'complete' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : item.status === 'inProgress' ? (
                        <Clock className="w-5 h-5 text-blue-600 animate-pulse" />
                      ) : (
                        <div className="w-2 h-2 bg-slate-400 rounded-full" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-700">{item.step}</span>
                        <span className="text-xs text-slate-500">{item.progress}%</span>
                      </div>
                      <Progress value={item.progress} className="h-1.5" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card
                className="p-6 cursor-pointer hover:shadow-lg transition-all bg-white dark:bg-slate-900"
                onClick={() => navigate(`/project/${id}/upload`)}
              >
                <Upload className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-3" />
                <h4 className="text-slate-900 dark:text-slate-100 mb-2">파일 업로드</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  엑셀, PDF, 한글, 워드, 이미지 등 업로드
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  업로드하기
                </Button>
              </Card>

              <Card
                className="p-6 cursor-pointer hover:shadow-lg transition-all bg-white dark:bg-slate-900"
                onClick={() => navigate(`/project/${id}/generate`)}
              >
                <FileText className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mb-3" />
                <h4 className="text-slate-900 dark:text-slate-100 mb-2">문서 생성 실행</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  AI 문서 자동 생성
                </p>
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  size="sm"
                >
                  <Play className="w-4 h-4 mr-2" />
                  실행
                </Button>
              </Card>

              <Card
                className="p-6 cursor-pointer hover:shadow-lg transition-all bg-white dark:bg-slate-900"
                onClick={() => navigate(`/project/${id}/quality`)}
              >
                <AlertCircle className="w-10 h-10 text-amber-600 dark:text-amber-500 mb-3" />
                <h4 className="text-slate-900 dark:text-slate-100 mb-2">품질 리포트</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  누락·모순·이상치 자동 확인 결과
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  확인하기
                </Button>
              </Card>
            </div>

            {/* Warnings */}
            <Card className="p-6 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-amber-900 dark:text-amber-300 mb-2">
                    확인 필요 항목 ({isPersonal ? '2건' : '3건'})
                  </h4>
                  <ul className="space-y-2 text-sm text-amber-800 dark:text-amber-300">
                    {isPersonal ? (
                      <>
                        <li className="text-amber-800 dark:text-amber-300">채권자목록.xlsx: 2개 행의 원금 금액 확인 필요</li>
                        <li className="text-amber-800 dark:text-amber-300">급여명세서: 최근 3개월 급여 변동폭 확인 필요</li>
                      </>
                    ) : (
                      <>
                        <li className="text-amber-800 dark:text-amber-300">채권자목록.xlsx: 3개 행의 채권자명 중복 가능성</li>
                        <li className="text-amber-800 dark:text-amber-300">재무상태표 2022년도: 단기차입금 금액 전년 대비 300% 증가 (이상치)</li>
                        <li className="text-amber-800 dark:text-amber-300">현금흐름표: 4월~6월 영업현금흐름 연속 마이너스</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Files Tab */}
          <TabsContent value="files" className="space-y-6">
            <Card className="p-6 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-slate-900 dark:text-slate-100">업로드된 파일 ({mockProject.files.length})</h3>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Upload className="w-4 h-4 mr-2" />
                  파일 추가
                </Button>
              </div>

              <div className="space-y-3">
                {mockProject.files.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <FileSpreadsheet className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-sm text-slate-900 dark:text-slate-100">{file.name}</span>
                          {file.status === 'processed' && (
                            <Badge variant="outline" className="border-emerald-500 text-emerald-700 text-xs">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              처리완료
                            </Badge>
                          )}
                          {file.status === 'warning' && (
                            <Badge variant="outline" className="border-amber-500 text-amber-700 text-xs">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              검증필요
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                          <span>{file.size}</span>
                          {file.issue && <span className="text-amber-700 dark:text-amber-400">{file.issue}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/project/${id}/excel`)}
                      >
                        매핑 확인
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <Card className="p-6 bg-white dark:bg-slate-900">
              <h3 className="text-slate-900 dark:text-slate-100 mb-6">생성된 문서</h3>
              <div className="space-y-3">
                {mockProject.documents.map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-sm text-slate-900 dark:text-slate-100">{doc.name}</span>
                          <Badge variant="secondary" className="text-xs">
                            {doc.version}
                          </Badge>
                          {doc.status === 'generated' && (
                            <Badge variant="outline" className="border-emerald-500 text-emerald-700 text-xs">
                              완성
                            </Badge>
                          )}
                          {doc.status === 'draft' && (
                            <Badge variant="outline" className="border-slate-400 text-slate-700 text-xs">
                              초안
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-slate-600 dark:text-slate-400">{doc.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        워드
                      </Button>
                      <Button variant="outline" size="sm">
                        PDF
                      </Button>
                      <Button variant="ghost" size="sm">
                        미리보기
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Pipeline Tab */}
          <TabsContent value="pipeline" className="space-y-6">
            <Card className="p-6 bg-white dark:bg-slate-900">
              <h3 className="text-slate-900 dark:text-slate-100 mb-4">AI 작업 진행 상세</h3>
              <div className="space-y-6">
                {[
                  {
                    node: 'ingest_files',
                    name: '파일 수집',
                    status: 'complete',
                    duration: '2.3초',
                    details: '4개 파일 S3 업로드, SHA256 해시 생성'
                  },
                  {
                    node: 'extract_excel',
                    name: '엑셀 데이터 추출',
                    status: 'complete',
                    duration: '8.7초',
                    details: '15개 시트 분석 및 표준 형식으로 변환'
                  },
                  {
                    node: 'validate_normalize',
                    name: '확인 및 정리',
                    status: 'complete',
                    duration: '4.1초',
                    details: '데이터 규칙 적용, 계정과목 매핑 (234개 행)'
                  },
                  {
                    node: 'feature_engineering',
                    name: '재무지표 분석',
                    status: 'inProgress',
                    duration: '실행 중...',
                    details: 'DSCR, D/E, LTV, 현금흐름 분석, 위험요소 탐지'
                  }
                ].map((step, idx) => (
                  <div key={idx} className="border-l-4 border-slate-200 dark:border-slate-700 pl-6 relative">
                    <div className={`absolute -left-2.5 top-1.5 w-4 h-4 rounded-full ${
                      step.status === 'complete' ? 'bg-emerald-500' :
                      step.status === 'inProgress' ? 'bg-blue-500 animate-pulse' :
                      'bg-slate-300 dark:bg-slate-600'
                    }`} />
                    <div className="mb-2 flex items-center gap-3">
                      <span className="text-sm text-slate-900 dark:text-slate-100">{step.name}</span>
                      <code className="text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {step.node}
                      </code>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{step.duration}</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{step.details}</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Audit Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card className="p-6 bg-white dark:bg-slate-900">
              <h3 className="text-slate-900 dark:text-slate-100 mb-4">감사 추적 로그</h3>
              <div className="space-y-3">
                {[
                  { time: '2025-10-12 14:23:15', action: 'feature_engineering 실행', user: 'system', hash: 'a3f5c8...' },
                  { time: '2025-10-12 14:20:42', action: 'validate_normalize 완료', user: 'system', hash: '7b2e91...' },
                  { time: '2025-10-12 14:18:03', action: 'extract_excel 완료', user: 'system', hash: 'd9c4a6...' },
                  { time: '2025-10-12 14:15:30', action: '파일 업로드: 채권자목록.xlsx', user: 'user@law.com', hash: '2f8d3a...' }
                ].map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded text-sm">
                    <div className="flex items-center gap-4 flex-1">
                      <span className="text-xs text-slate-500 dark:text-slate-400 w-36">{log.time}</span>
                      <span className="text-slate-700 dark:text-slate-300">{log.action}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-slate-600 dark:text-slate-400">{log.user}</span>
                      <code className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {log.hash}
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

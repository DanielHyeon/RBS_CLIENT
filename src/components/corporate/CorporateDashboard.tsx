import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, FileText, Building2, TrendingUp, AlertCircle, Clock, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ThemeToggle } from '../ThemeToggle';

interface Project {
  id: string;
  name: string;
  company: string;
  type: '회생' | '파산';
  status: '진행중' | '검토중' | '완료';
  progress: number;
  created: string;
  court: string;
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: '(주)테크솔루션 회생신청',
    company: '(주)테크솔루션',
    type: '회생',
    status: '진행중',
    progress: 65,
    created: '2025-10-10',
    court: '서울회생법원'
  },
  {
    id: '2',
    name: '○○제조 파산신청',
    company: '○○제조',
    type: '파산',
    status: '검토중',
    progress: 30,
    created: '2025-10-08',
    court: '대전지방법원'
  }
];

export function CorporateDashboard() {
  const navigate = useNavigate();
  const [projects] = useState<Project[]>(mockProjects);
  const [showNewProjectDialog, setShowNewProjectDialog] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="text-slate-600 dark:text-slate-400"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                홈으로
              </Button>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h1 className="text-slate-900 dark:text-slate-100">기업 회생·파산</h1>
                  <p className="text-xs text-slate-600 dark:text-slate-400">복잡한 기업 절차 문서 자동화</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                onClick={() => setShowNewProjectDialog(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                새 사건 등록
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-white dark:bg-slate-900">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">총 사건</span>
              <FileText className="w-5 h-5 text-slate-400 dark:text-slate-500" />
            </div>
            <div className="text-slate-900 dark:text-slate-100">12건</div>
          </Card>
          <Card className="p-6 bg-white dark:bg-slate-900">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">진행중</span>
              <Clock className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-slate-900 dark:text-slate-100">5건</div>
          </Card>
          <Card className="p-6 bg-white dark:bg-slate-900">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">완료</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="text-slate-900 dark:text-slate-100">7건</div>
          </Card>
          <Card className="p-6 bg-white dark:bg-slate-900">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">평균 처리시간</span>
              <TrendingUp className="w-5 h-5 text-violet-500" />
            </div>
            <div className="text-slate-900 dark:text-slate-100">2.3일</div>
          </Card>
        </div>

        {/* Quick Start Guide */}
        <Card className="p-6 mb-8 bg-gradient-to-br from-blue-50 to-slate-50 dark:from-blue-950/30 dark:to-slate-900 border-blue-200 dark:border-blue-900">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileSpreadsheet className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-slate-900 dark:text-slate-100 mb-2">AI 기반 자동 문서 생성 프로세스</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                재무제표, 채권자목록, 증빙서류 등 필요한 파일만 준비하시면, AI가 법원 양식에 맞는 완성된 문서를 생성합니다.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-xs text-blue-600 dark:text-blue-400">1</div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">파일 업로드</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-xs text-blue-600 dark:text-blue-400">2</div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">데이터 매핑</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-xs text-blue-600 dark:text-blue-400">3</div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">자동 분석</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-xs text-blue-600 dark:text-blue-400">4</div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">문서 생성</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-xs text-blue-600 dark:text-blue-400">5</div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">품질 검증</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Projects List */}
        <div className="mb-6">
          <h2 className="text-slate-900 dark:text-slate-100 mb-4">진행 중인 사건</h2>
        </div>

        <div className="space-y-4">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="p-6 hover:shadow-lg transition-all cursor-pointer bg-white dark:bg-slate-900"
              onClick={() => navigate(`/project/${project.id}`)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-slate-900 dark:text-slate-100">{project.name}</h3>
                    <Badge variant={project.type === '회생' ? 'default' : 'secondary'}>
                      {project.type}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={
                        project.status === '완료'
                          ? 'border-emerald-500 text-emerald-700'
                          : project.status === '진행중'
                          ? 'border-blue-500 text-blue-700'
                          : 'border-amber-500 text-amber-700'
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      {project.company}
                    </span>
                    <span>{project.court}</span>
                    <span>{project.created}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  상세보기
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">문서 생성 진행률</span>
                  <span className="text-slate-900 dark:text-slate-100">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>

              {project.progress < 100 && (
                <div className="mt-4 flex items-start gap-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                  <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-amber-800 dark:text-amber-300">재무제표 2022년도 데이터 누락 확인 필요</p>
                    <p className="text-amber-600 dark:text-amber-400 text-xs mt-1">파일 업로드 단계에서 추가로 업로드하세요.</p>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Empty State for Demo */}
        {projects.length === 0 && (
          <Card className="p-12 text-center bg-white dark:bg-slate-900">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-slate-400 dark:text-slate-500" />
            </div>
            <h3 className="text-slate-900 dark:text-slate-100 mb-2">등록된 사건이 없습니다</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              새 사건을 등록하고 AI 문서 생성을 시작하세요.
            </p>
            <Button
              onClick={() => setShowNewProjectDialog(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              첫 사건 등록
            </Button>
          </Card>
        )}
      </div>

      {/* New Project Dialog - Simplified for demo */}
      {showNewProjectDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <Card className="w-full max-w-2xl p-6 bg-white dark:bg-slate-900">
            <h2 className="text-slate-900 dark:text-slate-100 mb-6">새 사건 등록</h2>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm text-slate-700 dark:text-slate-300 mb-2">사건명</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="예: (주)OO 회생신청"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-700 dark:text-slate-300 mb-2">절차 유형</label>
                  <select className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>회생</option>
                    <option>파산</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-700 dark:text-slate-300 mb-2">관할법원</label>
                  <select className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>서울회생법원</option>
                    <option>서울중앙지방법원</option>
                    <option>대전지방법원</option>
                    <option>부산지방법원</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowNewProjectDialog(false)}
              >
                취소
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  setShowNewProjectDialog(false);
                  navigate('/project/new/upload');
                }}
              >
                생성 및 파일 업로드
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

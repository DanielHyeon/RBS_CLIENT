import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Play, Download, Eye, RefreshCw, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { ThemeToggle } from './ThemeToggle';

export function DocumentGeneration() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);

    const steps = [
      { label: 'AI 내용 준비', duration: 2000 },
      { label: '서술형 문단 생성 (AI)', duration: 8000 },
      { label: '문서 양식 작성', duration: 3000 },
      { label: '품질 확인', duration: 2000 },
      { label: 'PDF 변환', duration: 2000 }
    ];

    let totalDuration = 0;
    steps.forEach((step, idx) => {
      setTimeout(() => {
        setCurrentStep(step.label);
        setProgress((idx + 1) * 20);
        if (idx === steps.length - 1) {
          setTimeout(() => {
            setIsGenerating(false);
            setProgress(100);
          }, step.duration);
        }
      }, totalDuration);
      totalDuration += step.duration;
    });
  };

  const mockTemplates = [
    {
      id: 1,
      name: '회생계획안 초안',
      court: '서울회생법원',
      sections: ['당사 개요', '부실 발생 경위', '재무현황 요약', '채무재조정안', '영업정상화 계획', '자금수지표', '위험요인 및 대응'],
      estimatedPages: 45
    },
    {
      id: 2,
      name: '채권자목록',
      court: '공통',
      sections: ['채권자 정보 테이블', '담보권 현황', '총계'],
      estimatedPages: 8
    },
    {
      id: 3,
      name: '재무현황표',
      court: '공통',
      sections: ['재무상태표', '손익계산서', '현금흐름표', '주요 재무비율'],
      estimatedPages: 12
    }
  ];

  const [selectedTemplates, setSelectedTemplates] = useState<number[]>([1, 2, 3]);

  const toggleTemplate = (id: number) => {
    if (selectedTemplates.includes(id)) {
      setSelectedTemplates(selectedTemplates.filter(t => t !== id));
    } else {
      setSelectedTemplates([...selectedTemplates, id]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate(`/project/${id}`)}
                className="text-slate-600 dark:text-slate-400"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                프로젝트로
              </Button>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
              <div>
                <h1 className="text-slate-900 dark:text-slate-100">AI 문서 생성</h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">AI를 활용한 자동 문서 생성</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Pipeline Status */}
        {isGenerating && (
          <Card className="p-6 mb-8 bg-gradient-to-br from-blue-50 to-slate-50 dark:from-blue-950/30 dark:to-slate-900 border-blue-200 dark:border-blue-900">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <RefreshCw className="w-6 h-6 text-white animate-spin" />
              </div>
              <div className="flex-1">
                <h3 className="text-slate-900 dark:text-slate-100 mb-2">AI 문서 생성 중...</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{currentStep}</p>
                <Progress value={progress} className="h-2 mb-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400">{progress}% 완료</p>
              </div>
            </div>
          </Card>
        )}

        {/* Success State */}
        {!isGenerating && progress === 100 && (
          <Card className="p-6 mb-8 bg-gradient-to-br from-emerald-50 to-slate-50 dark:from-emerald-950/30 dark:to-slate-900 border-emerald-200 dark:border-emerald-900">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-emerald-900 dark:text-emerald-300 mb-2">문서 생성 완료!</h3>
                <p className="text-sm text-emerald-800 dark:text-emerald-300 mb-4">
                  {selectedTemplates.length}개 문서가 성공적으로 생성되었습니다. 품질 검증을 통과했으며 다운로드 가능합니다.
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="border-emerald-600 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
                    onClick={() => navigate(`/project/${id}/quality`)}
                  >
                    <AlertCircle className="w-4 h-4 mr-2" />
                    품질 리포트 확인
                  </Button>
                  <Button
                    variant="outline"
                    className="border-emerald-600 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    전체 다운로드 (ZIP)
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Template Selection */}
        <Card className="p-6 mb-8 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-900 dark:text-slate-100 mb-1">생성할 문서 선택</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {selectedTemplates.length}개 선택됨
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedTemplates(mockTemplates.map(t => t.id))}
              >
                전체 선택
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedTemplates([])}
              >
                선택 해제
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            {mockTemplates.map((template) => {
              const isSelected = selectedTemplates.includes(template.id);
              
              return (
                <div
                  key={template.id}
                  className={`p-5 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/30 border-blue-500 dark:border-blue-600 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleTemplate(template.id);
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex items-center pt-1">
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleTemplate(template.id)}
                        className="h-5 w-5"
                      />
                    </div>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isSelected
                        ? 'bg-blue-600'
                        : 'bg-slate-100 dark:bg-slate-700'
                    }`}>
                      <FileText className={`w-5 h-5 ${
                        isSelected ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className={`font-medium ${
                          isSelected 
                            ? 'text-blue-900 dark:text-blue-100' 
                            : 'text-slate-900 dark:text-slate-100'
                        }`}>
                          {template.name}
                        </h4>
                        <Badge 
                          variant={isSelected ? "default" : "secondary"} 
                          className={`text-xs ${
                            isSelected 
                              ? 'bg-blue-600 dark:bg-blue-700 text-white' 
                              : ''
                          }`}
                        >
                          {template.court}
                        </Badge>
                      </div>
                      <p className={`text-sm mb-3 ${
                        isSelected
                          ? 'text-blue-700 dark:text-blue-300'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}>
                        예상 페이지: {template.estimatedPages}쪽
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {template.sections.map((section, idx) => (
                          <span
                            key={idx}
                            className={`text-xs px-2 py-1 rounded ${
                              isSelected
                                ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {section}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // TODO: 미리보기 기능
                      }}
                      className="flex-shrink-0"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* LLM Settings */}
        <Card className="p-6 mb-8 bg-white dark:bg-slate-900">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">AI 설정</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-700 dark:text-slate-300 mb-2">AI 모델</label>
              <select className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>OpenAI GPT-4o (권장 - 한국어 우수)</option>
                <option>Upstage Solar (국내 재무/법률 용어 강점)</option>
                <option>자동 선택 (문서 유형별 최적 모델)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-slate-700 dark:text-slate-300 mb-2">문서 톤 & 스타일</label>
              <select className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>법원 제출용 (공식, 정중)</option>
                <option>상대 변호인용 (전문적, 논리적)</option>
                <option>내부 검토용 (간결, 핵심 위주)</option>
              </select>
            </div>

            <div className="flex items-start gap-3 p-4 bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800 rounded-lg">
              <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1 text-sm">
                <p className="text-violet-900 dark:text-violet-300 mb-1">AI 안전 규칙 자동 적용</p>
                <p className="text-violet-700 dark:text-violet-400">
                  민감정보/허위 생성 금지 규칙
                  <br />
                  불확실한 내용은 "[확인필요]" 표식
                  <br />
                  모든 숫자는 엑셀 출처 명시
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Generated Documents (after generation) */}
        {!isGenerating && progress === 100 && (
          <Card className="p-6 bg-white dark:bg-slate-900">
            <h3 className="text-slate-900 dark:text-slate-100 mb-4">생성된 문서</h3>
            <div className="space-y-3">
              {mockTemplates
                .filter((t) => selectedTemplates.includes(t.id))
                .map((template) => (
                  <div
                    key={template.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-sm text-slate-900 dark:text-slate-100">{template.name}</span>
                          <Badge variant="outline" className="border-emerald-500 text-emerald-700 text-xs">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            생성완료
                          </Badge>
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">
                          {template.estimatedPages}쪽 · 2025-10-14 14:23
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        미리보기
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        워드
                      </Button>
                      <Button variant="outline" size="sm">
                        PDF
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => navigate(`/project/${id}`)}
            disabled={isGenerating}
          >
            프로젝트로 돌아가기
          </Button>
          {!isGenerating && progress < 100 && (
            <Button
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={handleGenerate}
              disabled={selectedTemplates.length === 0}
            >
              <Play className="w-4 h-4 mr-2" />
              AI 문서 생성 시작 ({selectedTemplates.length}개)
            </Button>
          )}
          {!isGenerating && progress === 100 && (
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => navigate(`/project/${id}`)}
            >
              완료 및 프로젝트 보기
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

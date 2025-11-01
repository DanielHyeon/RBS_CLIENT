import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, AlertCircle, CheckCircle2, AlertTriangle, Info, Download, ExternalLink, Shield, Sparkles, TrendingUp, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ThemeToggle } from './ThemeToggle';
import { motion } from 'motion/react';

interface QualityIssue {
  severity: 'error' | 'warning' | 'info';
  category: string;
  title: string;
  description: string;
  source: string;
  suggestion?: string;
}

export function QualityReport() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const mockIssues: QualityIssue[] = [
    {
      severity: 'error',
      category: '데이터 누락',
      title: '채권자 영문명 누락 (5건)',
      description: '채권자목록 파일의 5개 행에서 영문명이 누락되었습니다.',
      source: '채권자목록.xlsx, E열 (6, 12, 15, 18, 22행)',
      suggestion: '원본 파일을 수정하거나, 문서 생성 전 수동 입력이 필요합니다.'
    },
    {
      severity: 'warning',
      category: '이상치',
      title: '단기차입금 전년 대비 300% 증가',
      description: '2023년 단기차입금이 전년 대비 급격히 증가하여 재무 안정성에 의문이 제기될 수 있습니다.',
      source: '재무상태표_2023.xlsx, B45',
      suggestion: '회생계획안에 차입금 증가 사유를 명확히 서술하는 것이 권장됩니다.'
    },
    {
      severity: 'warning',
      category: '모순',
      title: '채권자명 중복 가능성',
      description: '"○○은행"과 "OO은행"이 동일 채권자일 가능성이 있습니다.',
      source: '채권자목록.xlsx, A3, A7',
      suggestion: '채권자명을 통일하고, 필요시 병합하세요.'
    },
    {
      severity: 'warning',
      category: '현금흐름',
      title: '영업현금흐름 연속 마이너스 (3개월)',
      description: '2024년 4월~6월 영업현금흐름이 연속으로 마이너스를 기록했습니다.',
      source: '현금흐름표.xlsx, C15:C17',
      suggestion: '회생계획안에 현금흐름 개선 계획을 구체적으로 포함하세요.'
    },
    {
      severity: 'info',
      category: '계정 매핑',
      title: '담보유무 필드 자동 변환 완료',
      description: '"유/무" 형식이 아닌 3개 행을 boolean 값으로 자동 변환했습니다.',
      source: '채권자목록.xlsx, D열',
      suggestion: '변환 결과를 확인하시고, 필요시 수동 보정하세요.'
    }
  ];

  const stats = {
    total: mockIssues.length,
    errors: mockIssues.filter(i => i.severity === 'error').length,
    warnings: mockIssues.filter(i => i.severity === 'warning').length,
    info: mockIssues.filter(i => i.severity === 'info').length
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'error':
        return AlertCircle;
      case 'warning':
        return AlertTriangle;
      default:
        return Info;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error':
        return 'red';
      case 'warning':
        return 'amber';
      default:
        return 'blue';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-950 dark:via-blue-950/10 dark:to-slate-950">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b dark:border-slate-800 sticky top-0 z-10">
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
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl blur-lg opacity-50" />
                  <div className="relative w-11 h-11 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-slate-900 dark:text-slate-100 font-semibold">품질 확인 리포트</h1>
                  <p className="text-xs text-slate-600 dark:text-slate-400">누락·모순·이상치 자동 검사</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                리포트 다운로드
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Summary Banner */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="mb-8"
        >
          {stats.errors > 0 ? (
            <Card className="p-8 bg-gradient-to-br from-red-500 to-rose-600 text-white border-0 shadow-2xl shadow-red-500/30 overflow-hidden relative">
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-400/10 rounded-full blur-3xl" />
              </div>
              <div className="relative flex items-start gap-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">
                    {stats.errors}개의 오류 발견
                  </h2>
                  <p className="text-red-100 mb-4">
                    문서 생성 전에 반드시 수정이 필요합니다. 파일을 다시 확인해 주세요.
                  </p>
                  <Button
                    onClick={() => navigate(`/project/${id}/upload`)}
                    className="bg-white text-red-600 hover:bg-red-50"
                  >
                    파일 다시 업로드
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-8 bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-2xl shadow-emerald-500/30 overflow-hidden relative">
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl" />
              </div>
              <div className="relative flex items-start gap-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">
                    품질 확인 통과!
                  </h2>
                  <p className="text-emerald-100 mb-4">
                    치명적인 오류가 발견되지 않았습니다. {stats.warnings}개의 경고를 확인하고 문서 생성을 진행하세요.
                  </p>
                  <Button
                    onClick={() => navigate(`/project/${id}/generate`)}
                    className="bg-white text-emerald-600 hover:bg-emerald-50"
                  >
                    문서 생성 시작
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { icon: AlertCircle, label: '총 이슈', value: stats.total, color: 'slate', bgColor: 'slate' },
            { icon: AlertCircle, label: '오류', value: stats.errors, color: 'red', bgColor: 'red' },
            { icon: AlertTriangle, label: '경고', value: stats.warnings, color: 'amber', bgColor: 'amber' },
            { icon: Info, label: '정보', value: stats.info, color: 'blue', bgColor: 'blue' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
            >
              <Card className="p-6 bg-white dark:bg-slate-900 hover:shadow-xl transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 bg-gradient-to-br from-${stat.bgColor}-100 to-${stat.bgColor}-200 dark:from-${stat.bgColor}-950/50 dark:to-${stat.bgColor}-900/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                  </div>
                  <div className={`text-3xl font-bold text-${stat.color}-600 dark:text-${stat.color}-400`}>
                    {stat.value}
                  </div>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 bg-white dark:bg-slate-900">
            <TabsTrigger value="overview">전체</TabsTrigger>
            <TabsTrigger value="errors">
              오류 ({stats.errors})
            </TabsTrigger>
            <TabsTrigger value="warnings">
              경고 ({stats.warnings})
            </TabsTrigger>
            <TabsTrigger value="validation">확인 규칙</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            {mockIssues.map((issue, idx) => {
              const SeverityIcon = getSeverityIcon(issue.severity);
              const color = getSeverityColor(issue.severity);

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className={`p-6 bg-white dark:bg-slate-900 hover:shadow-xl transition-all border-l-4 ${
                    issue.severity === 'error'
                      ? 'border-l-red-500 dark:border-l-red-600'
                      : issue.severity === 'warning'
                      ? 'border-l-amber-500 dark:border-l-amber-600'
                      : 'border-l-blue-500 dark:border-l-blue-600'
                  }`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br from-${color}-100 to-${color}-200 dark:from-${color}-950/50 dark:to-${color}-900/50 flex items-center justify-center flex-shrink-0`}>
                        <SeverityIcon className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                                {issue.title}
                              </h4>
                              <Badge
                                variant="secondary"
                                className={`text-xs ${
                                  issue.severity === 'error'
                                    ? 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400'
                                    : issue.severity === 'warning'
                                    ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                                    : 'bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400'
                                }`}
                              >
                                {issue.category}
                              </Badge>
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                              {issue.description}
                            </p>
                          </div>
                          <Button variant="ghost" size="sm" className="flex-shrink-0">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <FileText className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">출처</span>
                          </div>
                          <code className="text-sm text-slate-800 dark:text-slate-200">
                            {issue.source}
                          </code>
                        </div>

                        {issue.suggestion && (
                          <div className={`flex items-start gap-3 p-4 rounded-lg ${
                            issue.severity === 'error'
                              ? 'bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900'
                              : issue.severity === 'warning'
                              ? 'bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900'
                              : 'bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900'
                          }`}>
                            <Sparkles className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                              issue.severity === 'error'
                                ? 'text-red-600 dark:text-red-400'
                                : issue.severity === 'warning'
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-blue-600 dark:text-blue-400'
                            }`} />
                            <div className="text-sm">
                              <span className={`font-medium ${
                                issue.severity === 'error'
                                  ? 'text-red-900 dark:text-red-300'
                                  : issue.severity === 'warning'
                                  ? 'text-amber-900 dark:text-amber-300'
                                  : 'text-blue-900 dark:text-blue-300'
                              }`}>
                                해결 방법:{' '}
                              </span>
                              <span className={
                                issue.severity === 'error'
                                  ? 'text-red-800 dark:text-red-300'
                                  : issue.severity === 'warning'
                                  ? 'text-amber-800 dark:text-amber-300'
                                  : 'text-blue-800 dark:text-blue-300'
                              }>
                                {issue.suggestion}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </TabsContent>

          {/* Errors Tab */}
          <TabsContent value="errors" className="space-y-4">
            {mockIssues.filter((i) => i.severity === 'error').length === 0 ? (
              <Card className="p-12 text-center bg-white dark:bg-slate-900">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                  오류가 없습니다!
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                  모든 필수 데이터가 정상적으로 확���되었습니다. 안심하고 문서 생성을 진행하세요.
                </p>
                <Button
                  onClick={() => navigate(`/project/${id}/generate`)}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
                >
                  문서 생성 시작하기
                </Button>
              </Card>
            ) : (
              mockIssues
                .filter((i) => i.severity === 'error')
                .map((issue, idx) => (
                  <Card key={idx} className="p-6 bg-white dark:bg-slate-900 border-l-4 border-l-red-500 dark:border-l-red-600">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-red-100 dark:bg-red-950/50 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
                          {issue.title}
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 mb-3 leading-relaxed">
                          {issue.description}
                        </p>
                        <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg">
                          <code className="text-sm text-slate-800 dark:text-slate-200">
                            {issue.source}
                          </code>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
            )}
          </TabsContent>

          {/* Warnings Tab */}
          <TabsContent value="warnings" className="space-y-4">
            {mockIssues
              .filter((i) => i.severity === 'warning')
              .map((issue, idx) => (
                <Card key={idx} className="p-6 bg-white dark:bg-slate-900 border-l-4 border-l-amber-500 dark:border-l-amber-600">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
                        {issue.title}
                      </h4>
                      <p className="text-slate-700 dark:text-slate-300 mb-3 leading-relaxed">
                        {issue.description}
                      </p>
                      <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg mb-3">
                        <code className="text-sm text-slate-800 dark:text-slate-200">
                          {issue.source}
                        </code>
                      </div>
                      {issue.suggestion && (
                        <div className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                          <span>{issue.suggestion}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
          </TabsContent>

          {/* Validation Rules Tab */}
          <TabsContent value="validation" className="space-y-6">
            <Card className="p-8 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-950/50 dark:to-purple-950/50 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    자동 확인 규칙
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    AI가 자동으로 확인하는 품질 검사 항목
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {[
                  {
                    category: '데이터 무결성',
                    icon: CheckCircle2,
                    color: 'emerald',
                    checks: [
                      '총부채 = 채권자별 부채 합계 (오차 < 1%)',
                      '재무제표 차변 = 대변',
                      '현금흐름 기초 + 증감 = 기말'
                    ]
                  },
                  {
                    category: '이상치 탐지',
                    icon: TrendingUp,
                    color: 'amber',
                    checks: [
                      '전년 대비 200% 이상 증감',
                      '연속 3개월 이상 현금흐름 마이너스',
                      '부채비율 > 500%'
                    ]
                  },
                  {
                    category: '필수 필드',
                    icon: FileText,
                    color: 'blue',
                    checks: [
                      '채권자명, 원금, 이자',
                      '재무제표 연도 정보',
                      '계정과목 코드 매핑'
                    ]
                  },
                  {
                    category: 'Red Flags',
                    icon: AlertCircle,
                    color: 'red',
                    checks: [
                      '단기차입금 비중 급증',
                      '영업이익 마이너스 지속',
                      'DSCR < 1.0 (채무상환능력 부족)'
                    ]
                  }
                ].map((rule, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="border-l-4 border-slate-200 dark:border-slate-700 pl-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 bg-gradient-to-br from-${rule.color}-100 to-${rule.color}-200 dark:from-${rule.color}-950/50 dark:to-${rule.color}-900/50 rounded-xl flex items-center justify-center`}>
                        <rule.icon className={`w-5 h-5 text-${rule.color}-600 dark:text-${rule.color}-400`} />
                      </div>
                      <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {rule.category}
                      </h4>
                    </div>
                    <ul className="space-y-2">
                      {rule.checks.map((check, checkIdx) => (
                        <li key={checkIdx} className="flex items-start gap-3">
                          <CheckCircle2 className={`w-4 h-4 text-${rule.color}-600 dark:text-${rule.color}-400 flex-shrink-0 mt-1`} />
                          <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {check}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-between mt-8"
        >
          <Button
            variant="outline"
            onClick={() => navigate(`/project/${id}`)}
          >
            프로젝트로 돌아가기
          </Button>
          <div className="flex items-center gap-3">
            {stats.errors > 0 && (
              <Button
                variant="outline"
                onClick={() => navigate(`/project/${id}/excel`)}
              >
                엑셀 매핑 확인
              </Button>
            )}
            <Button
              className={
                stats.errors > 0
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white shadow-lg'
              }
              onClick={() => navigate(`/project/${id}/generate`)}
              disabled={stats.errors > 0}
            >
              {stats.errors > 0 ? '오류 해결 후 생성 가능' : '문서 생성 진행'}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

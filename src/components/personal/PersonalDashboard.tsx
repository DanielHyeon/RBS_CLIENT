import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, User, Calculator, CheckCircle, FileText, AlertTriangle, Clock, TrendingUp, Shield, Sparkles, ChevronRight, Upload, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ThemeToggle } from '../ThemeToggle';
import { motion } from 'motion/react';

export function PersonalDashboard() {
  const navigate = useNavigate();
  const [showQuickCheck, setShowQuickCheck] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-slate-50 dark:from-slate-950 dark:via-emerald-950/10 dark:to-slate-950">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b dark:border-slate-800 sticky top-0 z-10">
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
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl blur-lg opacity-50" />
                  <div className="relative w-11 h-11 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                    <User className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-slate-900 dark:text-slate-100 font-semibold">개인 회생·파산</h1>
                  <p className="text-xs text-slate-600 dark:text-slate-400">간편한 개인 절차 문서 자동화</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                variant="outline"
                onClick={() => setShowQuickCheck(true)}
                className="hidden md:flex"
              >
                <Calculator className="w-4 h-4 mr-2" />
                빠른 자가진단
              </Button>
              <Button 
                onClick={() => navigate('/project/personal-new')}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
              >
                <Plus className="w-4 h-4 mr-2" />
                신청서 작성 시작
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="mb-8"
        >
          <Card className="p-8 bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-0 shadow-2xl shadow-emerald-500/30 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl" />
            </div>

            <div className="relative flex items-start justify-between">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">3분 만에 시작하세요</span>
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  간편한 자가진단으로
                  <br />
                  개인회생 가능성을 확인하세요
                </h2>
                <p className="text-emerald-100 mb-6 max-w-2xl">
                  소득·부채·재산·부양가족 정보만 입력하면, AI가 개인회생 적합도와 예상 변제율을 즉시 계산해드립니다.
                </p>
                <Button
                  onClick={() => setShowQuickCheck(true)}
                  size="lg"
                  className="bg-white text-emerald-600 hover:bg-emerald-50 shadow-xl group"
                >
                  <Calculator className="w-5 h-5 mr-2" />
                  무료 자가진단 시작
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div className="hidden lg:block">
                <div className="w-48 h-48 bg-white/10 rounded-3xl backdrop-blur-sm flex items-center justify-center">
                  <Calculator className="w-24 h-24 text-white/50" />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { icon: Clock, label: '평균 처리시간', value: '3분', color: 'emerald' },
            { icon: CheckCircle, label: '성공률', value: '98%', color: 'teal' },
            { icon: Shield, label: '보안 인증', value: '완료', color: 'blue' },
            { icon: TrendingUp, label: '만족도', value: '4.9/5', color: 'violet' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
            >
              <Card className="p-6 bg-white dark:bg-slate-900 hover:shadow-xl transition-all group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br from-${stat.color}-100 to-${stat.color}-200 dark:from-${stat.color}-950/50 dark:to-${stat.color}-900/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">{stat.label}</div>
                    <div className="text-xl font-bold text-slate-900 dark:text-slate-100">{stat.value}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              간단한 5단계로 완성
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              법률 지식이 없어도 쉽게 따라할 수 있습니다
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: 1, title: '자가진단', desc: '회생 가능성 확인', icon: Calculator, status: 'active' },
              { step: 2, title: '서류 준비', desc: '급여·통장·카드내역', icon: FileText, status: 'pending' },
              { step: 3, title: '파일 업로드', desc: '자동 분석 및 검증', icon: Upload, status: 'pending' },
              { step: 4, title: '문서 생성', desc: 'AI 변제계획안 작성', icon: Sparkles, status: 'pending' },
              { step: 5, title: '법원 제출', desc: '문서 다운로드', icon: CheckCircle, status: 'pending' }
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
              >
                <Card className={`p-5 text-center transition-all ${
                  item.status === 'active'
                    ? 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-2 border-emerald-500 dark:border-emerald-600 shadow-lg'
                    : 'bg-white dark:bg-slate-900 hover:shadow-lg'
                }`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 ${
                    item.status === 'active'
                      ? 'bg-gradient-to-br from-emerald-600 to-teal-600 shadow-lg shadow-emerald-500/50'
                      : 'bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700'
                  }`}>
                    <item.icon className={`w-7 h-7 ${
                      item.status === 'active' ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                    }`} />
                  </div>
                  <div className={`text-xs font-medium mb-2 ${
                    item.status === 'active'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}>
                    {item.step}단계
                  </div>
                  <div className={`text-sm mb-1 ${
                    item.status === 'active'
                      ? 'text-slate-900 dark:text-slate-100 font-semibold'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Requirements & Documents */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Requirements */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="p-6 bg-white dark:bg-slate-900 h-full">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                개인회생 요건
              </h3>
              <ul className="space-y-3">
                {[
                  { text: '총부채액 무담보 10억원 이하', check: true },
                  { text: '정기적인 수입이 있을 것', check: true },
                  { text: '파산 원인의 사실이 있을 것', check: true },
                  { text: '면책불허가 사유가 없을 것', check: false }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 group">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      item.check
                        ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                    }`}>
                      {item.check ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <span className="text-xs">?</span>
                      )}
                    </div>
                    <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Prepared Documents */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="p-6 bg-white dark:bg-slate-900 h-full">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                준비 서류
              </h3>
              <ul className="space-y-3">
                {[
                  '급여명세서 (엑셀, PDF, 이미지)',
                  '통장 거래내역 (엑셀, PDF)',
                  '신용카드 내역 (엑셀, PDF)',
                  '4대보험·세금 납부내역 (엑셀, PDF)',
                  '채권자 목록 (엑셀, 워드, 한글)'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                      <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>

        {/* Success Cases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              실제 성공 사례
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              이미 많은 분들이 새로운 시작을 하셨습니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: '김철수 (가명)',
                age: '30대',
                income: '월 250만원',
                debt: '총부채 8,500만원',
                result: '3년 변제, 변제율 35%',
                status: 'success',
                comment: '생각보다 절차가 간단했고, 3개월 만에 인가받았습니다. 새로운 시작을 할 수 있게 되어 감사합니다.'
              },
              {
                name: '이영희 (가명)',
                age: '40대',
                income: '월 180만원',
                debt: '총부채 1억 2,000만원',
                result: '5년 변제, 변제율 28%',
                status: 'success',
                comment: 'AI가 자동으로 계산해줘서 어려움 없이 진행할 수 있었어요. 법률 지식이 없어도 가능했습니다.'
              }
            ].map((c, idx) => (
              <Card key={idx} className="p-6 bg-white dark:bg-slate-900 hover:shadow-xl transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-950/50 dark:to-teal-950/50 rounded-full flex items-center justify-center text-xl">
                      👤
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-slate-900 dark:text-slate-100 font-semibold">{c.name}</h4>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{c.age}</span>
                      </div>
                      <Badge variant="outline" className="border-emerald-500 dark:border-emerald-600 text-emerald-700 dark:text-emerald-400">
                        회생 인가
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">수입</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{c.income}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">부채</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{c.debt}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">결과</div>
                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{c.result}</div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed">
                  "{c.comment}"
                </p>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12"
        >
          <Card className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 text-white border-0 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                지금 바로 시작하세요
              </h3>
              <p className="text-slate-300 mb-8">
                무료 자가진단으로 당신의 개인회생 가능성을 확인해보세요.
                <br />
                법률 전문가가 아니어도 쉽게 진행할 수 있습니다.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  onClick={() => setShowQuickCheck(true)}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-xl group"
                >
                  <Calculator className="w-5 h-5 mr-2" />
                  무료 자가진단 시작
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                >
                  샘플 문서 보기
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Quick Check Modal */}
      {showQuickCheck && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6 overflow-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl my-8"
          >
            <Card className="p-8 bg-white dark:bg-slate-900 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                    빠른 ���가진단
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    3분이면 개인회생 가능성을 확인할 수 있습니다
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowQuickCheck(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  ✕
                </Button>
              </div>

              <div className="space-y-6">
                {/* Income */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    월 평균 수입 (세후) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="예: 2,500,000"
                    />
                    <span className="absolute right-4 top-3.5 text-sm text-slate-500">원</span>
                  </div>
                </div>

                {/* Debt */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    총 부채액 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="예: 85,000,000"
                    />
                    <span className="absolute right-4 top-3.5 text-sm text-slate-500">원</span>
                  </div>
                </div>

                {/* Assets */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    보유 재산 (부동산, 자동차 등)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="예: 15,000,000"
                    />
                    <span className="absolute right-4 top-3.5 text-sm text-slate-500">원</span>
                  </div>
                </div>

                {/* Dependents */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    부양가족 수
                  </label>
                  <select className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option>0명</option>
                    <option>1명</option>
                    <option>2명</option>
                    <option>3명</option>
                    <option>4명 이상</option>
                  </select>
                </div>

                {/* Mock Result */}
                <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-2 border-emerald-500 dark:border-emerald-600">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <CheckCircle className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-emerald-900 dark:text-emerald-300 mb-2">
                        개인회생 신청 가능
                      </h4>
                      <p className="text-sm text-emerald-800 dark:text-emerald-300 mb-4">
                        입력하신 정보를 바탕으로 개인회생 절차가 적합한 것으로 판단됩니다.
                      </p>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-white/50 dark:bg-slate-800/50 p-3 rounded-lg">
                          <div className="text-xs text-emerald-700 dark:text-emerald-400 mb-1">예상 변제기간</div>
                          <div className="text-lg font-bold text-emerald-900 dark:text-emerald-300">3~5년</div>
                        </div>
                        <div className="bg-white/50 dark:bg-slate-800/50 p-3 rounded-lg">
                          <div className="text-xs text-emerald-700 dark:text-emerald-400 mb-1">예상 변제율</div>
                          <div className="text-lg font-bold text-emerald-900 dark:text-emerald-300">30~40%</div>
                        </div>
                        <div className="bg-white/50 dark:bg-slate-800/50 p-3 rounded-lg">
                          <div className="text-xs text-emerald-700 dark:text-emerald-400 mb-1">월 예상 변제액</div>
                          <div className="text-lg font-bold text-emerald-900 dark:text-emerald-300">약 45만원</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="flex gap-3 justify-end mt-8">
                <Button
                  variant="outline"
                  onClick={() => setShowQuickCheck(false)}
                >
                  닫기
                </Button>
                <Button
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
                  onClick={() => {
                    setShowQuickCheck(false);
                    // personal-new라는 ID를 사용하여 개인 프로젝트임을 구분
                    navigate('/project/personal-new');
                  }}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  신청서 작성 시작
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
}

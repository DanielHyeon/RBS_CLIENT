import { useNavigate } from 'react-router-dom';
import { Building2, User, FileText, BarChart3, Shield, Zap, CheckCircle, ArrowRight, Sparkles, Clock, Users, Award, ChevronRight, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ThemeToggle } from './ThemeToggle';
import { motion } from 'motion/react';

export function LandingPage() {
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50 border-slate-200 dark:border-slate-800"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl blur-lg opacity-50" />
                <div className="relative w-11 h-11 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-slate-900 dark:text-slate-100 font-semibold">법률문서 AI</h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">회생·파산 자동화</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="ghost" className="text-slate-600 dark:text-slate-400 hidden md:flex">
                로그인
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white shadow-lg shadow-blue-500/30">
                무료로 시작하기
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-violet-50 to-slate-50 dark:from-blue-950/20 dark:via-violet-950/20 dark:to-slate-950" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-400/20 dark:bg-violet-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-6 py-20 md:py-32">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-violet-100 dark:from-blue-950/50 dark:to-violet-950/50 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full border border-blue-200/50 dark:border-blue-800/50 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">AI 기반 자동 문서 생성</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6 leading-tight"
            >
              회생·파산 법률문서,
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
                AI가 3분 만에 완성합니다
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              엑셀 파일만 업로드하면 법원 양식에 맞는 완벽한 문서가 자동 생성됩니다.
              전문가 수준의 품질을 누구나 쉽게.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all px-8 group"
              >
                <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                무료로 시작하기
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 group"
              >
                <FileText className="w-5 h-5 mr-2" />
                작동 원리 보기
                <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm"
            >
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
                <span>법원 양식 100% 준수</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Shield className="w-5 h-5 text-blue-600 dark:text-blue-500" />
                <span>전문가 검증 완료</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Clock className="w-5 h-5 text-violet-600 dark:text-violet-500" />
                <span>평균 3분 소요</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '1,200+', label: '활성 사용자' },
              { icon: FileText, value: '5,400+', label: '생성된 문서' },
              { icon: Award, value: '98%', label: '만족도' },
              { icon: Clock, value: '2.8분', label: '평균 처리시간' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-950/50 dark:to-violet-950/50 rounded-2xl flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Selection Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-950 dark:via-blue-950/10 dark:to-slate-950">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              당신의 상황에 맞는 솔루션
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              기업부터 개인까지, 각각의 상황에 최적화된 문서 생성 시스템
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Corporate Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <Card
                className="group relative overflow-hidden p-8 cursor-pointer border-2 hover:border-blue-500 dark:hover:border-blue-600 transition-all bg-white dark:bg-slate-900 h-full"
                onClick={() => navigate('/corporate')}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-violet-500/5 dark:from-blue-600/10 dark:to-violet-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="relative inline-block">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-violet-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                      <div className="relative w-16 h-16 bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-950/50 dark:to-violet-950/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Building2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                    기업 회생·파산
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    회생계획안, 채권자목록, 조사보고서 등 복잡한 기업 문서를 AI가 자동으로 생성합니다.
                  </p>

                  <div className="space-y-3 mb-8">
                    {[
                      '다년도 재무제표 자동 분석',
                      'DSCR, D/E 등 핵심 지표 계산',
                      '채무재조정 시나리오 생성',
                      '법원 양식 완벽 준수'
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white shadow-lg group-hover:shadow-xl transition-all"
                  >
                    기업 문서 생성 시작
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Personal Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <Card
                className="group relative overflow-hidden p-8 cursor-pointer border-2 hover:border-emerald-500 dark:hover:border-emerald-600 transition-all bg-white dark:bg-slate-900 h-full"
                onClick={() => navigate('/personal')}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 dark:from-emerald-600/10 dark:to-teal-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="relative inline-block">
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                      <div className="relative w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-950/50 dark:to-teal-950/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <User className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                    개인 회생·파산
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    변제계획안, 소명서 등 개인 절차 서류를 3분 만에 간편하게 작성합니다.
                  </p>

                  <div className="space-y-3 mb-8">
                    {[
                      '3분 자가진단으로 빠른 시작',
                      '가처분소득 자동 계산',
                      '채권자별 변제율 산정',
                      '급여·통장내역 자동 정리'
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg group-hover:shadow-xl transition-all"
                  >
                    개인 문서 생성 시작
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              간단한 3단계로 완성
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              복잡한 설정 없이 누구나 쉽게 사용할 수 있습니다
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: '파일 업로드',
                  description: '재무제표, 채권자목록, 증빙서류 등을 드래그앤드롭으로 업로드하세요.',
                  icon: FileText,
                  color: 'blue'
                },
                {
                  step: '02',
                  title: 'AI 자동 분석',
                  description: 'AI가 데이터를 검증하고 핵심 지표를 자동으로 계산합니다.',
                  icon: Sparkles,
                  color: 'violet'
                },
                {
                  step: '03',
                  title: '문서 다운로드',
                  description: '법원 양식에 맞춘 완성된 워드/PDF 문서를 즉시 다운로드하세요.',
                  icon: BarChart3,
                  color: 'emerald'
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  {idx < 2 && (
                    <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-slate-300 to-transparent dark:from-slate-700" />
                  )}
                  
                  <Card className="p-6 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 h-full hover:shadow-xl transition-all">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br from-${item.color}-100 to-${item.color}-200 dark:from-${item.color}-950/50 dark:to-${item.color}-900/50 flex items-center justify-center mb-4`}>
                      <item.icon className={`w-6 h-6 text-${item.color}-600 dark:text-${item.color}-400`} />
                    </div>
                    <div className={`text-4xl font-bold bg-gradient-to-r from-${item.color}-600 to-${item.color}-700 bg-clip-text text-transparent mb-3`}>
                      {item.step}
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30 dark:from-slate-950 dark:to-blue-950/10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              왜 법률문서 AI를 선택해야 할까요?
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              전문가 수준의 품질과 효율성을 한 번에
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Zap,
                title: '초고속 처리',
                description: '수일 걸리던 작업을 평균 3분으로 단축. 시간은 돈입니다.',
                gradient: 'from-yellow-500 to-orange-500'
              },
              {
                icon: Shield,
                title: '완벽한 보안',
                description: '전 구간 암호화, 감사 로그 자동 기록. 민감 정보를 안전하게 보호합니다.',
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                icon: CheckCircle,
                title: '품질 검증',
                description: 'AI 자동 검증 + 전문가 검토 시스템으로 오류를 사전에 방지합니다.',
                gradient: 'from-emerald-500 to-teal-500'
              },
              {
                icon: BarChart3,
                title: '근거 추적',
                description: '모든 수치와 문장의 출처를 명확히 표시. 투명한 프로세스를 보장합니다.',
                gradient: 'from-violet-500 to-purple-500'
              },
              {
                icon: FileText,
                title: '다량 처리',
                description: '연도별·계정별로 흩어진 수십 개 파일도 자동으로 통합 처리합니다.',
                gradient: 'from-pink-500 to-rose-500'
              },
              {
                icon: Award,
                title: '법원 인증',
                description: '주요 법원 양식 100% 준수. 제출 후 반려 걱정 없습니다.',
                gradient: 'from-indigo-500 to-blue-500'
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              실제 사용자 후기
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              이미 1,200명 이상이 사용하고 있습니다
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: '김변호사',
                role: '법무법인 대표',
                avatar: '👨‍⚖️',
                comment: '회생계획안 작성 시간이 3일에서 3시간으로 줄었습니다. 업무 효율이 10배 증가했어요.',
                rating: 5
              },
              {
                name: '이회계사',
                role: '회계법인 파트너',
                avatar: '👩‍💼',
                comment: '재무제표 분석부터 문서 생성까지 자동화되어 실수가 현저히 줄었습니다. 품질도 훌륭해요.',
                rating: 5
              },
              {
                name: '박대표',
                role: '중소기업 대표',
                avatar: '👨‍💼',
                comment: '법률 지식이 없어도 쉽게 사용할 수 있었습니다. 비용도 10분의 1로 절감됐어요.',
                rating: 5
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 bg-gradient-to-br from-slate-50 to-blue-50/30 dark:from-slate-800 dark:to-blue-950/20 border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed italic">
                    "{testimonial.comment}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-950/50 dark:to-violet-950/50 flex items-center justify-center text-2xl">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-violet-600 to-blue-700" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
              지금 바로 시작하세요
            </h3>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              무료 체험으로 AI 문서 생성의 혁신을 경험해보세요.
              신용카드 등록 없이 바로 시작할 수 있습니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all px-8 group"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                무료로 시작하기
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
              >
                문의하기
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-semibold mb-4">법률문서 AI</h4>
              <p className="text-sm leading-relaxed">
                회생·파산 절차의 법률문서를 AI로 자동 생성하는 혁신적인 플랫폼
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">서비스</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">기업 회생·파산</a></li>
                <li><a href="#" className="hover:text-white transition-colors">개인 회생·파산</a></li>
                <li><a href="#" className="hover:text-white transition-colors">템플릿 관리</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">회사</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">회사 소개</a></li>
                <li><a href="#" className="hover:text-white transition-colors">고객지원</a></li>
                <li><a href="#" className="hover:text-white transition-colors">개인정보처리방침</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">문의</h4>
              <ul className="space-y-2 text-sm">
                <li>이메일: contact@lawdoc.ai</li>
                <li>전화: 02-1234-5678</li>
                <li>평일 09:00 - 18:00</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-sm">
            <p>© 2025 법률문서 AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

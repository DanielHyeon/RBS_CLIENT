import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Plus, Upload, Download, Edit, Trash2, Copy, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface Template {
  id: number;
  name: string;
  domain: 'corporate' | 'personal';
  type: '회생' | '파산';
  court: string;
  version: string;
  sections: string[];
  updatedAt: string;
  status: 'active' | 'draft';
}

export function TemplateManager() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('corporate');

  const mockTemplates: Template[] = [
    {
      id: 1,
      name: '회생계획안 초안',
      domain: 'corporate',
      type: '회생',
      court: '서울회생법원',
      version: 'v2.1',
      sections: ['당사 개요', '부실 발생 경위', '재무현황 요약', '채무재조정안', '영업정상화 계획'],
      updatedAt: '2025-10-10',
      status: 'active'
    },
    {
      id: 2,
      name: '파산신청서',
      domain: 'corporate',
      type: '파산',
      court: '공통',
      version: 'v1.3',
      sections: ['신청인 정보', '재산목록', '채권자목록', '파산 원인'],
      updatedAt: '2025-09-15',
      status: 'active'
    },
    {
      id: 3,
      name: '개인회생 변제계획안',
      domain: 'personal',
      type: '회생',
      court: '공통',
      version: 'v3.0',
      sections: ['신청인 정보', '가처분소득 산정', '채권자별 변제계획', '특별사유'],
      updatedAt: '2025-10-05',
      status: 'active'
    },
    {
      id: 4,
      name: '개인파산 신청서',
      domain: 'personal',
      type: '파산',
      court: '공통',
      version: 'v2.0',
      sections: ['신청인 정보', '재산목록', '부채목록', '면책 신청'],
      updatedAt: '2025-08-20',
      status: 'draft'
    }
  ];

  const [templates] = useState<Template[]>(mockTemplates);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="text-slate-600"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                홈으로
              </Button>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <h1 className="text-slate-900">문서 템플릿 관리</h1>
                <p className="text-xs text-slate-600">문서 양식 버전 관리 및 편집</p>
              </div>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              새 템플릿 등록
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Info Banner */}
        <Card className="p-6 mb-8 bg-gradient-to-br from-violet-50 to-slate-50 border-violet-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-slate-900 mb-2">문서 양식 시스템</h3>
              <p className="text-sm text-slate-600 mb-3">
                법원별·절차별 양식 차이를 버전으로 관리하며, 데이터 필드는 엑셀에서 자동 입력되고, 서술형 문단은 AI가 생성합니다.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="border-violet-600 text-violet-700">
                  <Download className="w-4 h-4 mr-2" />
                  템플릿 가이드 다운로드
                </Button>
                <Button variant="outline" size="sm" className="border-violet-600 text-violet-700">
                  <Upload className="w-4 h-4 mr-2" />
                  샘플 템플릿 업로드
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="text-xs text-slate-600 mb-1">총 템플릿</div>
            <div className="text-slate-900">{templates.length}개</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-slate-600 mb-1">기업용</div>
            <div className="text-slate-900">
              {templates.filter((t) => t.domain === 'corporate').length}개
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-slate-600 mb-1">개인용</div>
            <div className="text-slate-900">
              {templates.filter((t) => t.domain === 'personal').length}개
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-slate-600 mb-1">초안 상태</div>
            <div className="text-slate-900">
              {templates.filter((t) => t.status === 'draft').length}개
            </div>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="corporate">기업 회생·파산</TabsTrigger>
            <TabsTrigger value="personal">개인 회생·파산</TabsTrigger>
            <TabsTrigger value="settings">설정</TabsTrigger>
          </TabsList>

          {/* Corporate Templates */}
          <TabsContent value="corporate" className="space-y-4">
            {templates
              .filter((t) => t.domain === 'corporate')
              .map((template) => (
                <Card key={template.id} className="p-6 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-slate-900">{template.name}</h3>
                          <Badge variant="secondary">{template.version}</Badge>
                          <Badge
                            variant={template.status === 'active' ? 'default' : 'outline'}
                          >
                            {template.status === 'active' ? '활성' : '초안'}
                          </Badge>
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                            {template.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                          <span>{template.court}</span>
                          <span>마지막 수정: {template.updatedAt}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {template.sections.map((section, idx) => (
                            <span
                              key={idx}
                              className="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded"
                            >
                              {section}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                    <div>
                      <div className="text-xs text-slate-600 mb-1">플레이스홀더</div>
                      <div className="text-sm text-slate-900">23개 필드</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-600 mb-1">LLM 생성 섹션</div>
                      <div className="text-sm text-slate-900">5개 문단</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-600 mb-1">예상 페이지</div>
                      <div className="text-sm text-slate-900">45쪽</div>
                    </div>
                  </div>
                </Card>
              ))}
          </TabsContent>

          {/* Personal Templates */}
          <TabsContent value="personal" className="space-y-4">
            {templates
              .filter((t) => t.domain === 'personal')
              .map((template) => (
                <Card key={template.id} className="p-6 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-slate-900">{template.name}</h3>
                          <Badge variant="secondary">{template.version}</Badge>
                          <Badge
                            variant={template.status === 'active' ? 'default' : 'outline'}
                          >
                            {template.status === 'active' ? '활성' : '초안'}
                          </Badge>
                          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-300">
                            {template.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                          <span>{template.court}</span>
                          <span>마지막 수정: {template.updatedAt}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {template.sections.map((section, idx) => (
                            <span
                              key={idx}
                              className="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded"
                            >
                              {section}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-slate-900 mb-4">템플릿 시스템 설정</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-700 mb-2">기본 LLM 모델</label>
                  <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>OpenAI GPT-4o</option>
                    <option>Upstage Solar LLM</option>
                    <option>혼합 전략</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-700 mb-2">프롬프트 버전</label>
                  <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>v2.1 (최신, 2025-10-10)</option>
                    <option>v2.0 (안정, 2025-09-15)</option>
                    <option>v1.9 (레거시)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-700 mb-2">계정과목 사전 (Dictionary)</label>
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      현재 사전 다운로드
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Upload className="w-4 h-4 mr-2" />
                      새 사전 업로드
                    </Button>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    현재 사전: 234개 계정과목, 마지막 업데이트: 2025-10-01
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

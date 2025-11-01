import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, AlertTriangle, Download, Save, Play, Table } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ThemeToggle } from './ThemeToggle';

interface MappingRule {
  sourceColumn: string;
  targetField: string;
  dataType: string;
  sample: string;
  status: 'valid' | 'warning' | 'error';
  issues?: string[];
}

export function ExcelMapping() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeFile, setActiveFile] = useState('fs_balance');

  const mockFiles = {
    fs_balance: {
      name: '재무상태표_2023.xlsx',
      sheet: 'Sheet1',
      rows: 156,
      mappings: [
        { sourceColumn: 'A: 계정과목', targetField: 'account_code', dataType: 'string', sample: '현금및현금성자산', status: 'valid' },
        { sourceColumn: 'B: 금액(천원)', targetField: 'amount', dataType: 'number', sample: '145,230', status: 'valid' },
        { sourceColumn: 'C: 연도', targetField: 'year', dataType: 'number', sample: '2023', status: 'valid' },
        { sourceColumn: 'D: 과목코드', targetField: 'code', dataType: 'string', sample: 'C101', status: 'valid' }
      ] as MappingRule[]
    },
    creditors: {
      name: '채권자목록.xlsx',
      sheet: '채권자',
      rows: 23,
      mappings: [
        { sourceColumn: 'A: 채권자명', targetField: 'creditor_name', dataType: 'string', sample: '○○은행', status: 'valid' },
        { sourceColumn: 'B: 원금', targetField: 'principal', dataType: 'number', sample: '50,000,000', status: 'valid' },
        { sourceColumn: 'C: 이자', targetField: 'interest', dataType: 'number', sample: '2,340,000', status: 'valid' },
        {
          sourceColumn: 'D: 담보유무',
          targetField: 'secured',
          dataType: 'boolean',
          sample: '유',
          status: 'warning',
          issues: ['3개 행: "유/무" 외 다른 값 존재 → 자동 변환 필요']
        },
        {
          sourceColumn: 'E: 채권자명 (영문)',
          targetField: 'name_en',
          dataType: 'string',
          sample: 'XX Bank',
          status: 'error',
          issues: ['5개 행 누락']
        }
      ] as MappingRule[]
    }
  };

  const currentFile = mockFiles[activeFile as keyof typeof mockFiles];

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
                <h1 className="text-slate-900 dark:text-slate-100">데이터 매핑 및 검증</h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">파일 데이터 표준 스키마 변환</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                매핑 규칙 저장
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Save className="w-4 h-4 mr-2" />
                적용 및 계속
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 bg-white dark:bg-slate-900">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Table className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-xs text-slate-600 dark:text-slate-400">총 파일</div>
                <div className="text-slate-900 dark:text-slate-100">4개</div>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-white dark:bg-slate-900">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <div className="text-xs text-slate-600 dark:text-slate-400">검증 완료</div>
                <div className="text-slate-900 dark:text-slate-100">3개</div>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-white dark:bg-slate-900">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-500" />
              </div>
              <div>
                <div className="text-xs text-slate-600 dark:text-slate-400">경고</div>
                <div className="text-slate-900 dark:text-slate-100">4건</div>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-white dark:bg-slate-900">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <div className="text-slate-600 dark:text-slate-400">Σ</div>
              </div>
              <div>
                <div className="text-xs text-slate-600 dark:text-slate-400">총 행</div>
                <div className="text-slate-900 dark:text-slate-100">412행</div>
              </div>
            </div>
          </Card>
        </div>

        {/* File Tabs */}
        <Card className="p-6 bg-white dark:bg-slate-900">
          <Tabs value={activeFile} onValueChange={setActiveFile}>
            <TabsList className="mb-6">
              <TabsTrigger value="fs_balance">
                재무상태표
                <Badge variant="outline" className="ml-2 border-emerald-500 text-emerald-700">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  완료
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="creditors">
                채권자목록
                <Badge variant="outline" className="ml-2 border-amber-500 text-amber-700">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  검토필요
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="cashflow">현금흐름표</TabsTrigger>
              <TabsTrigger value="income">손익계산서</TabsTrigger>
            </TabsList>

            <TabsContent value={activeFile} className="space-y-6">
              {/* File Info */}
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <Table className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-900 dark:text-slate-100 mb-1">{currentFile.name}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      시트: {currentFile.sheet} · {currentFile.rows}행
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  원본 다운로드
                </Button>
              </div>

              {/* Dictionary Mapping Helper */}
              <Card className="p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-blue-900 dark:text-blue-300 mb-1">자동 데이터 매핑 완료</h4>
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      AI가 업로드된 파일의 데이터를 분석하여 표준 스키마로 자동 변환했습니다.
                      <br />
                      엑셀, PDF 등 다양한 형식의 데이터를 통합 처리합니다.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Mapping Table */}
              <div>
                <h3 className="text-slate-900 dark:text-slate-100 mb-4">컬럼 매핑 규칙</h3>
                <div className="space-y-3">
                  {currentFile.mappings.map((mapping, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border-2 ${
                        mapping.status === 'error'
                          ? 'bg-red-50 border-red-300'
                          : mapping.status === 'warning'
                          ? 'bg-amber-50 border-amber-300'
                          : 'bg-emerald-50 border-emerald-300'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm text-slate-900 dark:text-slate-100">{mapping.sourceColumn}</span>
                            <span className="text-slate-400 dark:text-slate-500">→</span>
                            <code className="text-sm text-blue-700 dark:text-blue-400 bg-white dark:bg-slate-800 px-2 py-1 rounded border dark:border-slate-700">
                              {mapping.targetField}
                            </code>
                            <Badge variant="secondary" className="text-xs">
                              {mapping.dataType}
                            </Badge>
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            샘플: <span className="text-slate-800 dark:text-slate-300">{mapping.sample}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {mapping.status === 'valid' && (
                            <Badge variant="outline" className="border-emerald-500 text-emerald-700">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              정상
                            </Badge>
                          )}
                          {mapping.status === 'warning' && (
                            <Badge variant="outline" className="border-amber-500 text-amber-700">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              경고
                            </Badge>
                          )}
                          {mapping.status === 'error' && (
                            <Badge variant="outline" className="border-red-500 text-red-700">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              오류
                            </Badge>
                          )}
                        </div>
                      </div>

                      {mapping.issues && (
                        <div className="space-y-1">
                          {mapping.issues.map((issue, issueIdx) => (
                            <div key={issueIdx} className="flex items-start gap-2 text-xs">
                              <span className={
                                mapping.status === 'error' 
                                  ? 'text-red-700 dark:text-red-400' 
                                  : 'text-amber-700 dark:text-amber-400'
                              }>
                                {issue}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Preview */}
              <div>
                <h3 className="text-slate-900 dark:text-slate-100 mb-4">데이터 미리보기 (처음 5행)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-800 border-b-2 border-slate-300 dark:border-slate-700">
                      <tr>
                        {currentFile.mappings.map((m, idx) => (
                          <th key={idx} className="px-4 py-3 text-left text-slate-700 dark:text-slate-300">
                            {m.sourceColumn.split(': ')[1]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-slate-900">
                      {[...Array(5)].map((_, rowIdx) => (
                        <tr key={rowIdx} className="border-b border-slate-200 dark:border-slate-800">
                          {currentFile.mappings.map((m, colIdx) => (
                            <td key={colIdx} className="px-4 py-3 text-slate-600 dark:text-slate-400">
                              {m.sample}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => navigate(`/project/${id}`)}
          >
            나중에 계속하기
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              검증 리포트 다운로드
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={() => navigate(`/project/${id}/generate`)}
            >
              검증 완료, 문서 생성 단계로
              <Play className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

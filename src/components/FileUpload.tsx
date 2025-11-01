import { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Upload, FileSpreadsheet, FileText, FileImage, File, X, 
  CheckCircle, AlertCircle, Download, ChevronRight, Trash2, User
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ThemeToggle } from './ThemeToggle';
import { motion } from 'motion/react';

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  status: 'uploading' | 'completed' | 'error';
  progress: number;
  category: 'excel' | 'document' | 'image' | 'other';
}

const getFileCategory = (filename: string): 'excel' | 'document' | 'image' | 'other' => {
  const ext = filename.split('.').pop()?.toLowerCase();
  if (['xlsx', 'xls', 'csv'].includes(ext || '')) return 'excel';
  if (['pdf', 'doc', 'docx', 'hwp', 'hwpx'].includes(ext || '')) return 'document';
  if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext || '')) return 'image';
  return 'other';
};

const getFileIcon = (category: string) => {
  switch (category) {
    case 'excel':
      return FileSpreadsheet;
    case 'document':
      return FileText;
    case 'image':
      return FileImage;
    default:
      return File;
  }
};

const getFileColor = (category: string) => {
  switch (category) {
    case 'excel':
      return 'emerald';
    case 'document':
      return 'blue';
    case 'image':
      return 'violet';
    default:
      return 'slate';
  }
};

export function FileUpload() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isPersonal = id?.includes('personal');

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const handleFiles = (fileList: File[]) => {
    const newFiles: UploadedFile[] = fileList.map((file, index) => ({
      id: `${Date.now()}-${index}`,
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: formatFileSize(file.size),
      status: 'uploading' as const,
      progress: 0,
      category: getFileCategory(file.name)
    }));

    setFiles(prev => [...prev, ...newFiles]);

    // 시뮬레이션: 파일 업로드
    newFiles.forEach((file, index) => {
      simulateUpload(file.id, index * 200);
    });
  };

  const simulateUpload = (fileId: string, delay: number) => {
    setTimeout(() => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setFiles(prev =>
          prev.map(f =>
            f.id === fileId
              ? { ...f, progress, status: progress >= 100 ? 'completed' : 'uploading' }
              : f
          )
        );
        if (progress >= 100) clearInterval(interval);
      }, 100);
    }, delay);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const stats = {
    total: files.length,
    excel: files.filter(f => f.category === 'excel').length,
    documents: files.filter(f => f.category === 'document').length,
    images: files.filter(f => f.category === 'image').length,
    completed: files.filter(f => f.status === 'completed').length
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
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  isPersonal 
                    ? 'bg-emerald-100 dark:bg-emerald-900/30' 
                    : 'bg-blue-100 dark:bg-blue-900/30'
                }`}>
                  {isPersonal ? (
                    <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Upload className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  )}
                </div>
                <div>
                  <h1 className="text-slate-900 dark:text-slate-100 font-semibold">파일 업로드</h1>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    다양한 파일 형식 지원
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button 
                onClick={() => navigate(`/project/${id}/excel`)}
                disabled={stats.completed === 0}
                className={stats.completed > 0 
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white"
                  : "bg-slate-300 dark:bg-slate-700 cursor-not-allowed"
                }
              >
                다음 단계
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Upload Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card
            className={`relative overflow-hidden transition-all ${
              isDragging
                ? 'border-2 border-blue-500 dark:border-blue-600 bg-blue-50 dark:bg-blue-950/30 scale-[1.02]'
                : 'border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="p-12 text-center">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center transition-all ${
                isDragging
                  ? 'bg-blue-600 scale-110'
                  : 'bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-950/50 dark:to-violet-950/50'
              }`}>
                <Upload className={`w-10 h-10 ${
                  isDragging ? 'text-white' : 'text-blue-600 dark:text-blue-400'
                }`} />
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                {isDragging ? '여기에 파일을 놓으세요' : '파일을 드래그하여 업로드'}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                또는 버튼을 클릭하여 파일을 선택하세요
              </p>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
                accept=".xlsx,.xls,.csv,.pdf,.doc,.docx,.hwp,.hwpx,.jpg,.jpeg,.png,.gif,.bmp,.webp"
              />

              <Button
                size="lg"
                onClick={() => fileInputRef.current?.click()}
                className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white shadow-lg"
              >
                <Upload className="w-5 h-5 mr-2" />
                파일 선택
              </Button>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
                <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-slate-700 dark:text-slate-300">엑셀 (xlsx, xls, csv)</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-slate-700 dark:text-slate-300">문서 (pdf, doc, hwp)</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-violet-50 dark:bg-violet-950/30 rounded-lg">
                  <FileImage className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  <span className="text-slate-700 dark:text-slate-300">이미지 (jpg, png, gif)</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stats */}
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-5 gap-4 mb-8"
          >
            {[
              { label: '총 파일', value: stats.total, icon: File, color: 'slate' },
              { label: '엑셀', value: stats.excel, icon: FileSpreadsheet, color: 'emerald' },
              { label: '문서', value: stats.documents, icon: FileText, color: 'blue' },
              { label: '이미지', value: stats.images, icon: FileImage, color: 'violet' },
              { label: '완료', value: stats.completed, icon: CheckCircle, color: 'teal' }
            ].map((stat, idx) => (
              <Card key={idx} className="p-4 bg-white dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br from-${stat.color}-100 to-${stat.color}-200 dark:from-${stat.color}-950/50 dark:to-${stat.color}-900/50 rounded-xl flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">{stat.label}</div>
                    <div className="text-xl font-bold text-slate-900 dark:text-slate-100">{stat.value}</div>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        )}

        {/* File List */}
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  업로드된 파일 ({files.length})
                </h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFiles([])}
                  className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  전체 삭제
                </Button>
              </div>

              <div className="space-y-3">
                {files.map((file, idx) => {
                  const Icon = getFileIcon(file.category);
                  const color = getFileColor(file.category);

                  return (
                    <motion.div
                      key={file.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-all group"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${color}-100 to-${color}-200 dark:from-${color}-950/50 dark:to-${color}-900/50 flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                            {file.name}
                          </h4>
                          <Badge variant="secondary" className="text-xs flex-shrink-0">
                            {file.size}
                          </Badge>
                          {file.status === 'completed' && (
                            <Badge variant="outline" className="border-emerald-500 text-emerald-700 dark:text-emerald-400 text-xs flex-shrink-0">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              완료
                            </Badge>
                          )}
                          {file.status === 'error' && (
                            <Badge variant="outline" className="border-red-500 text-red-700 dark:text-red-400 text-xs flex-shrink-0">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              오류
                            </Badge>
                          )}
                        </div>

                        {file.status === 'uploading' && (
                          <div>
                            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-1">
                              <span>업로드 중...</span>
                              <span>{file.progress}%</span>
                            </div>
                            <Progress value={file.progress} className="h-1.5" />
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {file.status === 'completed' && (
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file.id)}
                          className="text-red-600 dark:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Guide */}
        {files.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-8 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-950/50 dark:to-violet-950/50 rounded-2xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    필수 서류 안내
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {isPersonal ? '개인 회생 절차에 필요한 서류' : '기업 회생 절차에 필요한 서류'}
                  </p>
                </div>
              </div>
              
              {isPersonal ? (
                <div className="space-y-4">
                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                      주요 서류
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>급여명세서 (최근 1년)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>통장 거래내역</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>신용카드 내역</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>채권자 목록</span>
                      </li>
                    </ul>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                      증빙 서류 (선택)
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-0.5">-</span>
                        <span>급여 명세서 스캔본 (PDF, 이미지)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-0.5">-</span>
                        <span>재직증명서 (PDF, 한글)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-0.5">-</span>
                        <span>부양가족 증명서류</span>
                      </li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                      재무 제표
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>재무상태표 (최근 3년)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>손익계산서 (최근 3년)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>현금흐름표</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">-</span>
                        <span>채권자 목록</span>
                      </li>
                    </ul>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                      증빙 서류 (선택)
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-0.5">-</span>
                        <span>사업자등록증 (PDF, 이미지)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-0.5">-</span>
                        <span>법인등기부등본 (PDF)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-0.5">-</span>
                        <span>계약서 (PDF, 워드, 한글)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-0.5">-</span>
                        <span>담보 관련 서류</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}

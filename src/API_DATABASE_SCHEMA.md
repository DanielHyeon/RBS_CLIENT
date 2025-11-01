# API 및 데이터베이스 스키마

## 📑 목차
1. [데이터베이스 아키텍처](#데이터베이스-아키텍처)
2. [PostgreSQL 스키마](#postgresql-스키마)
3. [벡터 데이터베이스](#벡터-데이터베이스)
4. [그래프 데이터베이스](#그래프-데이터베이스)
5. [Redis 캐시](#redis-캐시)
6. [API 엔드포인트](#api-엔드포인트)
7. [컴포넌트별 API 매핑](#컴포넌트별-api-매핑)

---

## 🗄️ 데이터베이스 아키텍처

### 멀티 데이터베이스 전략

```
┌─────────────────────────────────────────────────────────────┐
│                      Application Layer                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway (FastAPI)                  │
└─────────────────────────────────────────────────────────────┘
         ↓              ↓              ↓              ↓
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ PostgreSQL   │ │ Pinecone/    │ │ Neo4j        │ │ Redis        │
│ (주요 데이터) │ │ Weaviate     │ │ (관계 분석)  │ │ (캐싱)       │
│              │ │ (벡터 검색)   │ │              │ │              │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

### 데이터베이스별 용도

| 데이터베이스 | 용도 | 주요 데이터 |
|------------|------|-----------|
| **PostgreSQL** | 구조화된 데이터, 트랜잭션 | 프로젝트, 사용자, 파일, 문서 |
| **Pinecone/Weaviate** | 벡터 검색, 유사 문서 검색 | 문서 임베딩, 템플릿 검색 |
| **Neo4j** | 관계 분석, 그래프 쿼리 | 채권자-채무자 관계, 법률 조항 연결 |
| **Redis** | 캐싱, 세션, 실시간 데이터 | 사용자 세션, AI 작업 상태 |
| **S3/MinIO** | 파일 스토리지 | 업로드 파일, 생성된 문서 |

---

## 📊 PostgreSQL 스키마

### ERD (Entity Relationship Diagram)

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   users     │1      N │   projects   │1      N │   files     │
│─────────────│◄────────│──────────────│◄────────│─────────────│
│ id (PK)     │         │ id (PK)      │         │ id (PK)     │
│ email       │         │ user_id (FK) │         │ project_id  │
│ name        │         │ name         │         │ filename    │
│ role        │         │ type         │         │ file_type   │
│ created_at  │         │ procedure    │         │ s3_url      │
└─────────────┘         │ court        │         │ size        │
                        │ status       │         └─────────────┘
                        │ progress     │
                        └──────────────┘
                              │1
                              │
                              │N
                        ┌──────────────┐
                        │  documents   │
                        │──────────────│
                        │ id (PK)      │
                        │ project_id   │
                        │ template_id  │
                        │ docx_url     │
                        │ pdf_url      │
                        └──────────────┘
```

### 1. users (사용자)

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'user', -- 'user', 'admin'
    phone VARCHAR(20),
    organization VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at DESC);
```

**JSON 예시**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "name": "홍길동",
  "role": "user",
  "phone": "010-1234-5678",
  "organization": "ABC 법무법인",
  "created_at": "2025-01-15T09:00:00Z",
  "updated_at": "2025-01-15T09:00:00Z",
  "last_login_at": "2025-10-14T14:30:00Z",
  "is_active": true,
  "email_verified": true
}
```

### 2. projects (프로젝트)

```sql
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    type VARCHAR(20) NOT NULL, -- 'corporate' or 'personal'
    procedure VARCHAR(50) NOT NULL, -- '회생신청', '파산신청', '변제계획안' 등
    court VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'draft', -- 'draft', 'inProgress', 'review', 'complete'
    progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    metadata JSONB DEFAULT '{}'::jsonb
);

CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_type ON projects(type);
CREATE INDEX idx_projects_created_at ON projects(created_at DESC);
```

**JSON 예시**:
```json
{
  "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "user_id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "(주)ABC기업 회생신청",
  "type": "corporate",
  "procedure": "회생신청",
  "court": "서울중앙지방법원",
  "status": "inProgress",
  "progress": 65,
  "created_at": "2025-10-10T10:00:00Z",
  "updated_at": "2025-10-14T15:30:00Z",
  "completed_at": null,
  "metadata": {
    "company_registration_number": "123-45-67890",
    "representative": "김대표",
    "industry": "제조업",
    "employee_count": 50,
    "total_assets": 5000000000,
    "total_liabilities": 4000000000
  }
}
```

### 3. files (파일)

```sql
CREATE TABLE files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    filename VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    file_type VARCHAR(20) NOT NULL, -- 'excel', 'document', 'image'
    file_extension VARCHAR(10) NOT NULL,
    mime_type VARCHAR(100),
    size BIGINT NOT NULL,
    s3_bucket VARCHAR(100) NOT NULL,
    s3_key VARCHAR(500) NOT NULL,
    s3_url TEXT NOT NULL,
    upload_status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'uploaded', 'processing', 'processed', 'error'
    processing_status VARCHAR(20),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP,
    sha256_hash VARCHAR(64),
    metadata JSONB DEFAULT '{}'::jsonb,
    error_message TEXT
);

CREATE INDEX idx_files_project_id ON files(project_id);
CREATE INDEX idx_files_file_type ON files(file_type);
CREATE INDEX idx_files_upload_status ON files(upload_status);
CREATE INDEX idx_files_uploaded_at ON files(uploaded_at DESC);
```

**JSON 예시**:
```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "filename": "재무상태표_2024.xlsx",
  "original_filename": "재무상태표_2024.xlsx",
  "file_type": "excel",
  "file_extension": "xlsx",
  "mime_type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "size": 245760,
  "s3_bucket": "legal-docs-prod",
  "s3_key": "uploads/7c9e6679/f47ac10b-58cc-4372-a567-0e02b2c3d479.xlsx",
  "s3_url": "https://s3.amazonaws.com/legal-docs-prod/uploads/7c9e6679/f47ac10b.xlsx",
  "upload_status": "processed",
  "processing_status": "complete",
  "uploaded_at": "2025-10-14T10:30:00Z",
  "processed_at": "2025-10-14T10:32:15Z",
  "sha256_hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "metadata": {
    "sheet_count": 3,
    "sheet_names": ["재무상태표", "손익계산서", "현금흐름표"],
    "row_count": 156,
    "column_count": 12
  },
  "error_message": null
}
```

### 4. excel_mappings (엑셀 매핑)

```sql
CREATE TABLE excel_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    file_id UUID NOT NULL REFERENCES files(id) ON DELETE CASCADE,
    sheet_name VARCHAR(100) NOT NULL,
    mapping_config JSONB NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_excel_mappings_project_id ON excel_mappings(project_id);
CREATE INDEX idx_excel_mappings_file_id ON excel_mappings(file_id);
```

**JSON 예시**:
```json
{
  "id": "a1b2c3d4-e5f6-4789-a012-b3c4d5e6f7a8",
  "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "file_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "sheet_name": "재무상태표",
  "mapping_config": {
    "mappings": [
      {
        "document_field": "total_assets",
        "document_field_label": "자산총계",
        "excel_column": "D",
        "excel_row": "15",
        "data_type": "number",
        "required": true,
        "sample_value": "5000000000"
      },
      {
        "document_field": "total_liabilities",
        "document_field_label": "부채총계",
        "excel_column": "D",
        "excel_row": "25",
        "data_type": "number",
        "required": true,
        "sample_value": "4000000000"
      },
      {
        "document_field": "equity",
        "document_field_label": "자본총계",
        "excel_column": "D",
        "excel_row": "30",
        "data_type": "number",
        "required": true,
        "sample_value": "1000000000"
      }
    ],
    "auto_mapped": true,
    "confidence_score": 0.95
  },
  "is_active": true,
  "created_at": "2025-10-14T11:00:00Z",
  "updated_at": "2025-10-14T11:00:00Z"
}
```

### 5. templates (문서 템플릿)

```sql
CREATE TABLE templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    procedure VARCHAR(50) NOT NULL,
    court VARCHAR(100) NOT NULL,
    version VARCHAR(20) NOT NULL,
    major_version INTEGER NOT NULL,
    minor_version INTEGER NOT NULL,
    estimated_pages INTEGER,
    sections JSONB DEFAULT '[]'::jsonb,
    is_active BOOLEAN DEFAULT TRUE,
    docx_s3_key VARCHAR(500) NOT NULL,
    docx_url TEXT NOT NULL,
    placeholder_fields JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    changelog TEXT
);

CREATE INDEX idx_templates_procedure ON templates(procedure);
CREATE INDEX idx_templates_court ON templates(court);
CREATE INDEX idx_templates_is_active ON templates(is_active);
```

**JSON 예시**:
```json
{
  "id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1",
  "name": "회생신청서 (서울중앙지법)",
  "procedure": "회생신청",
  "court": "서울중앙지방법원",
  "version": "2.3",
  "major_version": 2,
  "minor_version": 3,
  "estimated_pages": 45,
  "sections": [
    "신청인 정보",
    "재무상태",
    "회생계획 개요",
    "채권자 목록",
    "자산 목록"
  ],
  "is_active": true,
  "docx_s3_key": "templates/corporate/rehab-seoul-v2.3.docx",
  "docx_url": "https://s3.amazonaws.com/legal-docs-prod/templates/corporate/rehab-seoul-v2.3.docx",
  "placeholder_fields": [
    {"field": "company_name", "type": "text", "required": true},
    {"field": "registration_number", "type": "text", "required": true},
    {"field": "total_assets", "type": "number", "required": true},
    {"field": "narrative_financial_situation", "type": "llm_generated", "required": true}
  ],
  "created_at": "2025-09-01T00:00:00Z",
  "updated_at": "2025-09-15T10:30:00Z",
  "created_by": "550e8400-e29b-41d4-a716-446655440000",
  "changelog": "법원 양식 변경사항 반영 (2025년 9월)"
}
```

### 6. documents (생성 문서)

```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    template_id UUID NOT NULL REFERENCES templates(id),
    title VARCHAR(200) NOT NULL,
    version INTEGER DEFAULT 1,
    pages INTEGER,
    docx_s3_key VARCHAR(500),
    docx_url TEXT,
    pdf_s3_key VARCHAR(500),
    pdf_url TEXT,
    generation_status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'generating', 'complete', 'error'
    ai_model VARCHAR(50), -- 'gpt4o', 'solar'
    generation_config JSONB DEFAULT '{}'::jsonb,
    generated_at TIMESTAMP,
    generation_duration_seconds INTEGER,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_documents_project_id ON documents(project_id);
CREATE INDEX idx_documents_template_id ON documents(template_id);
CREATE INDEX idx_documents_status ON documents(generation_status);
CREATE INDEX idx_documents_created_at ON documents(created_at DESC);
```

**JSON 예시**:
```json
{
  "id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
  "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "template_id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1",
  "title": "회생신청서 - (주)ABC기업",
  "version": 1,
  "pages": 47,
  "docx_s3_key": "documents/7c9e6679/d1e2f3a4-v1.docx",
  "docx_url": "https://s3.amazonaws.com/legal-docs-prod/documents/7c9e6679/d1e2f3a4-v1.docx",
  "pdf_s3_key": "documents/7c9e6679/d1e2f3a4-v1.pdf",
  "pdf_url": "https://s3.amazonaws.com/legal-docs-prod/documents/7c9e6679/d1e2f3a4-v1.pdf",
  "generation_status": "complete",
  "ai_model": "gpt4o",
  "generation_config": {
    "temperature": 0.3,
    "max_tokens": 4000,
    "model_version": "gpt-4o-2024-08-06",
    "custom_instructions": "법률 문서 작성 시 정확한 법률 용어 사용"
  },
  "generated_at": "2025-10-14T14:35:00Z",
  "generation_duration_seconds": 178,
  "error_message": null,
  "created_at": "2025-10-14T14:32:00Z"
}
```

### 7. quality_issues (품질 이슈)

```sql
CREATE TABLE quality_issues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    file_id UUID REFERENCES files(id) ON DELETE CASCADE,
    severity VARCHAR(20) NOT NULL, -- 'error', 'warning', 'info'
    category VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    source VARCHAR(500),
    suggestion TEXT,
    is_resolved BOOLEAN DEFAULT FALSE,
    resolved_at TIMESTAMP,
    resolved_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_quality_issues_project_id ON quality_issues(project_id);
CREATE INDEX idx_quality_issues_severity ON quality_issues(severity);
CREATE INDEX idx_quality_issues_is_resolved ON quality_issues(is_resolved);
```

**JSON 예시**:
```json
{
  "id": "e5f6a7b8-c9d0-1234-e567-f8a9b0c1d2e3",
  "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "file_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "severity": "error",
  "category": "데이터 누락",
  "title": "채권자 영문명 누락 (5건)",
  "description": "채권자목록 파일의 5개 행에서 영문명이 누락되었습니다.",
  "source": "채권자목록.xlsx, E열 (6, 12, 15, 18, 22행)",
  "suggestion": "원본 파일을 수정하거나, 문서 생성 전 수동 입력이 필요합니다.",
  "is_resolved": false,
  "resolved_at": null,
  "resolved_by": null,
  "created_at": "2025-10-14T11:45:00Z"
}
```

### 8. audit_logs (감사 로그)

```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50),
    resource_id UUID,
    details JSONB DEFAULT '{}'::jsonb,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_project_id ON audit_logs(project_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
```

**JSON 예시**:
```json
{
  "id": "f1a2b3c4-d5e6-7890-f123-a4b5c6d7e8f9",
  "user_id": "550e8400-e29b-41d4-a716-446655440000",
  "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "action": "document_generated",
  "resource_type": "document",
  "resource_id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
  "details": {
    "template_name": "회생신청서 (서울중앙지법)",
    "ai_model": "gpt4o",
    "generation_duration": 178,
    "pages": 47
  },
  "ip_address": "192.168.1.100",
  "user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  "created_at": "2025-10-14T14:35:00Z"
}
```

### 9. ai_pipeline_runs (AI 작업 실행)

```sql
CREATE TABLE ai_pipeline_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
    pipeline_type VARCHAR(50) NOT NULL, -- 'document_generation', 'data_extraction', 'quality_check'
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'running', 'complete', 'failed'
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    duration_seconds INTEGER,
    nodes_executed JSONB DEFAULT '[]'::jsonb,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pipeline_runs_project_id ON ai_pipeline_runs(project_id);
CREATE INDEX idx_pipeline_runs_status ON ai_pipeline_runs(status);
CREATE INDEX idx_pipeline_runs_created_at ON ai_pipeline_runs(created_at DESC);
```

**JSON 예시**:
```json
{
  "id": "a1b2c3d4-e5f6-7890-a123-b4c5d6e7f8a9",
  "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "document_id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
  "pipeline_type": "document_generation",
  "status": "complete",
  "started_at": "2025-10-14T14:32:00Z",
  "completed_at": "2025-10-14T14:35:00Z",
  "duration_seconds": 180,
  "nodes_executed": [
    {
      "node": "extract_data",
      "status": "complete",
      "duration": 8.7,
      "output": "재무상태표 156행, 채권자 23건 추출"
    },
    {
      "node": "validate_normalize",
      "status": "complete",
      "duration": 4.1,
      "output": "데이터 규칙 적용, 계정과목 매핑 (234개 행)"
    },
    {
      "node": "feature_engineering",
      "status": "complete",
      "duration": 12.3,
      "output": "DSCR 1.2, D/E 4.0, 현금흐름 분석 완료"
    },
    {
      "node": "llm_generate",
      "status": "complete",
      "duration": 145.2,
      "output": "서술형 문단 15개 생성 (GPT-4o)"
    },
    {
      "node": "template_binding",
      "status": "complete",
      "duration": 3.5,
      "output": "47페이지 문서 생성"
    },
    {
      "node": "quality_check",
      "status": "complete",
      "duration": 2.8,
      "output": "0건 오류, 2건 경고"
    },
    {
      "node": "export_pdf",
      "status": "complete",
      "duration": 3.4,
      "output": "PDF 변환 완료"
    }
  ],
  "error_message": null,
  "created_at": "2025-10-14T14:32:00Z"
}
```

---

## 🔍 벡터 데이터베이스 (Pinecone / Weaviate)

### 용도
1. **유사 문서 검색**: 과거 작성된 유사한 법률 문서 검색
2. **템플릿 추천**: 프로젝트 특성에 맞는 최적 템플릿 추천
3. **법률 조항 검색**: 관련 법률 조항 및 판례 검색
4. **품질 검증**: 유사 케이스의 데이터 패턴 비교

### Pinecone 스키마

#### Index 구조
```python
# Index 생성
import pinecone

pinecone.init(api_key="YOUR_API_KEY")

# Legal Documents Index
pinecone.create_index(
    name="legal-documents",
    dimension=1536,  # OpenAI text-embedding-3-small
    metric="cosine",
    metadata_config={
        "indexed": ["procedure", "court", "type", "status"]
    }
)
```

#### Vector 데이터 구조
```json
{
  "id": "doc_d1e2f3a4-b5c6-7890",
  "values": [0.023, -0.142, 0.067, ...],  // 1536 차원 벡터
  "metadata": {
    "document_id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
    "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "type": "corporate",
    "procedure": "회생신청",
    "court": "서울중앙지방법원",
    "title": "회생신청서 - (주)ABC기업",
    "pages": 47,
    "created_at": "2025-10-14T14:35:00Z",
    "total_assets": 5000000000,
    "total_liabilities": 4000000000,
    "debt_ratio": 0.8,
    "narrative_preview": "채무자는 2020년 설립된 제조업체로..."
  }
}
```

#### 검색 쿼리 예시
```python
# 유사 문서 검색
query_embedding = get_embedding("제조업 기업 회생신청")

results = index.query(
    vector=query_embedding,
    top_k=5,
    include_metadata=True,
    filter={
        "type": "corporate",
        "procedure": "회생신청"
    }
)
```

**검색 결과 JSON**:
```json
{
  "matches": [
    {
      "id": "doc_d1e2f3a4-b5c6-7890",
      "score": 0.92,
      "metadata": {
        "title": "회생신청서 - (주)ABC기업",
        "procedure": "회생신청",
        "court": "서울중앙지방법원",
        "total_assets": 5000000000,
        "narrative_preview": "채무자는 2020년 설립된 제조업체로..."
      }
    },
    {
      "id": "doc_a2b3c4d5-e6f7-8901",
      "score": 0.88,
      "metadata": {
        "title": "회생신청서 - XYZ제조(주)",
        "procedure": "회생신청",
        "court": "수원지방법원",
        "total_assets": 4500000000,
        "narrative_preview": "채무자는 전자부품 제조업을 영위하며..."
      }
    }
  ]
}
```

### Weaviate 스키마 (대안)

```json
{
  "class": "LegalDocument",
  "description": "법률 문서 임베딩",
  "vectorizer": "text2vec-openai",
  "moduleConfig": {
    "text2vec-openai": {
      "model": "text-embedding-3-small",
      "dimensions": 1536
    }
  },
  "properties": [
    {
      "name": "documentId",
      "dataType": ["string"],
      "description": "문서 UUID"
    },
    {
      "name": "title",
      "dataType": ["text"],
      "description": "문서 제목"
    },
    {
      "name": "content",
      "dataType": ["text"],
      "description": "문서 전체 내용"
    },
    {
      "name": "procedure",
      "dataType": ["string"],
      "description": "절차 유형"
    },
    {
      "name": "court",
      "dataType": ["string"],
      "description": "법원"
    },
    {
      "name": "type",
      "dataType": ["string"],
      "description": "기업/개인"
    },
    {
      "name": "createdAt",
      "dataType": ["date"],
      "description": "생성 일시"
    }
  ]
}
```

---

## 🕸️ 그래프 데이터베이스 (Neo4j)

### 용도
1. **채권자-채무자 관계 분석**: 복잡한 채권 관계 시각화
2. **법률 조항 연결**: 관련 법률, 조항, 판례 간 관계
3. **유사 케이스 네트워크**: 케이스 간 유사성 그래프
4. **데이터 출처 추적**: 엑셀 셀 → 매핑 → 문서 필드 추적

### Node 타입

#### 1. Debtor (채무자)
```cypher
CREATE (d:Debtor {
  id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  name: '(주)ABC기업',
  type: 'corporate',
  registration_number: '123-45-67890',
  total_assets: 5000000000,
  total_liabilities: 4000000000,
  created_at: datetime('2025-10-10T10:00:00Z')
})
```

#### 2. Creditor (채권자)
```cypher
CREATE (c:Creditor {
  id: 'creditor_001',
  name: '우리은행',
  type: 'bank',
  claim_amount: 2000000000,
  secured: true
})
```

#### 3. Document (문서)
```cypher
CREATE (doc:Document {
  id: 'd1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9',
  title: '회생신청서 - (주)ABC기업',
  procedure: '회생신청',
  status: 'complete',
  created_at: datetime('2025-10-14T14:35:00Z')
})
```

#### 4. LegalArticle (법률 조항)
```cypher
CREATE (la:LegalArticle {
  id: 'article_debtor_rehab_50',
  law: '채무자 회생 및 파산에 관한 법률',
  article_number: '제50조',
  title: '회생절차개시의 신청',
  content: '채무자 또는 채권자는 법원에 회생절차개시의 신청을 할 수 있다.'
})
```

### Relationship 타입

#### 1. OWES (채무 관계)
```cypher
CREATE (d:Debtor)-[:OWES {
  amount: 2000000000,
  secured: true,
  collateral: '본사 건물',
  interest_rate: 0.05,
  maturity_date: date('2026-12-31')
}]->(c:Creditor)
```

#### 2. GENERATED (문서 생성)
```cypher
CREATE (d:Debtor)-[:GENERATED {
  generated_at: datetime('2025-10-14T14:35:00Z'),
  ai_model: 'gpt4o'
}]->(doc:Document)
```

#### 3. CITES (법률 인용)
```cypher
CREATE (doc:Document)-[:CITES {
  page: 5,
  context: '회생절차개시 신청 근거'
}]->(la:LegalArticle)
```

#### 4. SIMILAR_TO (유사 케이스)
```cypher
CREATE (doc1:Document)-[:SIMILAR_TO {
  similarity_score: 0.85,
  common_features: ['제조업', '부채비율 80%', '직원 50명']
}]->(doc2:Document)
```

### 그래프 쿼리 예시

#### 채권자 네트워크 조회
```cypher
MATCH (d:Debtor {id: '7c9e6679'})-[r:OWES]->(c:Creditor)
RETURN d.name, c.name, r.amount, r.secured
ORDER BY r.amount DESC
```

**결과 JSON**:
```json
[
  {
    "d.name": "(주)ABC기업",
    "c.name": "우리은행",
    "r.amount": 2000000000,
    "r.secured": true
  },
  {
    "d.name": "(주)ABC기업",
    "c.name": "국민은행",
    "r.amount": 1500000000,
    "r.secured": true
  },
  {
    "d.name": "(주)ABC기업",
    "c.name": "XYZ 거래처",
    "r.amount": 500000000,
    "r.secured": false
  }
]
```

#### 유사 케이스 검색
```cypher
MATCH (d1:Document {id: 'd1e2f3a4'})-[s:SIMILAR_TO]->(d2:Document)
WHERE s.similarity_score > 0.8
RETURN d2.title, d2.procedure, s.similarity_score, s.common_features
ORDER BY s.similarity_score DESC
LIMIT 5
```

---

## ⚡ Redis 캐시

### 용도
1. **사용자 세션**: JWT 토큰 및 세션 관리
2. **AI 작업 상태**: 실시간 진행 상태 업데이트
3. **파일 업로드 진행률**: 업로드 진행 상태
4. **자주 조회되는 데이터**: 프로젝트 목록, 템플릿 목록 캐싱

### 데이터 구조

#### 1. 사용자 세션
```redis
# Key: session:{user_id}
# Type: Hash
# TTL: 24 hours

HSET session:550e8400-e29b-41d4-a716-446655440000 
  user_id "550e8400-e29b-41d4-a716-446655440000"
  email "user@example.com"
  name "홍길동"
  role "user"
  last_activity "2025-10-14T15:30:00Z"

EXPIRE session:550e8400-e29b-41d4-a716-446655440000 86400
```

**JSON 형식 (조회 시)**:
```json
{
  "user_id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "name": "홍길동",
  "role": "user",
  "last_activity": "2025-10-14T15:30:00Z"
}
```

#### 2. AI 작업 진행 상태
```redis
# Key: pipeline:{project_id}
# Type: Hash
# TTL: 1 hour

HSET pipeline:7c9e6679-7425-40de-944b-e07fc1f90ae7
  status "running"
  current_node "llm_generate"
  progress "65"
  started_at "2025-10-14T14:32:00Z"
  nodes_completed '["extract_data","validate_normalize","feature_engineering"]'
  
EXPIRE pipeline:7c9e6679-7425-40de-944b-e07fc1f90ae7 3600
```

**JSON 형식**:
```json
{
  "status": "running",
  "current_node": "llm_generate",
  "progress": 65,
  "started_at": "2025-10-14T14:32:00Z",
  "nodes_completed": ["extract_data", "validate_normalize", "feature_engineering"]
}
```

#### 3. 파일 업로드 진행률
```redis
# Key: upload:{file_id}
# Type: Hash
# TTL: 1 hour

HSET upload:f47ac10b-58cc-4372-a567-0e02b2c3d479
  filename "재무상태표_2024.xlsx"
  size "245760"
  uploaded "180000"
  progress "73"
  status "uploading"
  
EXPIRE upload:f47ac10b-58cc-4372-a567-0e02b2c3d479 3600
```

**JSON 형식**:
```json
{
  "filename": "재무상태표_2024.xlsx",
  "size": 245760,
  "uploaded": 180000,
  "progress": 73,
  "status": "uploading"
}
```

#### 4. 프로젝트 목록 캐시
```redis
# Key: projects:user:{user_id}
# Type: String (JSON)
# TTL: 5 minutes

SET projects:user:550e8400-e29b-41d4-a716-446655440000 '[
  {
    "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "name": "(주)ABC기업 회생신청",
    "status": "inProgress",
    "progress": 65
  }
]'

EXPIRE projects:user:550e8400-e29b-41d4-a716-446655440000 300
```

---

## 🌐 API 엔드포인트

### Base URL
```
Production: https://api.legal-doc-ai.com/v1
Development: http://localhost:8000/v1
```

### 인증
```
Authorization: Bearer {JWT_TOKEN}
```

---

## 1. 인증 API

### POST /auth/register
사용자 등록

**Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "name": "홍길동",
  "phone": "010-1234-5678",
  "organization": "ABC 법무법인"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "name": "홍길동",
      "role": "user",
      "created_at": "2025-10-14T10:00:00Z"
    },
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 86400
  }
}
```

### POST /auth/login
로그인

**Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "name": "홍길동",
      "role": "user"
    },
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 86400
  }
}
```

### POST /auth/refresh
토큰 갱신

**Request**:
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expires_in": 86400
  }
}
```

---

## 2. 프로젝트 API

### GET /projects
프로젝트 목록 조회

**Query Parameters**:
- `type`: corporate | personal (선택)
- `status`: draft | inProgress | review | complete (선택)
- `page`: 페이지 번호 (기본값: 1)
- `limit`: 페이지당 항목 수 (기본값: 20)

**Request**:
```
GET /projects?type=corporate&status=inProgress&page=1&limit=10
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
        "name": "(주)ABC기업 회생신청",
        "type": "corporate",
        "procedure": "회생신청",
        "court": "서울중앙지방법원",
        "status": "inProgress",
        "progress": 65,
        "created_at": "2025-10-10T10:00:00Z",
        "updated_at": "2025-10-14T15:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "total_pages": 1
    }
  }
}
```

### POST /projects
새 프로젝트 생성

**Request**:
```json
{
  "name": "(주)ABC기업 회생신청",
  "type": "corporate",
  "procedure": "회생신청",
  "court": "서울중앙지방법원",
  "metadata": {
    "company_registration_number": "123-45-67890",
    "representative": "김대표",
    "industry": "제조업"
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "project": {
      "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "user_id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "(주)ABC기업 회생신청",
      "type": "corporate",
      "procedure": "회생신청",
      "court": "서울중앙지방법원",
      "status": "draft",
      "progress": 0,
      "created_at": "2025-10-14T10:00:00Z",
      "updated_at": "2025-10-14T10:00:00Z",
      "metadata": {
        "company_registration_number": "123-45-67890",
        "representative": "김대표",
        "industry": "제조업"
      }
    }
  }
}
```

### GET /projects/{project_id}
프로젝트 상세 조회

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "project": {
      "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "name": "(주)ABC기업 회생신청",
      "type": "corporate",
      "procedure": "회생신청",
      "court": "서울중앙지방법원",
      "status": "inProgress",
      "progress": 65,
      "created_at": "2025-10-10T10:00:00Z",
      "updated_at": "2025-10-14T15:30:00Z",
      "metadata": {
        "company_registration_number": "123-45-67890",
        "representative": "김대표",
        "industry": "제조업",
        "total_assets": 5000000000,
        "total_liabilities": 4000000000
      }
    },
    "stats": {
      "files_count": 4,
      "documents_count": 1,
      "quality_issues": {
        "errors": 0,
        "warnings": 2,
        "info": 1
      }
    }
  }
}
```

### PATCH /projects/{project_id}
프로젝트 수정

**Request**:
```json
{
  "name": "(주)ABC기업 회생신청 (수정)",
  "status": "review",
  "progress": 85
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "project": {
      "id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "name": "(주)ABC기업 회생신청 (수정)",
      "status": "review",
      "progress": 85,
      "updated_at": "2025-10-14T16:00:00Z"
    }
  }
}
```

### DELETE /projects/{project_id}
프로젝트 삭제

**Response** (204 No Content)

---

## 3. 파일 API

### POST /projects/{project_id}/files/upload
파일 업로드 (Multipart)

**Request** (multipart/form-data):
```
POST /projects/7c9e6679/files/upload

Content-Type: multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxkTrZu0gW

------WebKitFormBoundary7MA4YWxkTrZu0gW
Content-Disposition: form-data; name="file"; filename="재무상태표_2024.xlsx"
Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet

[Binary file data]
------WebKitFormBoundary7MA4YWxkTrZu0gW--
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "file": {
      "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "filename": "재무상태표_2024.xlsx",
      "file_type": "excel",
      "size": 245760,
      "upload_status": "uploaded",
      "s3_url": "https://s3.amazonaws.com/legal-docs-prod/uploads/...",
      "uploaded_at": "2025-10-14T10:30:00Z"
    }
  }
}
```

### GET /projects/{project_id}/files
프로젝트의 파일 목록

**Query Parameters**:
- `file_type`: excel | document | image (선택)

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "files": [
      {
        "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        "filename": "재무상태표_2024.xlsx",
        "file_type": "excel",
        "size": 245760,
        "upload_status": "processed",
        "uploaded_at": "2025-10-14T10:30:00Z",
        "metadata": {
          "sheet_count": 3,
          "sheet_names": ["재무상태표", "손익계산서", "현금흐름표"]
        }
      }
    ],
    "total": 4
  }
}
```

### DELETE /files/{file_id}
파일 삭제

**Response** (204 No Content)

---

## 4. 엑셀 매핑 API

### POST /projects/{project_id}/excel-mapping
엑셀 매핑 생성/업데이트

**Request**:
```json
{
  "file_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "sheet_name": "재무상태표",
  "mapping_config": {
    "mappings": [
      {
        "document_field": "total_assets",
        "document_field_label": "자산총계",
        "excel_column": "D",
        "excel_row": "15",
        "data_type": "number",
        "required": true
      },
      {
        "document_field": "total_liabilities",
        "document_field_label": "부채총계",
        "excel_column": "D",
        "excel_row": "25",
        "data_type": "number",
        "required": true
      }
    ]
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "mapping": {
      "id": "a1b2c3d4-e5f6-7890-a012-b3c4d5e6f7a8",
      "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "file_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "sheet_name": "재무상태표",
      "mapping_config": {...},
      "created_at": "2025-10-14T11:00:00Z"
    }
  }
}
```

### POST /projects/{project_id}/excel-mapping/auto-map
자동 매핑

**Request**:
```json
{
  "file_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "sheet_name": "재무상태표",
  "template_id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "mapping_suggestions": [
      {
        "document_field": "total_assets",
        "document_field_label": "자산총계",
        "excel_column": "D",
        "excel_row": "15",
        "confidence": 0.95,
        "sample_value": "5000000000"
      },
      {
        "document_field": "total_liabilities",
        "document_field_label": "부채총계",
        "excel_column": "D",
        "excel_row": "25",
        "confidence": 0.92,
        "sample_value": "4000000000"
      }
    ],
    "overall_confidence": 0.89
  }
}
```

### GET /projects/{project_id}/excel-mapping
매핑 조회

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "mappings": [
      {
        "id": "a1b2c3d4-e5f6-7890-a012-b3c4d5e6f7a8",
        "file_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        "sheet_name": "재무상태표",
        "mapping_config": {...},
        "created_at": "2025-10-14T11:00:00Z"
      }
    ]
  }
}
```

---

## 5. 문서 생성 API

### POST /projects/{project_id}/documents/generate
문서 생성 시작

**Request**:
```json
{
  "template_id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1",
  "ai_model": "gpt4o",
  "generation_config": {
    "temperature": 0.3,
    "max_tokens": 4000,
    "custom_instructions": "법률 문서 작성 시 정확한 법률 용어 사용"
  }
}
```

**Response** (202 Accepted):
```json
{
  "success": true,
  "data": {
    "document": {
      "id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
      "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "template_id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1",
      "generation_status": "generating",
      "created_at": "2025-10-14T14:32:00Z"
    },
    "pipeline_run_id": "a1b2c3d4-e5f6-7890-a123-b4c5d6e7f8a9"
  },
  "message": "문서 생성이 시작되었습니다. /documents/{document_id}/status로 진행 상태를 확인하세요."
}
```

### GET /documents/{document_id}/status
문서 생성 진행 상태 (WebSocket 또는 Polling)

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "document_id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
    "status": "generating",
    "progress": 65,
    "current_step": "llm_generate",
    "steps": [
      {
        "name": "AI 내용 준비",
        "status": "complete",
        "duration": 2.1
      },
      {
        "name": "서술형 문단 생성",
        "status": "in_progress",
        "progress": 65
      },
      {
        "name": "문서 양식 작성",
        "status": "pending"
      }
    ],
    "estimated_completion": "2025-10-14T14:35:00Z"
  }
}
```

**WebSocket 이벤트**:
```json
{
  "event": "document_generation_progress",
  "data": {
    "document_id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
    "status": "generating",
    "progress": 75,
    "current_step": "template_binding",
    "message": "문서 양식 작성 중..."
  }
}
```

### GET /documents/{document_id}
생성된 문서 조회

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "document": {
      "id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
      "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "template_id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1",
      "title": "회생신청서 - (주)ABC기업",
      "version": 1,
      "pages": 47,
      "docx_url": "https://s3.amazonaws.com/.../document.docx",
      "pdf_url": "https://s3.amazonaws.com/.../document.pdf",
      "generation_status": "complete",
      "ai_model": "gpt4o",
      "generated_at": "2025-10-14T14:35:00Z",
      "generation_duration_seconds": 178
    }
  }
}
```

### GET /projects/{project_id}/documents
프로젝트의 문서 목록

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "documents": [
      {
        "id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
        "title": "회생신청서 - (주)ABC기업",
        "version": 1,
        "pages": 47,
        "docx_url": "https://s3.amazonaws.com/.../document.docx",
        "pdf_url": "https://s3.amazonaws.com/.../document.pdf",
        "generation_status": "complete",
        "generated_at": "2025-10-14T14:35:00Z"
      }
    ],
    "total": 1
  }
}
```

---

## 6. 품질 확인 API

### POST /projects/{project_id}/quality-check
품질 확인 실행

**Request**:
```json
{
  "check_types": ["data_completeness", "data_consistency", "outlier_detection"]
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "quality_report": {
      "project_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      "checked_at": "2025-10-14T11:45:00Z",
      "stats": {
        "total_issues": 3,
        "errors": 0,
        "warnings": 2,
        "info": 1
      },
      "overall_status": "warning",
      "can_generate": true
    }
  }
}
```

### GET /projects/{project_id}/quality-issues
품질 이슈 목록

**Query Parameters**:
- `severity`: error | warning | info (선택)

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "issues": [
      {
        "id": "e5f6a7b8-c9d0-1234-e567-f8a9b0c1d2e3",
        "severity": "warning",
        "category": "이상치",
        "title": "단기차입금 전년 대비 300% 증가",
        "description": "2023년 단기차입금이 전년 대비 급격히 증가하여 재무 안정성에 의문이 제기될 수 있습니다.",
        "source": "재무상태표_2023.xlsx, B45",
        "suggestion": "회생계획안에 차입금 증가 사유를 명확히 서술하는 것이 권장됩니다.",
        "is_resolved": false,
        "created_at": "2025-10-14T11:45:00Z"
      }
    ],
    "total": 3
  }
}
```

### PATCH /quality-issues/{issue_id}/resolve
이슈 해결 표시

**Request**:
```json
{
  "resolution_note": "차입금 증가 사유를 문서에 추가함"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "issue": {
      "id": "e5f6a7b8-c9d0-1234-e567-f8a9b0c1d2e3",
      "is_resolved": true,
      "resolved_at": "2025-10-14T12:00:00Z",
      "resolved_by": "550e8400-e29b-41d4-a716-446655440000"
    }
  }
}
```

---

## 7. 템플릿 API (관리자)

### GET /templates
템플릿 목록

**Query Parameters**:
- `procedure`: 회생신청 | 파산신청 등 (선택)
- `court`: 법원명 (선택)
- `is_active`: true | false (선택)

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "templates": [
      {
        "id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1",
        "name": "회생신청서 (서울중앙지법)",
        "procedure": "회생신청",
        "court": "서울중앙지방법원",
        "version": "2.3",
        "estimated_pages": 45,
        "sections": ["신청인 정보", "재무상태", "회생계획 개요"],
        "is_active": true,
        "updated_at": "2025-09-15T10:30:00Z"
      }
    ],
    "total": 12
  }
}
```

### POST /templates
새 템플릿 업로드

**Request** (multipart/form-data):
```
POST /templates

Content-Type: multipart/form-data

file: [DOCX file]
name: "회생신청서 (서울중앙지법)"
procedure: "회생신청"
court: "서울중앙지방법원"
version: "2.4"
changelog: "법원 양식 변경사항 반영"
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "template": {
      "id": "b1c2d3e4-f5a6-7890-b123-c4d5e6f7a8b9",
      "name": "회생신청서 (서울중앙지법)",
      "procedure": "회생신청",
      "court": "서울중앙지방법원",
      "version": "2.4",
      "is_active": false,
      "created_at": "2025-10-14T16:00:00Z"
    }
  }
}
```

### PATCH /templates/{template_id}/activate
템플릿 활성화/비활성화

**Request**:
```json
{
  "is_active": true
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "template": {
      "id": "9a8b7c6d-5e4f-3210-a987-b6c5d4e3f2a1",
      "is_active": true,
      "updated_at": "2025-10-14T16:05:00Z"
    }
  }
}
```

---

## 8. 감사 로그 API

### GET /projects/{project_id}/audit-logs
프로젝트 감사 로그

**Query Parameters**:
- `action`: 액션 유형 (선택)
- `page`: 페이지 번호 (기본값: 1)
- `limit`: 페이지당 항목 수 (기본값: 50)

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": "f1a2b3c4-d5e6-7890-f123-a4b5c6d7e8f9",
        "user_id": "550e8400-e29b-41d4-a716-446655440000",
        "user_name": "홍길동",
        "action": "document_generated",
        "resource_type": "document",
        "resource_id": "d1e2f3a4-b5c6-7890-d123-e4f5a6b7c8d9",
        "details": {
          "template_name": "회생신청서 (서울중앙지법)",
          "ai_model": "gpt4o",
          "pages": 47
        },
        "created_at": "2025-10-14T14:35:00Z"
      },
      {
        "id": "a2b3c4d5-e6f7-8901-a234-b5c6d7e8f9a0",
        "user_id": "550e8400-e29b-41d4-a716-446655440000",
        "user_name": "홍길동",
        "action": "file_uploaded",
        "resource_type": "file",
        "resource_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        "details": {
          "filename": "재무상태표_2024.xlsx",
          "size": 245760
        },
        "created_at": "2025-10-14T10:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 25,
      "total_pages": 1
    }
  }
}
```

---

## 🔗 컴포넌트별 API 매핑

### LandingPage.tsx
- 인증 필요 없음
- 정적 콘텐츠

### CorporateDashboard.tsx / PersonalDashboard.tsx

**사용 API**:
1. `GET /projects?type=corporate` - 프로젝트 목록
2. `POST /projects` - 새 프로젝트 생성

**데이터 플로우**:
```
컴포넌트 마운트
  → GET /projects (프로젝트 목록 로드)
  → 상태 업데이트 (projects)
  
"새 프로젝트" 버튼 클릭
  → POST /projects (프로젝트 생성)
  → 프로젝트 상세 페이지로 이동
```

### ProjectDetail.tsx

**사용 API**:
1. `GET /projects/{id}` - 프로젝트 상세
2. `GET /projects/{id}/files` - 파일 목록
3. `GET /projects/{id}/documents` - 문서 목록
4. `GET /projects/{id}/audit-logs` - 감사 로그

**데이터 플로우**:
```
컴포넌트 마운트
  → GET /projects/{id} (프로젝트 정보)
  → GET /projects/{id}/files (파일 목록)
  → GET /projects/{id}/documents (문서 목록)
  → 상태 업데이트

탭 전환
  → "작업 진행" 탭: Redis에서 실시간 상태 폴링
  → "감사 로그" 탭: GET /projects/{id}/audit-logs
```

### FileUpload.tsx

**사용 API**:
1. `POST /projects/{id}/files/upload` - 파일 업로드
2. `GET /projects/{id}/files` - 업로드된 파일 목록
3. `DELETE /files/{file_id}` - 파일 삭제

**데이터 플로우**:
```
파일 선택
  → 클라이언트 측 검증 (크기, 형식)
  → POST /projects/{id}/files/upload (multipart)
  → 업로드 진행률 표시 (onUploadProgress)
  → 업로드 완료
  → GET /projects/{id}/files (목록 갱신)
```

### ExcelMapping.tsx

**사용 API**:
1. `GET /projects/{id}/files?file_type=excel` - 엑셀 파일 목록
2. `POST /projects/{id}/excel-mapping/auto-map` - 자동 매핑
3. `POST /projects/{id}/excel-mapping` - 매핑 저장
4. `GET /projects/{id}/excel-mapping` - 저장된 매핑 조회

**데이터 플로우**:
```
컴포넌트 마운트
  → GET /projects/{id}/files?file_type=excel
  → 엑셀 파일 목록 표시

"자동 매핑" 버튼 클릭
  → POST /projects/{id}/excel-mapping/auto-map
  → 매핑 제안 받음
  → UI에 반영

"저장" 버튼 클릭
  → POST /projects/{id}/excel-mapping
  → 매핑 저장 완료
```

### DocumentGeneration.tsx

**사용 API**:
1. `GET /templates` - 템플릿 목록
2. `POST /projects/{id}/documents/generate` - 문서 생성 시작
3. `GET /documents/{id}/status` - 진행 상태 (WebSocket 또는 Polling)
4. `GET /documents/{id}` - 생성 완료된 문서

**데이터 플로우**:
```
컴포넌트 마운트
  → GET /templates (템플릿 목록)
  → 템플릿 선택 UI 표시

"생성 시작" 버튼 클릭
  → POST /projects/{id}/documents/generate
  → document_id 받음
  → WebSocket 연결 또는 Polling 시작
  
실시간 진행 상태 업데이트
  → WebSocket 이벤트 또는 GET /documents/{id}/status
  → 진행률 UI 업데이트 (0% → 100%)
  
생성 완료
  → GET /documents/{id}
  → 다운로드 버튼 활성화
```

### QualityReport.tsx

**사용 API**:
1. `POST /projects/{id}/quality-check` - 품질 확인 실행
2. `GET /projects/{id}/quality-issues` - 이슈 목록
3. `PATCH /quality-issues/{issue_id}/resolve` - 이슈 해결

**데이터 플로우**:
```
컴포넌트 마운트
  → POST /projects/{id}/quality-check
  → GET /projects/{id}/quality-issues
  → 이슈 통계 계산 및 표시

이슈 해결
  → PATCH /quality-issues/{id}/resolve
  → 이슈 목록 갱신
```

### TemplateManager.tsx

**사용 API**:
1. `GET /templates` - 템플릿 목록
2. `POST /templates` - 새 템플릿 업로드
3. `PATCH /templates/{id}/activate` - 활성화/비활성화

**데이터 플로우**:
```
컴포넌트 마운트
  → GET /templates
  → 템플릿 목록 표시

"업로드" 버튼 클릭
  → POST /templates (multipart)
  → 템플릿 목록 갱신

활성화 토글
  → PATCH /templates/{id}/activate
  → 상태 업데이트
```

---

## 📝 에러 응답 형식

모든 에러는 다음 형식으로 반환:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "입력 데이터가 유효하지 않습니다.",
    "details": [
      {
        "field": "email",
        "message": "이메일 형식이 올바르지 않습니다."
      }
    ],
    "timestamp": "2025-10-14T16:00:00Z",
    "request_id": "req_abc123"
  }
}
```

### 에러 코드

| HTTP Status | 코드 | 설명 |
|-------------|------|------|
| 400 | VALIDATION_ERROR | 입력 데이터 검증 실패 |
| 401 | UNAUTHORIZED | 인증 실패 |
| 403 | FORBIDDEN | 권한 없음 |
| 404 | NOT_FOUND | 리소스를 찾을 수 없음 |
| 409 | CONFLICT | 리소스 충돌 (중복 등) |
| 429 | RATE_LIMIT_EXCEEDED | 요청 한도 초과 |
| 500 | INTERNAL_ERROR | 서버 내부 오류 |
| 503 | SERVICE_UNAVAILABLE | 서비스 일시 중단 |

---

**마지막 업데이트**: 2025-10-14  
**API 버전**: v1.0.0

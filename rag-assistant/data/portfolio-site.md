# 포트폴리오 웹사이트 프로젝트

## 개요

서민주의 개인 포트폴리오 웹사이트입니다. AI Agent를 활용해 기획부터 디자인 설계, 프론트엔드, 백엔드, RAG 기반 AI 검색 기능까지 직접 구현한 인터랙티브 포트폴리오입니다. PPT 스타일 섹션 내비게이션과 손그림 디자인을 적용했습니다. 초기 버전의 커스텀 커서와 Three.js 3D 배경은 손그림 디자인으로 바꾸면서 제거했습니다.

## 기술 스택

- **프레임워크**: Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **스타일링**: Tailwind CSS v4 + shadcn/ui
- **그래픽/애니메이션**: SVG 펜 선 + Framer Motion (초기 버전은 Three.js + @react-three/fiber 3D 배경 사용)
- **데이터베이스**: Prisma + Neon PostgreSQL (서버리스)
- **AI/RAG**: Python FastAPI + 순수 Python TF-IDF 키워드 검색 + Groq API (gpt-oss-20b)
- **AI Agent**: Claude API (claude-sonnet-4) Tool-use + Hallucination 검증
- **배포**: Vercel (프론트엔드) + Render (RAG 서버)

## 아키텍처

3-레이어 독립 아키텍처로 설계되어 있습니다:

1. **Frontend (Vercel)**: Next.js App Router, RSC 기반 서버 렌더링, SVG 손그림 화면
2. **Data (Neon PostgreSQL)**: Prisma ORM으로 블로그 글과 AI 요청 제한을 관리. 초기에는 관리자 페이지에서 콘텐츠를 수정하는 CMS를 직접 구현해 운영했으나, 현재는 제거하고 콘텐츠를 코드로 관리
3. **AI/RAG (Render)**: Python FastAPI 서버, 순수 Python TF-IDF 기반 검색 + Groq LLM 답변 생성

## RAG AI Assistant

포트폴리오 안에 AI Assistant가 내장되어 있습니다. 사용자가 질문을 입력하면:

1. 마크다운 문서를 800자 청크, 150자 overlap으로 분할
2. 순수 Python TF-IDF 키워드 검색으로 관련 청크를 찾음
3. 검색 점수가 임계값 미만이면 LLM을 호출하지 않고 "근거를 찾지 못했다"고 응답
4. 근거가 있으면 Groq LLM(gpt-oss-20b)이 검색된 context만으로 답변 생성
5. 답변과 함께 근거가 된 문서의 출처를 표시

RAG 서버는 순수 Python 기반으로 경량화되어 있으며, 외부 유료 서비스 없이 비용 0원으로 운영됩니다. 기존에는 sentence-transformers + FAISS를 사용했으나, Render 무료 티어의 메모리 제한(512MB)으로 인해 순수 Python TF-IDF 기반으로 변경했습니다.

### Claude Tool-use Agent 확장

기존 키워드 검색 + Groq LLM 파이프라인 위에 Claude API Tool-use Agent를 추가 구현했습니다. 단순 검색→답변이 아니라, Agent가 질문을 분석해 적절한 도구를 선택하고 실행하는 구조입니다.

**Agent 아키텍처:**
1. 사용자 질문 + 대화 히스토리 → Claude API 호출 (4개 도구 정의 포함)
2. Claude가 tool_use 반환 → 도구 실행 (기존 KeywordIndex 재사용) → 결과를 메시지에 추가 → 다시 Claude 호출
3. Claude가 end_turn 반환 → 최종 답변 추출
4. 별도 Claude 호출로 Hallucination 검증 (답변이 근거 자료에 기반하는지 확인)

**4개 도구:**
- search_portfolio: 포트폴리오 전체 키워드 검색
- get_project_details: 특정 프로젝트 상세 검색
- compare_skills: 기술 스택 비교 검색
- get_contact_info: 연락처 정보 반환

**핵심 설계 결정:**
- 대화 상태는 Stateless (history를 요청에 포함, 서버 세션 저장 불필요)
- Hallucination 검증은 별도 Claude 호출 (같은 턴에서 자기 검증하면 정확도가 낮음)
- 기존 /ask 엔드포인트를 유지하면서 새 /agent/chat 엔드포인트 추가 (레거시 호환)
- Agent 실패 시 기존 /ask로 자동 폴백
- 프론트엔드에 도구 사용 내역(파란 배지)과 검증 결과(초록/빨간 배지) 표시

**시연할 수 있는 역량:**
- Claude API Tool Use 구현 (도구 정의, Agent 루프, 멀티턴 도구 호출)
- 멀티턴 대화 (대화 히스토리 관리)
- Hallucination 탐지 (별도 검증 호출)
- 평가 시스템 (도구 선택 정확도, 응답 품질, Hallucination 비율 측정)

### 검색 품질 평가

검색 동작을 회귀 테스트하기 위해 평가 데이터셋을 만들었습니다. answerable, unanswerable, 한국어 paraphrase, false premise, cross-project confusion, 영어 질문 카테고리로 구성되어 있고, Groq API key 없이 실행되는 retrieval 평가기가 source hit rate와 no-evidence routing 정확도를 측정합니다. 이 평가는 GitHub Actions에서 pytest와 함께 실행됩니다.

## 핵심 기능

### PPT 스타일 섹션 내비게이션
- 6개 섹션(About, Experience, Projects, Articles, Skills, Contact)을 독립 화면 단위로 구성
- 상단 메뉴와 좌우 화살표로 이동하고, 현재 섹션은 메뉴에 펜 동그라미로 표시
- Projects는 내부 스크롤로 분리해 콘텐츠 스크롤과 섹션 이동이 충돌하지 않도록 처리

### 프로젝트 상세 모달
- contentBlocks 배열을 순회하며 블록 타입별 렌더링 (text, image, video, pdf, code, section-heading 등 14가지 타입)
- 모달 배경 스크롤 잠금, 키보드(Escape, ←→) 조작 지원

### 손그림 디자인
- 홈은 손그림 맥북과 스프링 공책 메뉴, 경력은 기찻길, 프로젝트는 코드 편집기에 적은 개발일지, 활동은 빨랫줄에 건 사진으로 표현
- 테두리와 밑줄을 SVG path로 그리고, 요소 크기가 바뀌면 ResizeObserver로 다시 그림
- 제목과 본문에 같은 손글씨 글꼴(나눔손글씨 엄마사랑)을 쓰고, 본문은 읽기 쉽도록 더 크게 표시

### 이전 버전의 3D 배경
- 초기 포트폴리오 사이트의 3D 배경은 Three.js와 React Three Fiber로 와이어프레임 도형, 파티클, 연결선을 렌더링
- 현재는 손그림 디자인으로 교체해 사용하지 않음

### 디자인 시스템
- design.md에 색상, 여백, 타이포그래피, 모션 규칙을 먼저 정의
- 섹션별 md 파일로 레이아웃을 분리해 일관된 디자인 유지

## 이 프로젝트에서 보여주는 역량

- AI Agent(Claude Code) 협업 개발 — 기획, 설계, 구현, 디버깅에 AI를 활용하고 QA 관점에서 검증
- Next.js 풀스택 개발 — RSC, App Router, Prisma, PostgreSQL
- SVG 그래픽 구현 — 펜 선을 그리는 함수 직접 구현
- Three.js 3D 웹 구현 — 초기 버전에서 React Three Fiber로 섹션 연동 애니메이션 구현
- Python RAG 파이프라인 — TF-IDF 검색, no-evidence 라우팅, 비동기 Groq LLM 호출, FastAPI
- Claude API Tool-use Agent — 도구 선택·실행 Agent 루프, Hallucination 검증, 멀티턴 대화
- 디자인 시스템 문서화 — design.md 기반 일관된 UI/UX 유지
- 비용 0원 AI 인프라 — 로컬 검색 + Groq 무료 티어 조합

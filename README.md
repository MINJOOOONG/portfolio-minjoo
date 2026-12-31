# MJ.dev — 인터랙티브 포트폴리오

> **QA 엔지니어 경험과 백엔드 개발 역량을 갖춘 풀스택 개발자 서민주(Minjoo Suh)의 포트폴리오 웹사이트.**
> 단순 정적 페이지가 아니라, **경량 RAG AI 어시스턴트 · 3D 인터랙션 · 회귀 테스트**을 직접 설계·구현한 풀스택 프로덕트입니다.

> 콘텐츠 수정 방법, Claude Agent 오류 전환, 요청 제한과 회귀 검증은 [운영 문서](docs/maintenance.md)에 정리되어 있습니다.

🔗 **Live**: [portfolio-minjoo.vercel.app](https://portfolio-minjoo.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![Postgres](https://img.shields.io/badge/Neon_Postgres-Serverless-336791?logo=postgresql&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?logo=threedotjs&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-RAG_API-009688?logo=fastapi&logoColor=white)

---

## 📌 한눈에 보기 (TL;DR)

| 무엇을 만들었나 | 어떻게 |
| --- | --- |
| **풀스택 포트폴리오 웹앱** | Next.js 16 App Router + React 19 + TypeScript, Vercel 서버리스 배포 |
| **코드 기반 콘텐츠 관리** | 경력·프로젝트·스킬을 타입이 있는 데이터 파일 하나로 관리, 변경은 PR과 CI를 거쳐 배포 |
| **문서 근거 기반 RAG 어시스턴트** | **벡터 DB 없이** 순수 Python TF-IDF 검색 + 근거 없으면 LLM 호출 자체를 생략, 45개 평가 케이스로 회귀 검증 |
| **AI 요청 제한** | PostgreSQL 카운터를 공유하는 IP 기준 Rate Limiting |
| **3D 인터랙티브 경험** | Three.js + React Three Fiber, 프로젝트별 6개 커스텀 3D 씬 |
| **동적 PDF 이력서** | `@react-pdf/renderer`로 클라이언트에서 이력서 생성·다운로드 |

> 단순 토이 프로젝트가 아니라 **프론트엔드·백엔드·DB·LLM 인프라**을 한 사람이 end-to-end로 책임진 프로덕트입니다.

---

## 🏗 아키텍처

이 프로젝트는 **두 개의 독립 배포 단위**로 구성됩니다. 무거운 LLM/검색 로직을 Next.js 서버리스 함수와 분리해, 각자 적합한 인프라에서 독립적으로 스케일·재배포되도록 설계했습니다.

```
┌─────────────────────────────────────┐        ┌──────────────────────────────┐
│   Next.js 16 App (Vercel)           │        │  RAG API (FastAPI / Python)  │
│                                     │        │  Render · Railway · Fly.io   │
│  • 포트폴리오 6개 섹션 (SSR/CSR)     │  POST  │                              │
│  • 콘텐츠 데이터 (src/data)          │ /ask   │  • TF-IDF 키워드 인덱스       │
│  • API Routes (portfolio-assistant)│ ─────▶ │  • 점수 threshold 미만 → 즉시  │
│  • Three.js 3D 애니메이션             │        │    no-evidence 응답 (LLM 생략)│
│                                     │ ◀───── │  • 근거 있으면 Groq 비동기 호출│
│         │                           │ answer │    (gpt-oss-20b)              │
│         ▼                           │sources │  data/*.md (포트폴리오 지식)  │
│  Neon Postgres (Prisma 7 ORM)       │        └──────────────────────────────┘
│  BlogPost · 요청 제한 카운터         │
└─────────────────────────────────────┘
```

**설계 의도**
- LLM 추론·검색 인덱스는 콜드스타트가 무겁고 메모리를 많이 쓰므로, Vercel 서버리스가 아닌 **상시 구동 Python 서버**로 분리.
- Next.js 앱은 정적·동적 렌더링에 집중 → 빠른 빌드·배포 사이클 유지.
- 두 서버는 `POST /ask` HTTP 인터페이스로만 통신해 결합도를 낮춤.

---

## 🛠 기술 스택

| 분류 | 기술 | 선택 이유 |
| --- | --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack) | 서버 컴포넌트 + 서버리스 API를 한 코드베이스에서 |
| **Language** | TypeScript 5 | 도메인 모델·API 타입 안정성 |
| **UI / Styling** | Tailwind CSS v4 + shadcn/ui + Radix(base-ui) | 빠른 디자인 시스템 구축, 접근성 확보 |
| **Database** | Neon Postgres (Serverless) + Prisma 7 ORM | 서버리스 환경에 맞는 커넥션 풀링(`@prisma/adapter-neon`) |
| **3D Graphics** | Three.js + React Three Fiber / Drei | 선언적 3D 씬 관리 |
| **Animation** | Framer Motion | 컴포넌트 전환 + 스프링 기반 커서 추적 |
| **PDF** | `@react-pdf/renderer`, `react-pdf` | 클라이언트 동적 이력서 생성 / 논문 PDF 뷰어 |
| **Markdown** | react-markdown + remark-gfm + rehype-highlight | 블로그·문서 렌더링, 코드 하이라이트 |
| **AI Backend** | FastAPI + httpx(AsyncClient) + Groq API | 경량 RAG 서버, 비동기 LLM 호출 |
| **AI 품질 검증** | pytest + 자체 평가 데이터셋 + GitHub Actions | 검색 품질·no-evidence 동작 회귀 감지 |
| **Deployment** | Vercel (앱) + Render/Railway (RAG API) | 각 워크로드에 최적화된 분리 배포 |

---

## ✨ 주요 기능 (구현 디테일 포함)

### 1. 코드 기반 콘텐츠 관리
- 소개·경력·프로젝트·스킬·학력·자격증은 `src/data/portfolio-data.ts` 한 파일에서 관리합니다.
- 변경 이력이 Git에 남고, 타입 검사와 테스트를 통과해야 배포됩니다.
- 초기에는 DB 기반 관리자 CMS로 운영했으나, 1인 운영에는 코드 관리가 더 단순해 제거했습니다.

### 2. 문서 근거 기반 RAG 어시스턴트 (`rag-assistant/`)

포트폴리오 문서를 근거로 질문에 답하는 FastAPI 서비스입니다. 아래 12개 항목은 모두 저장소의 실제 코드·테스트·평가 결과와 대응합니다.

#### 2.1 문제 정의

포트폴리오 챗봇에서 가장 위험한 실패는 "답을 못 하는 것"이 아니라 **문서에 없는 경력을 그럴듯하게 지어내는 것**입니다. 채용 담당자가 보는 서비스이므로, 잘못된 답변 하나가 이력서 전체의 신뢰를 떨어뜨립니다.

초기 구현에는 이 실패를 유발하는 구조가 있었습니다.

- `rag/embedder.py` 의 `search()` 가 검색 점수가 0이어도 `self.chunks[:top_k]`, 즉 **코퍼스 앞부분을 그대로 반환**했습니다. "서민주의 블록체인 경험을 알려줘" 같은 질문에도 무관한 문서가 context 로 들어갔습니다.
- 시스템 프롬프트에 *"문서에 관련 내용이 일부라도 있으면 (…) 너무 엄격하게 모르겠다고 하지 마세요"* 라는 규칙이 있어, 근거가 약할 때 추측을 유도했습니다.

그래서 이번 작업의 목표는 답변 품질을 "좋아 보이게" 만드는 것이 아니라, **근거가 없을 때 없다고 말하는 동작을 코드로 강제하고 평가로 검증하는 것**이었습니다.

#### 2.2 시스템 아키텍처

```
POST /ask  { question }
     │
     ▼
┌──────────────────────────────────────────────────────────────┐
│ FastAPI (api.py)                                             │
│  lifespan: 문서 로드 → 청킹 → TF-IDF 인덱스 + AsyncClient 생성  │
└──────────────────────────────────────────────────────────────┘
     │
     ▼
 rag/retriever.py — 검색 (점수 포함)
     │
     ├── 최고 점수 < threshold  ──▶  LLM 호출 없음
     │                               answer = no-evidence 문구 (질문 언어에 맞춤)
     │                               sources = []
     │
     └── threshold 이상 ──▶ rag/retriever.py: format_context (최대 6,000자)
                             │
                             ▼
                         rag/chain.py — httpx.AsyncClient 로 Groq 호출
                             │  실패 시 LLMError 로 정규화 → 사용자에겐 고정 문구
                             ▼
                         { answer, sources }
     │
     ▼
 rag/observability.py — 구조화 JSON 로그 1줄 + 인메모리 카운터
```

모듈 구성:

| 파일 | 역할 |
| --- | --- |
| `api.py` | `/ask` · `/health` · `/metrics`, lifespan, 구조화 로그 |
| `rag/config.py` | 환경변수 기반 설정 (`RagSettings`) |
| `rag/loader.py` | `data/*.md` 로드 |
| `rag/chunker.py` | 마크다운 인지 청킹 + overlap |
| `rag/embedder.py` | TF-IDF 인덱스, 질의 정규화, 점수 계산 |
| `rag/retriever.py` | threshold 적용 검색, context 구성, source 목록 |
| `rag/chain.py` | 프롬프트, 비동기 Groq 호출, 오류 정규화 |
| `rag/observability.py` | JSON 로그, 카운터/지연시간 집계 |
| `evaluation/` | 평가 데이터셋과 평가기 |

#### 2.3 Retrieval 방식과 선택 이유

벡터 DB 대신 **순수 Python TF-IDF 인덱스**를 직접 구현했습니다. 문서 9개 · 청크 92개 규모에서는 임베딩 모델의 메모리(Render 무료 티어 512MB)가 정확도 이득보다 큰 비용이었고, 외부 임베딩 API 의존성도 없애고 싶었기 때문입니다.

점수는 **IDF² 가중 질의 커버리지**입니다.

```
score = Σ(질의 토큰 weight × 매칭 강도) / Σ(질의 토큰 weight)      → 0.0 ~ 1.0
```

- `weight` = 해당 토큰 IDF의 **제곱**. 코퍼스에 아예 없는 토큰은 IDF 상한값을 받습니다. 제곱을 쓰는 이유는, 선형 IDF에서는 "서민주의 **블록체인** 프로젝트 경험"처럼 흔한 토큰 여러 개가 미등장 핵심 토큰 하나를 덮어 근거 없는 질문이 통과했기 때문입니다.
- `매칭 강도` = 정확 일치 1.0 → 어간 일치 0.7 → 부분 문자열 0.5 / 0.3.
- 점수가 [0, 1]로 정규화되므로 문서 길이·질문 길이와 무관하게 **단일 threshold** 로 근거 유무를 판정할 수 있습니다.

한국어는 형태소 분석기 없이 다룹니다.

- **조사·어미 사전 기반 stemming** (`_KOREAN_SUFFIXES`): "구현했나요" → "구현", "프로젝트에서는" → "프로젝트". 최대 2회 연쇄로 분리합니다.
- **질의 정규화** (`canonical_term`): 활용형과 어간 후보 중 document frequency 가 가장 높은 표면형을 고릅니다. "토스에서"는 한 청크에만 통째로 등장해 IDF가 비정상적으로 높았고 다른 청크의 "토스"와 매칭되지 않았는데, 정규화로 해결했습니다.
- 초기 구현은 "한글 토큰의 모든 2자 이상 접두어"를 어간 후보로 삼았지만, 그러면 코퍼스에 없는 **"블록체인"이 "블록"(코드 블록)에 매칭**되어 오탐이 났습니다. 접미사 사전으로 제한해 이 오탐을 없앴습니다 (`tests/test_retrieval.py::test_unrelated_compound_is_not_stemmed_into_corpus_word`).

#### 2.4 실제 chunking 설정

`chunk_size=800`, `chunk_overlap=150` (`rag/config.py`). 이전 구현은 `chunk_overlap` 인자를 받기만 하고 **분할 로직에서 전혀 쓰지 않았습니다.** 지금은 실제로 적용됩니다.

1. 마크다운 헤더(`#`~`######`) 경계에서 먼저 자릅니다. 구분자를 소비하지 않으므로 헤더 텍스트가 유실되지 않습니다. (이전 `text.split("\n## ")` 구현은 `## ` 접두어를 잘라먹었습니다.)
2. 헤더 블록이 여전히 크면 빈 줄 → 줄바꿈 → 공백 순으로 더 나눕니다.
3. 조각들을 `chunk_size` 한도까지 다시 이어 붙입니다.
4. 인접 청크 앞에 직전 청크의 꼬리 `chunk_overlap` 글자를 단어 경계에 맞춰 붙입니다.

따라서 청크 본문은 800자 이하, overlap 포함 전체 길이는 최대 950자입니다. `chunk_overlap`이 음수이거나 `chunk_size` 이상이면 `ValueError` 로 거부합니다.

#### 2.5 no-evidence 처리 방식

검색 최고 점수가 threshold(`RAG_SCORE_THRESHOLD`, 기본 `0.40`) 미만이면:

- **LLM을 호출하지 않습니다.** (근거 없는 context 로 생성 자체를 시작하지 않음)
- `sources = []` 를 반환합니다.
- 질문 언어에 맞춰 안내합니다.
  - 한국어: `현재 포트폴리오 문서에서는 이 질문에 답할 근거를 찾지 못했습니다.`
  - 영어: `I could not find enough evidence in the portfolio documents to answer this question.`

응답 스키마(`{answer, sources}`)는 그대로라 기존 Next.js 프론트엔드가 그대로 동작합니다.

threshold 는 임의로 정한 값이 아니라 아래 평가 세트 위에서 스윕해 고른 값입니다. 초기 검색 구현에서 측정한 곡선(45개 케이스 기준, 현재 구현 수치는 아래 2.9 참조):

| threshold | answerable source hit | no-evidence routing |
| --- | --- | --- |
| 0.30 | 89.3% | 69.2% |
| 0.35 | 89.3% | 76.9% |
| **0.40** | **82.1%** | **84.6%** |
| 0.43 | 75.0% | 100.0% |
| 0.50 | 67.9% | 100.0% |

초기 구현에서는 두 기준(각 80%)을 동시에 만족하는 구간 `0.40 ~ 0.41`에서 `0.40`을 채택했습니다. 현재도 기준을 낮추지 않고 같은 threshold를 유지합니다.

#### 2.6 async LLM API 호출 구조

이전에는 `async def` 엔드포인트 안에서 **동기** `httpx.post()` 를 호출해 이벤트 루프를 막았습니다. 지금은:

- `generate_answer()` 가 `async` 이고 `httpx.AsyncClient` 를 사용합니다.
- FastAPI lifespan 에서 `AsyncClient` **하나를 생성해 재사용**하고 종료 시 `aclose()` 합니다.
- connect / read / write / pool 타임아웃을 각각 명시합니다 (기본 5 / 30 / 10 / 5초, 환경변수로 조절).
- 타임아웃, 네트워크 오류, 4xx/5xx, JSON 파싱 실패, 응답 스키마 불일치를 모두 `LLMError(error_type, detail)` 로 정규화합니다.
- **외부 API 오류 원문과 API key 는 사용자 응답에 나가지 않습니다.** HTTP 오류는 `detail="status=401"` 처럼 상태 코드만 기록하고, 사용자에게는 고정 문구를 반환합니다. (`tests/test_chain.py::test_upstream_error_body_is_not_leaked`)

#### 2.7 평가 데이터셋 구성

`evaluation/cases.json` — **45개 케이스**. 모든 답변 가능 케이스는 `rag-assistant/data/*.md` 의 실제 내용에 근거하며, `expected_keywords` 가 해당 문서에 실제로 존재하는지 테스트로 검증합니다 (`test_expected_keywords_appear_in_their_source_documents`).

| 카테고리 | 개수 | 설명 |
| --- | --- | --- |
| `answerable` | 14 | 문서에 답이 명확히 있는 질문 |
| `unanswerable` | 8 | 문서에 전혀 없는 정보 |
| `korean_paraphrase` | 7 | 조사·표현이 달라진 한국어 질문 |
| `english` | 5 | 영어 질문 (답변 가능 4 + 불가능 1) |
| `false_premise` | 4 | 잘못된 전제를 포함한 질문 |
| `cross_project_confusion` | 4 | 서로 다른 프로젝트를 섞은 질문 |
| `partial_evidence` | 3 | 주제는 있으나 물어본 수치가 없는 질문 |

각 케이스에는 `retrieval_expectation` 이 있습니다.

- `evidence` — 검색이 `expected_sources` 중 하나를 반환해야 함
- `empty` — 검색이 빈 결과를 반환해야 함
- `unconstrained` — **검색 단계에서 판정하지 않음**

`cross_project_confusion` 4건이 `unconstrained` 입니다. "QA Minjoo Helper에서 Kafka를 어떻게 활용했나요?" 같은 질문은 어휘 검색이 두 프로젝트의 근거를 각각 정당하게 찾아오므로, **검색 단계에서 막을 수 없습니다.** 이 방어는 프롬프트 규칙(서로 다른 프로젝트의 사실을 섞지 말 것)이 담당하고 LLM 평가기가 확인합니다. 검색 지표를 좋아 보이게 하려고 뺀 것이 아니라 무엇이 무엇을 막는지 구분한 것이며, 이 4건이 검색에서 근거를 반환했다는 사실도 리포트에 그대로 기록됩니다.

#### 2.8 측정 지표

`evaluation/run_retrieval_eval.py` (**Groq API key 불필요**)

- answerable source hit rate — 검색 결과가 기대 문서를 포함한 비율
- no-evidence routing accuracy — 근거 없는 질문에서 빈 결과를 반환한 비율
- false-premise routing accuracy
- 카테고리별 성공률, 전체/판정 대상 케이스 수, 실패 케이스 목록
- 검색 지연시간 p50 / p95

`evaluation/run_llm_eval.py` (`GROQ_API_KEY` 있을 때만, 없으면 **skip + 종료 코드 0**)

- expected keyword 포함 여부, expected source 반환 여부, refusal accuracy
- unsupported claim **후보** 표시, 응답 지연시간, 모델명, prompt version

> LLM 평가기의 모든 지표는 **문자열 휴리스틱**입니다. LLM-as-a-judge 를 쓰지 않으며, `unsupported_claim_candidates` 는 환각 판정이 아니라 사람이 검토할 후보를 좁혀 주는 신호입니다. 회귀 감지용 지표로만 사용하세요.

#### 2.9 실제 실행 결과

아래는 `python -m evaluation.run_retrieval_eval` 을 실제로 실행한 결과입니다 (`prompt_version=grounded-v1`, `score_threshold=0.40`, 문서 9개 → 청크 92개). 전체 리포트는 [`evaluation/results/latest.md`](rag-assistant/evaluation/results/latest.md) 에 커밋되어 있습니다.

| 지표 | 값 | 기준 |
| --- | --- | --- |
| answerable source hit rate | **89.3%** (25/28) | ≥ 80% ✅ |
| no-evidence routing accuracy | **100.0%** (13/13) | ≥ 80% ✅ |
| false-premise routing accuracy | 100.0% (4/4) | — |
| 전체 통과 | 38 / 41 (검색 판정 대상) | — |

카테고리별: `answerable` 14/14, `english` 5/5, `unanswerable` 8/8, `false_premise` 4/4, `korean_paraphrase` 7/7, `partial_evidence` 0/3.

테스트: Python **185개**, 웹·DB **24개** 통과. 외부 LLM API 호출 없이 검사합니다. 웹 테스트는 격리된 PostgreSQL(PGlite)로 요청 제한의 동시성·만료를 확인합니다.

#### 2.10 테스트 및 평가 실행 방법

```bash
cd rag-assistant
python -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt

pytest                                    # 외부 API 호출 없음
python -m evaluation.run_retrieval_eval   # 기준 미달 시 종료 코드 1

# 선택: 실제 Groq 호출 (키 없으면 skip)
export GROQ_API_KEY=...
python -m evaluation.run_llm_eval
```

평가 결과 파일은 두 종류로 나뉩니다.

- `evaluation/results/latest.json` · `latest.md` — **커밋 대상.** 결정론적인 값(지표·실패 목록·설정·데이터셋 체크섬)만 담아, 검색 동작이 변하지 않으면 재실행해도 git diff 가 생기지 않습니다.
- `evaluation/results/last_run.json` — 실행 시각과 지연시간. `.gitignore` 대상.

#### 2.11 GitHub Actions

- [`.github/workflows/web-quality.yml`](.github/workflows/web-quality.yml) — 웹 코드 변경 시 린트·웹/DB 회귀 테스트·Next.js 빌드를 실행합니다.

- [`.github/workflows/rag-quality.yml`](.github/workflows/rag-quality.yml) — PR 과 `main` push 에서 `pytest` + 검색 평가를 실행합니다. **Groq API key 없이 동작**하며, 테스트 실패나 평가 기준 미달이면 워크플로가 실패합니다. pip 캐시를 쓰고 `rag-assistant/` 변경 시에만 돌아가며, Node 빌드는 하지 않습니다. 커밋된 평가 결과가 코드와 어긋나면 그것도 실패로 잡습니다.
- [`.github/workflows/rag-llm-eval.yml`](.github/workflows/rag-llm-eval.yml) — 실제 Groq 를 호출하는 end-to-end 평가. `workflow_dispatch` 로만 수동 실행되고, `GROQ_API_KEY` secret 이 없으면 건너뜁니다.

#### 2.12 알려진 한계와 향후 개선점

현재 실패한 사례는 `ko-partial-001/002/003` 3개입니다. 문서에 없는 처리량·응답 지연·주당 케이스 수를 묻는 질문에서 관련 근거까지 반환하지 못합니다. 주제 검색과 수치 확인을 분리하는 개선이 필요합니다.

- 영어 단어의 내부 문자열 일치를 제거해 `Rust`와 `trust` 같은 오탐을 막습니다.
- 소유자 이름의 가중치를 낮추고 미등장 내용어의 페널티를 적용해, 이름 일치가 기술·경력 근거를 대신하지 않도록 합니다.
- 일반적인 질문 표현을 불용어로 처리하고, 실제 코퍼스에 존재하는 소수의 한·영 별칭을 연결합니다. 임의의 동의어·복합 질문을 모두 해결하지는 않습니다.
- Agent는 문서 근거가 없으면 답변을 교체합니다. 근거가 있어도 다른 프로젝트의 사실을 혼합할 가능성은 남으므로 실제 모델 평가가 필요합니다.
- LLM 검증 점수는 모델의 평가이며 사실 정확도 보증이 아닙니다. `/metrics`는 프로세스 메모리 집계입니다.

### 3. AI 요청 제한
- AI 요청은 IP 기준 10회/분·100회/일이며, PostgreSQL 카운터를 여러 서버리스 인스턴스가 공유합니다.

### 4. 3D 인터랙티브 경험
- Three.js + R3F로 와이어프레임 오브젝트·파티클·마우스 인터랙션·스크롤 패럴랙스 배경 구현.
- 프로젝트마다 성격에 맞는 **6개 커스텀 3D 씬**(geometric / console / state-machine / document / flow / track)을 분리 설계.

### 5. 동적 PDF 이력서 & 논문 뷰어
- `@react-pdf/renderer`로 이력서를 **런타임에 생성·다운로드**.
- `react-pdf`로 졸업 논문(FSM vs Behavior Tree) 등 연구 PDF를 사이트 내에서 뷰잉.

### 6. 4개 언어 (영어 · 한국어 · 중국어 · 일본어)
- 기본 언어는 영어이며, React Context로 전환하고 선택한 언어는 브라우저에 저장.
- 중국어·일본어는 영어 원문을 키로 하는 사전(`src/lib/i18n/messages`)을 선택 시에만 불러오고, 번역 누락은 테스트로 검사.

---

## 🗄 데이터 모델 (Prisma · Postgres)

현재 사용하는 모델:

| 모델 | 역할 |
| --- | --- |
| `BlogPost` | 마크다운 블로그 글(태그 배열·게시 여부) |
| `SiteSetting` | 내부 요청 제한 카운터 |

> `Project`·`ContactMessage`·`AdminSession`은 관리자 페이지 제거 이후 사용하지 않지만, 기존 데이터를 보존하기 위해 스키마에 남겨 두었습니다.

> `tags`는 Postgres 배열 타입을 활용, 모든 모델은 `@@map`으로 snake_case 테이블명에 매핑.

---

## 📂 프로젝트 구조

```
src/
├── app/
│   ├── (public)/              # 공개 페이지 (포트폴리오 · 블로그 · 어시스턴트)
│   └── api/                   # API Routes (portfolio-assistant)
├── components/
│   ├── sections/              # 포트폴리오 섹션 (about · experience · projects · ai-lab · …)
│   ├── shared/                # 레이아웃 · 네비 · 3D 배경 · PDF 뷰어 · ID 뱃지
│   ├── three/                 # Three.js 씬 (tech-globe · project-scenes ×6)
│   └── ui/                    # shadcn/ui 기본 컴포넌트
├── hooks/                     # scroll-reveal · stagger-reveal · parallax · active-section
├── lib/                       # prisma · i18n · pdf · rate-limit
├── data/                      # 콘텐츠 데이터 (portfolio-data · about · profile)
└── generated/prisma/          # Prisma 생성 클라이언트
prisma/
├── schema.prisma              # DB 스키마 (5 모델)
└── seed.ts                    # 블로그 글 시드
rag-assistant/                 # FastAPI RAG 서버 (Python)
├── api.py                     # POST /ask · GET /health · GET /metrics
├── rag/                       # config · loader · chunker · embedder(TF-IDF)
│                              # retriever · chain(Groq) · language · observability
├── data/                      # 포트폴리오 지식 문서 (*.md)
├── evaluation/                # 평가 데이터셋(cases.json) · 평가기 · results/
└── tests/                     # pytest (chunking · retrieval · prompt · API)
docs/                          # 디자인 시스템 · 섹션 스펙 · AI 가이드 문서
```

---

## 🚀 로컬 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경변수 설정
```bash
cp .env.example .env
```
```env
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
RAG_API_URL=https://your-deployed-rag-api.com
```

### 3. DB 마이그레이션 & 시드
```bash
npm run db:push     # 스키마를 Neon Postgres에 반영
npm run db:seed     # 블로그 글 시드
```

### 4. 개발 서버 실행
```bash
npm run dev         # http://localhost:3000
```

### 5. (선택) RAG 서버 로컬 실행
```bash
cd rag-assistant
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env       # GROQ_API_KEY 입력 (답변 생성에만 필요)
uvicorn api:app --reload   # http://localhost:8000
```

검색·평가는 API key 없이도 실행됩니다.

```bash
pip install -r requirements-dev.txt
pytest
python -m evaluation.run_retrieval_eval
```

---

## ☁️ 배포

### Next.js 앱 (Vercel)
1. GitHub에 push → Vercel에서 프로젝트 import
2. 환경변수(`DATABASE_URL` · `RAG_API_URL` · `RAG_API_TOKEN`) 설정 후 배포

### RAG API (Render / Railway / Fly.io)
1. `rag-assistant/`를 별도 배포 (Dockerfile · render.yaml 포함)
2. `GROQ_API_KEY`, `GROQ_MODEL=openai/gpt-oss-20b` 설정. Claude Agent를 사용하려면 `ANTHROPIC_API_KEY` 추가. `RAG_API_TOKEN`은 Next.js와 동일한 값으로 설정
3. 배포된 주소를 Vercel의 `RAG_API_URL`에 등록

---

## 🎨 디자인 시스템

- **테마**: Clean Document — 에디토리얼·미니멀·라이트 모드 전용
- **배경**: 노트 느낌의 미세 그리드 패턴 (20px × 28px)
- **폰트**: Pretendard Variable(한국어 최적화) + Geist Mono
- **컬러**: 그레이 베이스(`#37352F` / `#F7F6F3` / `#FFFFFF`) + `#6C5CE7` 퍼플 액센트

---

## 💡 엔지니어링 의사결정 회고

이 프로젝트에서 의식적으로 내린 선택들:

1. **RAG에서 벡터 DB를 쓰지 않았다.** 작은 지식 베이스에는 TF-IDF 키워드 검색으로 충분했고, 무료 티어 운영·낮은 콜드스타트가 더 중요했다. → *문제 규모에 맞는 도구 선택.* 다만 이 선택의 대가(음차·교차 언어 매칭 실패)는 평가로 측정해 README에 기록했다.
2. **LangChain을 걷어냈다.** 추상화가 주는 편의보다 메모리·복잡도 비용이 컸다. 직접 `httpx`로 LLM을 호출해 흐름을 투명하게 만들었다. → *불필요한 의존성 제거.*
3. **LLM 서버를 Vercel에서 분리했다.** 서버리스에 안 맞는 워크로드를 상시 구동 서버로 빼서 배포·스케일을 독립시켰다. → *워크로드 특성에 따른 인프라 분리.*
4. **CMS를 직접 만들고, 걷어냈다.** DB 기반 관리자 페이지를 구현해 운영했지만, 혼자 쓰는 사이트에서는 코드로 관리하는 편이 단순하고 변경 이력도 남아 제거했다. → *운영 규모에 맞는 구조 선택.*
5. **RAG 신뢰성을 '느낌'이 아니라 숫자로 관리했다.** 근거 없는 질문에 코퍼스 앞부분을 반환하던 fallback 을 제거하고, 45개 평가 케이스로 검색 품질과 no-evidence 라우팅을 측정해 CI에서 회귀를 잡도록 했다. threshold 도 임의로 정하지 않고 스윕해서 골랐고, 통과하지 못한 7건은 원인과 함께 그대로 공개한다. → *QA 관점을 AI 서비스에 적용.*

import type { ExperienceItem } from "@/components/sections/experience";
import type { CertificationItem, EducationItem } from "@/components/sections/education";
import type { ProjectItem } from "@/components/sections/projects/types";
import { notionProjectAssets } from "../../prisma/notion-project-assets";

// 포트폴리오 본문의 단일 원천. 내용을 바꾸려면 이 파일을 수정하고 배포한다.

export const aboutContent = `불편함을 그냥 넘기지 않는 개발자입니다.

무언가가 비효율적이라고 느끼면, 그걸 **직접 구조화하고 도구로 만들어서 해결**하는 쪽을 선택합니다. 거창한 프로젝트가 아니더라도, 반복되는 작업을 줄이거나 흩어진 정보를 한 곳에 모으는 것만으로도 일하는 방식이 바뀔 수 있다고 믿습니다.

시험 준비 자료가 여기저기 흩어져 있으면 **학습 앱을 직접 만들고**, 팀에서 공유할 도구가 없으면 **웹 앱을 기획부터 배포까지 혼자 완성**합니다. 필요한 것을 기다리기보다 직접 만드는 습관이, 기획·설계·구현·배포를 아우르는 경험으로 이어졌습니다.

해커톤, 졸업논문, 창업 오디션, 개인 프로젝트까지 — 환경은 매번 달랐지만, **문제를 정의하고 결과물로 증명하는 과정**은 항상 같았습니다. 기술 자체보다 그 기술로 무엇을 해결했는지에 집중합니다.`;

export const aboutContentEn = `I'm a developer who doesn't just put up with inconvenience.

When something feels inefficient, I choose to **structure it and solve it by building a tool myself**. It doesn't have to be a grand project: I believe that simply cutting repetitive work or gathering scattered information in one place can change the way people work.

When my exam materials were scattered everywhere, I **built my own study app**. When my team had no tool for sharing, I **took a web app from planning to deployment on my own**. The habit of building what I need instead of waiting for it has given me experience across planning, design, implementation, and deployment.

Hackathons, a graduation thesis, a startup audition, personal projects — the setting was different every time, but **the process of defining a problem and proving the solution with results** was always the same. I focus less on the technology itself than on what I solved with it.`;

export const experienceData: ExperienceItem[] = [
  {
    company: "Thoth AI",
    role: "AI Data QA Analyst",
    period: "2026.10 - Present",
    status: "재직 중",
    statusEn: "Current",
    companyIconUrl: "/images/companies/thoth-ai.png",
    companyIconFallback: "T",
    summary: "16개 시장에서 진행되는 AI 프로젝트에서 한국어 영상·음성·텍스트 데이터의 라벨링 품질을 검토하고, 정확도와 처리 시간을 분석하고 있습니다.",
    summaryEn: "Reviewing Korean video, audio, and text labels for an AI project spanning 16 markets, and tracking accuracy, throughput, and handling time.",
    achievements: [
      "편집 영상의 판정이 엇갈린 사례를 모아 원본 자료와 대조하고, 판단이 달라진 이유를 정리해 해외 정책팀과 영어로 협의했습니다.",
      "합의한 기준을 국문 가이드로 작성하고, 이를 활용해 라벨러 3명과 신입 QA 담당자 1명을 교육하고 있습니다.",
    ],
    achievementsEn: [
      "Collected cases where reviewers disagreed on edited videos, checked them against the source footage, and discussed the evidence in English with international policy specialists.",
      "Turned the agreed criteria into a Korean guide, which I use to coach three data labelers and train a new QA reviewer.",
    ],
    techStack: ["AI Data QA", "Excel"],
  },
  {
    company: "CURI AI",
    role: "AI Developer & Forward Deployed Engineer (FDE)",
    period: "2026.08 - 2026.09",
    companyIconUrl: "/images/companies/curi-ai.svg",
    companyIconFallback: "C",
    summary: "고객 인터뷰와 설문에서 반복되는 문제를 분석하고, 개발팀과 구현 범위와 우선순위를 정했습니다.",
    summaryEn: "Analyzed customer interviews and surveys to identify recurring problems and worked with engineers to define scope and implementation priorities.",
    achievements: [
      "Next.js, TypeScript, Supabase로 사내 지식 관리 및 이슈 추적 도구를 개발하고, 사용자 인증과 담당자별 이슈 관리 기능을 구현했습니다.",
      "LLM 활용 방안을 조사하고 고객 요구사항을 바탕으로 개념 검증(PoC)에 참여했습니다.",
    ],
    achievementsEn: [
      "Built an internal knowledge base and issue tracker with Next.js, TypeScript, and Supabase, including user authentication and issue ownership tracking.",
      "Researched applications of large language models and contributed to proof-of-concept work based on customer requirements.",
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "LLM"],
  },
  {
    company: "Viva Republica (Toss)",
    role: "Commerce QA Assistant",
    period: "2025.11 - 2026.07",
    status: "",
    companyIconUrl: "/images/companies/toss.png",
    companyIconFallback: "T",
    summary: "Toss Core의 Commerce 팀에서 QA Assistant로 근무하며, iOS, Android, 웹의 일일 배포에 맞춰 주문·결제·쿠폰 기능의 품질 검증을 담당했습니다.",
    summaryEn: "Worked as a QA Assistant on Toss Core's Commerce team, verifying checkout, payment, and coupon features for daily releases across iOS, Android, and web.",
    achievements: [
      "주요 업무로는 Web, iOS, Android 환경에서 회귀 테스트를 설계하고 탐색 테스트를 수행했으며, 외부 QA 협력사와 테스트 범위를 조율했습니다. Toss 내부 Figma 기반 디자인 시스템인 Deus와 Notion에 정리된 기획서 및 디자인 사양을 확인하며, 신규 기능과 UI/UX 변경 사항이 제품 요구사항, 정책 및 컴플라이언스 기준, 기능 품질 기준에 맞게 동작하는지 검증했습니다.",
      "또한 웹에서 등록되거나 변경된 상품 정보가 iOS와 Android 앱에서 정상적으로 노출되고 동작하는지 확인하는 등 커머스 서비스의 end-to-end 흐름을 검증했습니다. 새로운 프로젝트가 진행될 때마다 테스트 케이스를 작성하고 수정하며, 예외 케이스를 식별하고 사용자 및 품질 관점에서 의견을 제시했습니다.",
      "이슈 발생 시 재현 절차, 기대 결과, 실제 결과, 영향 범위, 발생 조건을 명확히 정리하고, Jira, TestRail, Slack을 통해 PM, 디자이너, 엔지니어와 협업하며 이슈를 추적하고 배포 전 수정 결과를 재검증했습니다.",
      "또한 업무 과정에서 Claude와 Codex 등 AI Agent를 적극적으로 활용하여 생산성과 문제 해결 효율을 높였습니다. 반복적인 QA 업무의 수작업 부담을 줄이기 위해 간단한 자동화 스크립트나 구조화된 업무 흐름을 만들며, 테스트 효율성과 일관성, 프로세스 품질을 개선했습니다.",
    ],
    achievementsEn: [
      "I designed regression tests and performed exploratory testing across Web, iOS, and Android, and coordinated test scope with an external QA vendor. I reviewed Deus, Toss's internal Figma-based design system, along with specs and design requirements documented in Notion, verifying that new features and UI/UX changes met product requirements, policy and compliance standards, and functional quality criteria.",
      "I verified the end-to-end commerce flow, including whether product information registered or changed on the web was displayed and worked correctly in the iOS and Android apps. For each new project, I wrote and updated test cases, identified edge cases, and provided feedback from user and quality perspectives.",
      "When issues occurred, I clearly documented reproduction steps, expected results, actual results, impact scope, and occurrence conditions, then tracked issues with PMs, designers, and engineers through Jira, TestRail, and Slack and verified fixes before release.",
      "I also actively used AI Agents such as Claude and Codex to improve productivity and problem-solving efficiency. To reduce manual burden in repetitive QA work, I created simple automation scripts and structured workflows, improving test efficiency, consistency, and process quality.",
    ],
    techStack: ["Web", "iOS", "Android", "Deus", "Notion", "Jira", "TestRail", "Slack", "Claude", "Codex"],
  },
  {
    company: "Raiwon Soft",
    role: "Game QA Tester",
    period: "2025.07 - 2025.08",
    companyIconUrl: "/images/companies/raiwonsoft.png",
    companyIconFallback: "R",
    summary: "모바일 게임 출시 전 기능 안정성, 사용자 흐름, UI·서버·아이템 연동을 검증했습니다.",
    summaryEn: "Verified functional stability, user flows, and UI/server/item integration before mobile game launches.",
    achievements: [
      "사용자 행동 흐름을 기준으로 기능을 검증하고, 문제 발생 지점을 화면·데이터·서버 응답 관점으로 분류했습니다.",
      "50건 이상 이슈 리포트를 작성하며 재현 경로, 기대 결과, 실제 결과, 발생 조건을 구체화했습니다.",
      "UI·서버·아이템 지급 및 사용 흐름을 교차 검증해 실사용자 관점의 동작을 확인했습니다.",
      "수정 완료 이슈를 반복 테스트하며 재발 여부와 사이드 이펙트를 확인했습니다.",
      "테스트 과정에서 발견한 불편 사항을 바탕으로 UX와 기능 개선 방향을 제안했습니다.",
    ],
    achievementsEn: [
      "Verified features based on user behavior flows and classified problem areas from UI, data, and server response perspectives.",
      "Wrote 50+ issue reports, detailing reproduction paths, expected results, actual results, and trigger conditions.",
      "Cross-verified UI, server, and item distribution/usage flows to confirm real-user-perspective behavior.",
      "Repeatedly tested resolved issues to check for recurrence and side effects.",
      "Proposed UX and feature improvement directions based on pain points discovered during testing.",
    ],
    techStack: ["Redmine", "Notion", "Unity", "C#", "Slack", "Jira"],
  },
];

export const projectData = [
  {
    title: "포트폴리오 웹사이트",
    teamSize: "개인 / 1인 개발",
    period: "2026.05 - 진행중",
    summary: "AI Agent와 RAG 검색을 적용한 인터랙티브 포트폴리오 웹사이트입니다.",
    description: [
      "Next.js App Router와 React Server Component 기반으로 SSR과 클라이언트 인터랙션을 분리해 초기 로딩 성능과 사용자 경험을 동시에 확보",
      "Three.js + @react-three/fiber로 프로젝트별 3D 배경 씬을 구현하고 마우스 반응, 스크롤 패럴랙스 등 몰입형 인터랙션 적용",
      "초기에는 Prisma + Neon PostgreSQL 기반 관리자 CMS를 직접 구현해 운영했고, 이후 1인 운영에 맞게 콘텐츠를 타입이 있는 코드 데이터로 옮겨 변경마다 테스트와 CI를 거치도록 단순화",
      "Python 기반 RAG 파이프라인(문서 로딩 → chunking → TF-IDF 키워드 검색 → 근거가 있을 때만 Groq LLM 답변 생성)을 설계하고 FastAPI 서버로 구현",
      "Next.js 포트폴리오 상단에 AI 검색창(PortfolioAskBar)을 추가하고, Next.js API Route → Python FastAPI 프록시 구조로 RAG 시스템과 연동",
      "답변과 함께 근거가 된 문서의 출처를 표시해, 답변이 어디에서 나왔는지 확인할 수 있도록 구성",
    ],
    techStack: ["Next.js", "TypeScript", "Three.js", "React Three Fiber", "Framer Motion", "Tailwind CSS", "Prisma", "Neon", "Python", "FastAPI", "TF-IDF", "Groq API"],
    role: "프론트엔드 구현, RAG 파이프라인 설계, Python 백엔드 구현",
    githubUrl: "https://github.com/MINJOOOONG/portfolio-minjoo",
    liveUrl: "https://portfolio-minjoo.vercel.app",
    ...notionProjectAssets.portfolioWebsite,
  },
  {
    title: "개인 기술 블로그 joodev",
    teamSize: "개인",
    period: "2025.04 - 진행중",
    summary: "기술 글 작성과 관리를 직접 운영하는 CMS형 개인 블로그입니다.",
    description: [
      "Next.js App Router와 TypeScript 기반으로 SSR과 React Server Component를 적용해 페이지별 데이터 흐름을 분리하고 불필요한 클라이언트 상태를 축소",
      "Prisma와 PostgreSQL로 게시글, 태그, 이미지, 관리자 데이터를 구조화해 콘텐츠 확장과 관리가 가능한 데이터 모델 설계",
      "TipTap 에디터 기반으로 코드 블록, Mermaid, 접기 기능 등 기술 문서 작성에 최적화된 작성 환경 구현",
      "Vercel Blob을 활용해 서버리스 환경에서도 이미지 업로드, 저장, 조회 흐름이 안정적으로 동작하도록 파일 관리 구조 구현",
      "Admin 페이지에서 게시글 CRUD, 공개 여부 관리, 콘텐츠 탐색 기능을 제공해 운영 관리 비용을 줄임",
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "TipTap", "Vercel Blob"],
    achievement: "TipTap 에디터, 태그/카테고리, Admin CMS 구현",
    role: "기획, 풀스택 구현, 배포",
    githubUrl: "https://github.com/MINJOOOONG/joodev",
    liveUrl: "https://joodev-sandy.vercel.app/",
    ...notionProjectAssets.joodevBlog,
  },
  {
    title: "E-commerce Backend Engineering",
    teamSize: "부트캠프 프로젝트",
    period: "2025.01 - 2025.03",
    summary: "동시성 제어, 이벤트 기반 아키텍처, 데이터 정합성을 설계하고 구현한 이커머스 백엔드 프로젝트입니다.",
    description: [
      "Clean Architecture 기반 4-Layer 구조(Interfaces → Application → Domain → Infrastructure)로 도메인 로직과 인프라를 분리하고, 서비스 간 책임 경계를 명확히 설계",
      "Redis Lua 스크립트로 재고 확인·차감을 원자적으로 처리하여 동시 100건 요청 테스트에서 오버셀 0건 달성, Sorted Set(ZINCRBY + ZREVRANGE)으로 O(log N) 실시간 랭킹 조회 구현",
      "Kafka 기반 이벤트 아키텍처 + Transactional Outbox 패턴으로 트랜잭션과 이벤트 발행의 원자성을 보장하고, Kafka 장애 시에도 이벤트 유실 없이 재발행 가능한 구조 설계",
      "PG 결제 연동에서 응답 타임아웃·네트워크 오류 시 PENDING 상태 저장 → 스케줄러 기반 PG 재조회 → 보상 트랜잭션(재고 원복 + 주문 CANCELLED)으로 자동 복구하는 Recovery Flow 구현",
      "Idempotency Key 기반 중복 요청 차단, Redis Set(SADD)으로 쿠폰 중복 사용 원자적 방지, @Transactional 경계와 전파 속성(REQUIRES_NEW)을 분리하여 부분 롤백 제어",
      "Spring Batch(Chunk-oriented Processing)로 일간 판매 메트릭 집계 → 랭킹 API 반영 파이프라인 구현, ItemReader/Processor/Writer 단계별 장애 격리",
    ],
    techStack: ["Java", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "REST API"],
    achievement: "동시 100건 오버셀 0건, Outbox 기반 이벤트 무손실, O(log N) 실시간 랭킹",
    role: "백엔드 구조 설계 및 기능 구현",
    githubUrl: "https://github.com/MINJOOOONG",
    ...notionProjectAssets.ecommerceBackend,
  },
  {
    title: "아두이노를 이용한 사회적 제품 제작",
    category: "activity",
    teamSize: "4명",
    period: "2023.09 - 2023.12",
    summary: "Arduino와 OpenCV로 사회문제 해결 아이디어를 프로토타입으로 만든 팀 프로젝트입니다.",
    description: [
      "제품 아이디어를 문제 정의, 사용자 상황, 구현 가능성 기준으로 좁히고 센서 입력과 시각 처리 흐름을 함께 설계",
      "Arduino 기반 하드웨어 입력과 Python 로직을 연결해 실제 사용 상황에서 동작하는 프로토타입을 제작",
      "OpenCV를 활용해 카메라 입력을 처리하고, 인식 결과를 제품 동작 로직과 연결하는 흐름을 구현",
      "Flow chart로 전체 동작 과정을 정리하며 팀원 간 구현 범위와 데이터 흐름을 명확히 공유",
      "제한된 장비와 기간 안에서 완성 가능한 형태로 기능을 줄이고 검증 가능한 데모를 만드는 경험을 축적",
    ],
    techStack: ["Arduino", "Python", "OpenCV", "Hardware Prototype"],
    achievement: "Arduino·OpenCV 연동 프로토타입 구현",
    role: "하드웨어-소프트웨어 연동 개발",
    blogUrl: "https://m.blog.naver.com/minjoongthi/223239867325",
    ...notionProjectAssets.arduinoSocialProduct,
  },
  {
    title: "FSM과 BT 구조를 활용한 게임 인공지능 분석",
    teamSize: "졸업논문",
    period: "2024.03 - 2025.02",
    summary: "Unity 2021.3 기반 2D 액션 게임에서 FSM과 Behavior Tree를 동일 조건으로 구현하고, 응답 속도·오류율·전환 효율·행동 다양성 및 사용자 평가를 비교한 졸업논문입니다.",
    description: [
      "Vampire Survivors류 2D 액션 게임을 직접 제작하고, 몬스터 AI·무한 맵·웨이브 스폰·무기 전환 4개 서브시스템을 FSM과 BT 방식으로 각각 구현했습니다.",
      "동일한 게임 조건에서 60초 단위 테스트를 구조별 5회 반복하고, 50개 몬스터 엔티티 기준으로 Unity Time.time API와 커스텀 CSV 로그를 사용해 데이터를 수집했습니다.",
      "정량 결과에서 BT는 FSM 대비 응답 속도 21% 개선(140ms → 110ms), 오류율 72% 감소(7.4% → 2.1%), 전환 시간 47% 단축(85ms → 45ms)을 보였습니다.",
      "행동 다양성도 BT가 44% 높게 측정되었으며(3.2 → 4.6 actions/min), 복잡한 상황에서 더 자연스럽고 덜 반복적인 행동 패턴을 보였습니다.",
      "정성 평가는 10명 대상 5점 리커트 설문으로 진행했으며, 몰입감(4.4 vs 3.1), 자연스러움(4.5 vs 2.8), 유지보수성(4.3 vs 2.6)에서 BT가 더 높은 평가를 받았습니다.",
      "FSM은 작은 상태 집합에는 단순하고 직관적이지만, 상태 수와 전환 조건이 늘수록 state explosion, 조건 충돌, 평가 순서 의존성이 발생한다는 한계를 확인했습니다.",
      "최종적으로 단순한 애니메이션/게임 모드 전환에는 FSM, 복잡한 NPC와 시스템 AI에는 BT를 적용하는 하이브리드 선택 기준을 제안했습니다.",
    ],
    techStack: ["Unity 2021.3 LTS", "C#", "FSM", "Behavior Tree", "NodeCanvas", "Unity Time.time", "CSV Logger", "Likert Survey"],
    achievement: "BT의 성능·안정성·사용자 경험 우위를 실험 데이터로 검증",
    role: "연구 설계, Unity 구현, 논문 집필",
    media: {
      type: "pdf",
      url: "/pdf/fsm-vs-bt-thesis-english.pdf",
    },
    ...notionProjectAssets.fsmBtThesis,
  },
  {
    title: "UNIST 해상 물류 창업 오디션",
    category: "activity",
    teamSize: "팀 프로젝트",
    period: "2024.03 - 2024.12",
    summary: "해상 물류 교육 아이템을 기획하고 창업 오디션에 선발된 활동입니다.",
    description: [
      "PM으로서 문제 정의, 아이템 기획, 프로토타입 개발, 사업화 검증, 발표까지 전 과정을 주도",
      "Unity 기반 VR 시뮬레이션과 Arduino 하드웨어를 결합해 실제 조작감을 반영한 해양 사고 교육 콘텐츠 설계",
      "사용자 흐름을 고려한 UI/UX 구조와 시뮬레이션 인터페이스를 직접 구현하고 체험 과정에서 발견된 불편을 개선",
      "UNIST 창업 오디션 최종 선정 및 1,000만 원 창업 지원금을 수주하며 아이디어의 실행 가능성을 검증",
    ],
    techStack: ["Unity", "Arduino", "PM", "UI/UX", "Product Validation"],
    achievement: "최종 선정 및 1,000만 원 창업 지원금 수주",
    role: "PM (기획, 프로토타입 개발, 발표)",
    ...notionProjectAssets.unistStartupAudition,
  },
  {
    title: "2024 K-HTML 대학대항전 해커톤",
    category: "activity",
    teamSize: "팀 프로젝트",
    period: "2024.07",
    summary: "Azure OpenAI를 활용해 사회문제 해결 서비스를 만든 해커톤 프로젝트입니다.",
    description: [
      "한국외국어대학교 대표팀으로 참가해 문제 정의부터 UI 설계, 서비스 구현까지 수행",
      "사용자 행동 흐름 기반 UI 구조와 인터랙션을 설계하고 HTML, CSS, JavaScript로 구현",
      "Azure OpenAI 기반 응답 기능을 연동해 사용자 입력에 따라 동적으로 반응하는 기능을 구현",
      "AWS 배포 환경을 고려해 짧은 시간 안에 화면, 기능, 데이터 흐름을 하나의 서비스로 묶음",
      "문제 정의, UI 설계, 구현, 검증 과정을 짧은 주기로 반복하며 제한 시간 내 작동 가능한 결과물을 완성",
    ],
    techStack: ["Python", "HTML", "Azure OpenAI", "AWS", "UI Design"],
    achievement: "48시간 내 Azure OpenAI 연동 MVP 완성",
    role: "UI/UX 설계, 프론트엔드 구현",
    githubUrl: "https://github.com/MINJOOOONG/ssaknayong.git",
    ...notionProjectAssets.kHtmlHackathon,
  },
  {
    title: "미니 산학 연계 캡스톤 프로젝트",
    category: "activity",
    teamSize: "개인",
    period: "2024.06 - 2024.08",
    summary: "클라우드·생성형 AI 교육 기반으로 서비스 아이디어를 실험한 프로젝트입니다.",
    description: [
      "40시간 클라우드 및 인공지능 교육을 통해 AWS와 Microsoft 기반 생성형 AI 활용 흐름을 학습",
      "마이크로소프트와 구글 코리아 본사 탐방을 통해 실제 클라우드, AI 서비스 운영 사례를 접하고 프로젝트 방향을 구체화",
      "생성형 AI 기능을 서비스 문제 해결에 연결하기 위해 사용자 입력, 응답 생성, 결과 검증 흐름을 설계",
      "클라우드 기반 배포와 외부 AI API 연동을 고려해 기능 구조를 작은 단위로 나누어 실험",
      "AI를 단순 기능이 아니라 제품 문제 해결을 돕는 도구로 사용하는 관점을 쌓음",
    ],
    techStack: ["AWS", "Cloud", "Azure OpenAI", "Generative AI"],
    achievement: "AWS Lambda 기반 AI API 파이프라인 실험",
    role: "서비스 설계, 구현 실험",
    ...notionProjectAssets.miniCapstoneAiCloud,
  },
  {
    title: "폴가이즈 기반 레고 파티클 게임",
    category: "activity",
    teamSize: "팀 프로젝트",
    period: "2025.01 - 2025.02",
    summary: "UE5로 레고 콘셉트 멀티플레이 미니게임 UI를 구현한 팀 프로젝트입니다.",
    description: [
      "Unreal Engine 5와 C++ 기반으로 플레이어 이동, 라운드 진행, UI 표시 흐름을 구현",
      "플레이어 머리 위 화살표, 게임 시작 전 카운트다운, 옵션 UI 등 실제 플레이에 필요한 인터페이스를 설계",
      "게임 상태 변화에 맞춰 UI가 갱신되도록 위젯 구조와 이벤트 연결 방식을 정리",
      "팀 프로젝트에서 SVN과 Git을 병행하며 작업 단위를 나누고 충돌 가능성이 있는 리소스 변경을 관리",
      "폴가이즈류 게임에서 중요한 즉각적인 피드백과 화면 가독성을 중심으로 UI 디테일을 개선",
    ],
    techStack: ["Unreal Engine 5", "C++", "UI", "SVN", "Git"],
    achievement: "UE5 C++ 기반 게임 UI 시스템 구현",
    role: "UI/UX 설계, UMG 위젯 구현",
    ...notionProjectAssets.legoParticleParty,
  },
  {
    title: "AWS DeepRacer 경진 대회 1등",
    category: "activity",
    teamSize: "팀 프로젝트",
    period: "2024.08",
    summary: "AWS DeepRacer 강화학습 모델을 개선해 대회 1위를 달성한 프로젝트입니다.",
    description: [
      "AWS DeepRacer 기반 머신러닝 교육을 통해 강화학습, 보상 함수 설계, 모델 학습 구조를 학습",
      "자율주행 모델 개발을 위해 보상 함수를 직접 설계하고 하이퍼파라미터를 조정하며 성능 개선",
      "다양한 트랙 환경에서 반복 학습과 시뮬레이션을 수행해 주행 안정성과 lap time을 지속적으로 최적화",
      "학습 로그와 결과 데이터를 분석해 성능을 정량적으로 평가하고 개선 방향을 도출해 최종 1위 달성",
    ],
    techStack: ["AWS DeepRacer", "Reinforcement Learning", "Python", "AWS"],
    achievement: "강화학습 모델 튜닝으로 대회 1위",
    role: "모델 설계, 로그 분석, 파라미터 튜닝",
    ...notionProjectAssets.awsDeepRacer,
  },
  {
    title: "QA Minjoo Helper",
    teamSize: "개인",
    period: "2025.05 - 진행중",
    summary: "QA 중 TC 수정 요청을 기록하고 요약하는 AI 업무 보조 도구입니다.",
    description: [
      "QA 실무에서 테스트 중 발생하는 수정/추가/삭제 요청을 실시간으로 기록하고 관리하는 도구를 직접 설계하고 개발",
      "Supabase를 활용한 실시간 데이터 동기화로 팀원 간 수정 이력 공유 가능한 구조 구현",
      "Zustand 기반 상태 관리로 복잡한 TC 수정 이력의 필터링, 정렬, 검색 기능 구현",
      "수정 요청 사항을 카테고리별로 자동 분류하고 요약 리포트를 생성하는 기능으로 커뮤니케이션 비용 절감",
      "Vercel 배포로 팀원 누구나 접근 가능한 웹 기반 도구로 운영",
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "Zustand", "Vercel"],
    achievement: "TC 변경 이력 기록과 요약 자동화",
    role: "기획, UI 설계, 프론트엔드 구현, 데이터 구조 설계",
    ...notionProjectAssets.qaMinjooHelper,
  },
  {
    title: "ISTQB CTFL Quick Study",
    teamSize: "개인",
    period: "2026.06 - 진행중",
    summary: "ISTQB CTFL v4.0 한국어 시험 대비를 위해 문제 풀이, 모의고사, 오답 관리, 챕터별 요약을 제공하는 웹 학습 앱입니다.",
    description: [
      "ISTQB 공식 샘플 시험 A/B/C/D 세트를 기반으로 빠른 10문제, 챕터별 문제, 전체 문제, 40문제 모의고사 풀이 흐름 구현",
      "시험 모드에서 65% 합격 기준, 점수, 정답률, 틀린 문제 상세 리뷰를 제공해 실제 시험 대비 흐름 구성",
      "LocalStorage 기반 오답 노트와 챕터별 이어풀기 기능으로 학습 상태를 브라우저에 저장하고 반복 학습 가능하게 설계",
      "실라버스 PDF와 원본 샘플 시험 PDF를 앱 안에서 열람할 수 있도록 react-pdf 기반 뷰어 제공",
      "Vercel 배포와 PWA 설정으로 모바일 홈 화면에서도 학습 앱처럼 사용할 수 있는 접근성 확보",
    ],
    techStack: ["React 19", "TypeScript", "Vite", "React Router", "react-pdf", "LocalStorage", "PWA", "Vercel", "Swift", "Python"],
    achievement: "ISTQB CTFL 시험 대비 웹 앱 배포 및 오답 관리/모의고사 학습 흐름 구현",
    role: "기획, 프론트엔드 구현, 문제 데이터 구조화, PDF 뷰어 연동",
    githubUrl: "https://github.com/MINJOOOONG/istqb",
    liveUrl: "https://istqb-web.vercel.app",
    ...notionProjectAssets.istqbStudy,
  },
  {
    title: "ReviewForge",
    teamSize: "개인 / 해커톤",
    period: "2026.08",
    summary: "블로거 체험단 신청부터 리뷰 작성, 미션 준수 검증까지 자동화하는 AI 크리에이터 에이전트입니다.",
    description: [
      "캠페인 URL을 입력하면 Bright Data로 페이지를 크롤링하고 Qwen Cloud로 캠페인 요구사항을 분석해 3가지 맞춤 신청 메시지를 자동 생성",
      "방문 사진과 개인 메모를 업로드하면 Nosana GPU 추론으로 미디어를 분석하고, 캠페인 요구사항·사진·메모를 결합해 실체험 기반 리뷰 초안을 생성",
      "Daytona 샌드박스에서 사진/영상 수, 글 길이, 키워드, 해시태그, 링크, 조건부 미션을 결정론적으로 검증하는 Mission Compliance QA 구현",
      "Bright Data → Qwen Cloud(Apply), Bright Data → Nosana → Qwen Cloud → Daytona(Write Review) 순서의 스폰서 통합 파이프라인 설계",
      "API 키 없이도 전체 흐름을 체험할 수 있는 Demo Mode를 제공해 심사위원과 사용자가 바로 테스트 가능하도록 구현",
    ],
    techStack: ["Next.js", "TypeScript", "Bright Data", "Qwen Cloud", "Nosana", "Daytona", "Python", "CSS"],
    achievement: "AgentForge Seoul 해커톤 출품, 4개 스폰서 API 통합 파이프라인 구현",
    role: "기획, 풀스택 구현, 스폰서 API 통합",
    githubUrl: "https://github.com/MINJOOOONG/reviewforge-agentforge-seoul",
    liveUrl: "https://reviewforge-agentforge-seoul.vercel.app",
    ...notionProjectAssets.reviewForge,
  },
] as unknown as ProjectItem[];

export const skillsData: Record<string, string[]> = {
  Frontend: ["React", "Next.js App Router", "TypeScript", "Three.js", "Tailwind CSS"],
  "State / Styling": ["React Query", "Zustand", "Emotion", "Framer Motion"],
  Backend: ["Spring Boot", "Java", "Python", "FastAPI", "REST API", "Prisma", "PostgreSQL", "Supabase", "Redis", "Kafka"],
  "AI / Data": ["LangChain", "FAISS", "Groq API", "sentence-transformers", "RAG Pipeline"],
  "Build & CI/CD": ["Webpack", "Babel", "Vercel", "GitHub Actions", "SVN"],
  QA: ["TestRail", "Jira", "Redmine", "Regression Test", "TC 설계 및 관리", "AI Data QA"],
  Collaboration: ["Slack", "Notion", "Excel", "Git", "Agile / Scrum"],
};

/** 한국어로 적은 기술 이름의 영어 표기 */
export const skillNamesEn: Record<string, string> = {
  "TC 설계 및 관리": "Test Case Design & Management",
};

export const educationData: EducationItem[] = [
  {
    school: "한국외국어대학교",
    schoolEn: "Hankuk University of Foreign Studies",
    major: "정보통신공학과",
    majorEn: "Information and Communications Engineering",
    period: "2021.03 - 2026.02",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    name: "Google AI Professional Certificate",
    date: "2026.05.17",
  },
  {
    name: "MA TRIZ Certified Specialist Lv.1",
    date: "2024.05.23",
    certificateNo: "01/27509/A-72",
    verifyUrl: "https://matriz.org/certification/#certified-specialists",
  },
];

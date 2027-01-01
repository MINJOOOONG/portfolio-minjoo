# 프로젝트 목록

서민주가 진행한 주요 프로젝트들입니다.

## 1. 포트폴리오 웹사이트 (Portfolio Website)

- 기술: Next.js 16, React 19, TypeScript, Tailwind CSS v4, SVG, Prisma, Neon PostgreSQL, Python, FastAPI, Groq API
- 설명: AI Agent를 활용해 기획, 디자인 설계, 프론트엔드, 백엔드, RAG 기반 AI 검색 기능까지 직접 구현한 인터랙티브 포트폴리오 웹사이트
- 주요 기능: PPT 스타일 섹션 내비게이션, SVG 손그림 디자인(초기 버전은 Three.js 3D 배경), RAG AI 검색과 출처 표시
- 상세 문서: portfolio-site.md

## 2. JooDev Blog (개인 기술 블로그)

- 기술: Next.js, TypeScript, Prisma, PostgreSQL, TipTap, Vercel Blob
- 설명: TipTap 에디터 커스터마이징, Admin CMS, 서버리스 이미지 관리를 포함한 CMS형 블로그 플랫폼
- 주요 기능: SSR 기반 글 목록, 코드 블록/Mermaid 다이어그램 지원, httpOnly 쿠키 기반 인증, 카테고리/태그 시스템
- GitHub: https://github.com/MINJOOOONG/joodev
- 블로그: https://joodev-sandy.vercel.app/

## 3. E-commerce Backend Engineering

- 기술: Java 21, Spring Boot, Kafka, Redis, MySQL, Spring Batch, REST API
- 설명: 이커머스 도메인의 주문, 결제, 이벤트 흐름을 설계하며 백엔드 트랜잭션과 데이터 정합성을 학습한 프로젝트
- 주요 기능: Kafka 기반 이벤트 아키텍처, Redis 대기열, 실시간 랭킹, Outbox 패턴, Idempotency Key
- GitHub: https://github.com/MINJOOOONG/E-commerce-Backend-

## 4. 아두이노를 이용한 사회적 제품 제작

- 기술: Arduino, Python, OpenCV, Hardware Prototype
- 설명: Arduino 센서와 OpenCV를 연동해 사회 문제를 개선하는 프로토타입을 제작한 팀 프로젝트
- 주요 기능: 센서-소프트웨어 양방향 통신, OpenCV 기반 객체 인식, Flow chart 기반 설계 문서화

## 5. FSM과 BT 구조를 활용한 게임 인공지능 분석 (졸업논문)

- 기술: Unity, C#, FSM, Behavior Tree, Unity Profiler
- 설명: FSM과 Behavior Tree의 실제 성능 차이를 정량적으로 비교한 졸업논문 프로젝트
- 주요 성과: 구조별 선택 기준 도출 (상태 5개 이하 FSM, 복잡한 AI는 BT), 영문 논문 번역

## 6. UNIST 해상 물류 창업 오디션

- 기술: Unity, Arduino, PM, UI/UX, Product Validation
- 설명: VR 기반 해양 사고 예방 교육 시뮬레이션을 기획하고 프로토타입을 개발한 창업 프로젝트
- 주요 성과: UNIST 창업 오디션 최종 선정 및 1,000만 원 창업 지원금 수주

## 7. 2024 K-HTML 대학대항전 해커톤

- 기술: Python, HTML, CSS, JavaScript, Azure OpenAI, AWS
- 설명: 용인시 사회문제 개선을 주제로 48시간 내 Azure OpenAI 연동 서비스 MVP를 완성한 해커톤 프로젝트
- 주요 기능: 사용자 흐름 기반 UI 설계, Azure OpenAI 프롬프트 엔지니어링, AWS EC2 배포

## 8. 미니 산학 연계 캡스톤 프로젝트

- 기술: AWS, Cloud, Azure OpenAI, Generative AI
- 설명: 클라우드 인프라와 생성형 AI를 결합한 서비스 아이디어를 기획하고 구현 실험을 진행한 프로젝트
- 주요 활동: 마이크로소프트/구글 코리아 본사 탐방, AWS Lambda 서버리스 AI API 파이프라인 구축 실험

## 9. 폴가이즈 기반 레고 파티클 게임

- 기술: Unreal Engine 5, C++, UMG, SVN, Git
- 설명: Fall Guys 감각의 멀티플레이 미니게임을 UE5로 구현한 팀 프로젝트
- 주요 기능: C++ + UMG 위젯 기반 게임 UI 시스템, 이벤트 기반 상태 전환, SVN/Git 병행 버전 관리

## 10. AWS DeepRacer 경진 대회 1등

- 기간: 2024.08
- 기술: AWS DeepRacer, Reinforcement Learning, Python, AWS
- 설명: 강화학습 기반 자율주행 모델을 실험하고 로그 기반으로 개선해 대회 1위를 달성
- 주요 성과: 보상 함수 설계 → 하이퍼파라미터 튜닝 → 로그 분석 사이클로 최종 1위 달성

## 11. QA Minjoo Helper

- 기술: Next.js, TypeScript, Supabase, Zustand, Vercel
- 설명: QA 업무 중 TC 수정 요청 사항을 기록하고 요약하는 AI 기반 업무 보조 도구
- 주요 기능: Supabase 실시간 동기화, 카테고리 자동 분류, 요약 리포트 생성, 팀원 간 이력 공유

## 12. RAG Portfolio AI Assistant

- 기술: Python, FastAPI, httpx, Groq API, pytest
- 설명: 포트폴리오 데이터를 기반으로 질문에 답변하는 RAG AI 어시스턴트. 순수 Python TF-IDF 기반 검색과 Groq LLM을 조합해 비용 0원으로 운영
- 신뢰성 장치: 검색 점수 임계값 미만이면 LLM을 호출하지 않는 no-evidence 라우팅, 평가 데이터셋 기반 회귀 테스트, GitHub Actions 자동 실행

## 13. Claude Tool-use Agent (RAG 확장)

- 기술: Python, Claude API (anthropic SDK), FastAPI, Next.js, TypeScript
- 설명: 기존 RAG 시스템을 Claude API Tool-use Agent로 확장. Agent가 질문을 분석해 4개 도구(search_portfolio, get_project_details, compare_skills, get_contact_info) 중 적절한 도구를 선택·실행하고, 별도 Claude 호출로 Hallucination을 검증하는 구조
- 핵심 구현: Agent 루프(tool_use ↔ end_turn 반복), 멀티턴 대화(Stateless history 전달), Hallucination 검증(별도 Claude 호출), 도구 선택 정확도·응답 품질·Hallucination 비율을 측정하는 평가 시스템
- 프론트엔드: 도구 사용 내역(파란 배지), 검증 결과(초록/빨간 배지) 실시간 표시
- 설계 결정: 기존 /ask 유지 + 새 /agent/chat 추가 (레거시 호환), Agent 실패 시 /ask 자동 폴백

## 14. 쌈짓돈 (Ssamjitdon — Money Diary)

- 기간: 2026.11 - 진행중 / 개인 프로젝트
- 기술: JavaScript, IndexedDB, Supabase, Capacitor, iOS, Tesseract OCR, Claude Code
- 설명: 수입과 지출, 대출 납부를 달력에 적는 손그림 가계부입니다. 웹과 iPhone 앱으로 만들었습니다.
- 돈의 흐름을 달력 한 장으로: 날짜를 누르면 그날 쓴 돈과 들어온 돈을 바로 적고, 길게 누르면 기록을 복사. 로그인 없이 시작하고, 나중에 로그인하면 적어 둔 장부를 계정으로 옮김
- 매달 쓰는 돈 관리: 월별·연별 정리에서 분류별 지출을 그래프로 확인. 급여 계산기에 세전 월급을 넣으면 4대 보험과 소득세를 뺀 예상 실수령액을 계산. 월급날까지 남은 반복 지출과 대출을 빼고 하루에 쓸 수 있는 금액을 표시. 영수증을 찍으면 기기 안에서 글자를 읽고, 확인한 뒤 장부에 추가
- 기록을 잃지 않는 동기화: 변경 내용과 전송 대기를 IndexedDB의 같은 트랜잭션에 저장해 오프라인에서 적은 기록도 보존. 두 기기에서 같은 기록을 고치면 두 내용을 보여 주고 사용자가 고르게 함. 요청마다 고유 번호를 붙여 응답이 끊겨도 같은 기록이 두 번 저장되지 않게 처리
- 손그림 디자인: 흰 종이와 검정 펜을 기본으로 하고, 아이콘과 표정을 모두 직접 디자인한 그림으로 구성. 수입과 지출을 색이 아니라 +/− 기호와 글로 구분해 색을 구별하기 어려워도 읽을 수 있음

## 15. Mandool

- 기간: 2026.10 - 진행중 / 개인 프로젝트
- 기술: React Native, Expo, TypeScript, Supabase, Realtime, ffmpeg, Claude Code
- 설명: 둘이 만두 하나를 함께 키우는 커플 앱입니다. 5초 영상, 공유 달력, 실시간 게임을 담았습니다.
- 둘이 함께한 만큼 자라는 만두: 출석, 영상, 게임으로 점수를 모으면 만두피에서 왕만두까지 5단계로 성장. 초대 코드로 두 계정을 연결하고, 한 사람이 한 일이 상대 화면에 새로고침 없이 표시
- Doolog · Calendar: 한 시간에 한 번 5초 영상을 찍고, 하루가 끝나면 두 사람의 영상을 MP4 브이로그로 합침. 나, 연인, 우리 일정을 한 달력에 겹쳐 보고, 음력 공휴일과 대체공휴일은 자동 계산
- 게임 4종: 각자 휴대폰에서 실시간으로 두는 오목, 최고 점수로 겨루는 블록 퍼즐, 같은 문제를 푸는 스도쿠, 함께 뛰는 점프 게임
- 서버가 지키는 규칙: 오목의 차례와 승패, 상점 가격과 잔액을 서버 함수가 확인해 앱에서 값을 바꿀 수 없게 함. 둘이 동시에 물건을 사도 재화가 두 번 빠지지 않도록 커플 단위로 잠그고 계산. 행 단위 보안(RLS)으로 연결된 두 사람만 서로의 영상과 일정을 볼 수 있음

## 16. Maclog

- 기간: 2026.12 - 진행중 / 개인 프로젝트
- 기술: Swift, SwiftUI, AVFoundation, Vision, Core Image, macOS, Three.js, Claude Code
- 설명: 맥 카메라로 브이로그를 찍고 자막과 스티커까지 넣는 macOS 앱입니다. 화면은 모두 손그림입니다.
- 촬영부터 편집까지 한곳에서: 유튜브, 틱톡·쇼츠, 인스타그램 크기를 골라 찍고 .mov로 저장. 말하는 대로 한국어 자막이 적히고, 찍은 뒤에는 한 줄씩 고치거나 지움
- 얼굴을 따라가는 꾸미기: 리본, 토끼 귀, 고양이 귀가 고개를 돌리는 방향에 맞춰 입체로 회전. 모자이크와 스티커로 보이고 싶지 않은 곳을 가리고, 가린 대상을 따라가게 설정
- 보이는 그대로 저장: 카메라 화면과 저장 영상이 같은 처리 과정을 거쳐 미리보기와 결과가 항상 일치. 가상 얼굴로 기준 그림을 만들어 앱이 똑같이 그리는지 자동 테스트로 확인. 그림을 코드로 그려 JSON으로 내보내고, 크기가 바뀌어도 펜 굵기를 일정하게 유지

## 17. QA JOO

- 기간: 2026.10 - 진행중 / 개인 프로젝트
- 기술: Next.js, TypeScript, Playwright, Supabase, PostgreSQL, Anthropic SDK, GitHub Actions, Claude Code
- 설명: 테스트 케이스 작성부터 실행, 자동화, 실패 분석까지 한 흐름으로 잇는 QA 관리 도구입니다.
- 흩어진 QA 도구를 한곳에: 테스트 관리, 케이스 작성, 자동화 결과 확인이 서로 다른 도구에 나뉘는 불편을 해결. 사이트 주소나 공개 GitHub 저장소를 넣으면 화면, 입력칸, API를 읽어 케이스 초안을 작성
- 사람이 확인하는 AI 초안: AI가 만든 케이스는 승인하기 전까지 테스트 런에 넣을 수 없음. 부정, 경계값, 보안, 오류 처리 케이스를 40% 이상 포함하고 중복은 자동으로 제외
- 수동 테스트와 자동 테스트: 키보드로 통과, 실패, 차단, 건너뜀을 기록하면 다음 케이스가 자동으로 열림. Playwright로 돌린 자동 테스트의 결과와 화면 사진이 같은 테스트 런에 쌓임
- 안전하게 돌아가는 구조: Playwright를 웹 서버와 분리된 실행기에서 돌리고, 주고받는 결과는 HMAC으로 서명. 자동 테스트가 끝나도 그사이 사람이 적은 결과는 덮어쓰지 않음. AI 키가 없어도 규칙 기반 생성기로 모든 흐름을 사용할 수 있음
- GitHub: https://github.com/MINJOOOONG/qa-joo

## 18. 가나산책 (KanaWalk)

- 기간: 2026.12 / 개인 프로젝트
- 기술: JavaScript, HTML, CSS, VOICEVOX, Vercel, PWA, Claude Code
- 설명: 고양이와 함께 히라가나부터 JLPT까지 공부하는 일본어 학습 웹 앱입니다.
- 한국어를 쓰는 사람을 위한 일본어 앱: 글자, 시험, 생활 표현, 사전을 한곳에 모아 휴대폰에서 짧게 공부할 수 있게 구성. 소리를 듣고 글자를 고르거나, 글자를 보고 발음을 고르는 문제가 섞여 계속 나옴
- 문자 연습: 받아쓰기에서 직접 쓴 글자 위에 본보기를 겹쳐 보여 주고 스스로 채점. 틀린 글자는 오답노트에 모으고, 헷갈리는 행만 골라 다시 연습
- JLPT와 생활 일본어: N5부터 N1까지 단어, 한자, 문법, 독해, 청해를 시험 방식이나 연습 방식으로 풀기. 식당, 여행, 회사 등 64개 상황에서 쓰는 320개 표현을 소리와 함께 제공. 외운 단어를 1, 3, 7, 14, 30, 60일 뒤에 다시 물어보는 간격 반복
- 가볍고 빠르게: 패키지 설치 없이 정적 파일만으로 동작하고, 학습 기록은 브라우저에 저장. 단어와 문장의 음성을 미리 만들어 두어 외부 음성 서버 없이 바로 재생. 앱에서 쓰는 글자만 남긴 글꼴을 만들어 용량을 줄임
- 사이트: https://kanawalk.vercel.app

## 19. 보바중국어 (BobaChinese)

- 기간: 2026.12 / 개인 프로젝트
- 기술: JavaScript, HTML, CSS, Hanzi Writer, Vercel, PWA, Claude Code
- 설명: 문제를 풀 때마다 버블티에 펄이 쌓이는 왕초보 중국어 학습 웹 앱입니다.
- 성조부터 시작하는 중국어: 가나산책의 중국어판으로, 한국어를 쓰는 왕초보가 소리부터 익히도록 구성. 10문제를 풀면 버블티 한 잔이 완성되어 하루 목표가 눈에 보임
- 병음: 소리를 듣고 성조를 맞히고, zh/z나 an/ang처럼 헷갈리는 발음을 골라 연습. 틀린 소리는 더 자주 나오고, 병음표에서 400음절의 네 성조를 원어민 소리로 듣기
- HSK와 생활 중국어: 2026년 새 목록 기준 HSK 1~3급 978단어와 한자 653자의 획순 쓰기. 버블티 주문부터 병원까지 32개 상황의 160문장을 소리와 함께 제공
- 틀린 내용을 막는 제작 과정: 단어 목록을 텍스트로 관리하고, 읽는 법을 모르는 글자가 나오면 추측하지 않고 빌드를 멈춤. 一와 不는 실제 대화에서 바뀌는 성조로 표기하고, 빠진 소리와 획순은 검사 스크립트로 확인
- 사이트: https://bobachinese.vercel.app

## 20. Starry Settlers

- 기간: 2026.07 - 2026.08 / 개인 프로젝트
- 기술: React, TypeScript, Three.js, React Three Fiber, Zustand, Zod, Unity, C#, Meshy
- 설명: 작은 행성에 내려 텐트를 치고 낚시와 채집으로 마을을 키우는 3D 생활 게임입니다.
- 별빛 아래 첫 정착민: 행성과 정착민의 이름을 짓고 모습을 꾸민 뒤, 우주선을 타고 착륙하며 시작. 나무 흔들기, 곤충 잡기, 낚시, 채광으로 모은 것을 팔아 텐트를 집으로 바꿈
- 반복되지 않는 채집: 한 번 누르면 끝나는 대신 타이밍을 맞추는 짧은 도전으로 구성. 여러 활동을 섞으면 별빛 공명이 차고, 45초 동안 별이 쏟아지며 희귀한 발견이 나타남
- Unity와 웹, 두 가지 버전: Unity로 모바일 프로토타입을 만든 뒤, 설치 없이 플레이할 수 있게 웹 버전으로 다시 제작. 40MB 텐트 모델을 286KB로 줄이는 등 3D 파일을 웹에 맞게 최적화. 저장 데이터를 불러올 때 형식을 검사해 손상된 파일이나 이전 버전도 안전하게 복구

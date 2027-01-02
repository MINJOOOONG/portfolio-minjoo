# 운영 및 회귀 검증

## 콘텐츠 원천

소개·경력·프로젝트·스킬·학력·자격증은 `src/data/portfolio-data.ts`가 단일 원천이다. 이 파일을 수정하고 `main`에 병합하면 배포된다. 프로젝트의 영문 번역은 `src/data/project-translations.ts`, 상세 블록과 첨부는 `prisma/notion-project-assets.ts`에서 합친다. AI 어시스턴트의 답변 근거는 `rag-assistant/data/*.md`이므로 이력 변경 시 함께 수정한다.

관리자 페이지와 관리 API는 제거했다. DB는 블로그 글, 방명록 글, 요청 제한 카운터, 지금 보고 있는 사람 수에만 사용한다. 예전 설정·프로젝트·메시지·세션 테이블과 데이터는 삭제하지 않았으며, 화면에는 반영되지 않는다.

## AI 요청 경로

Next.js `/api/portfolio-assistant` → FastAPI `/agent/chat` → Claude 도구 호출 및 별도 검토. Claude 키 미설정, 오류 HTTP 응답, 이전 버전의 `agent_turns=0` 오류, 잘못된 응답 JSON, 네트워크 오류, 타임아웃은 기존 `/ask`로 전환한다. 기존 경로는 TF-IDF 검색 후 근거가 있을 때 Groq를 호출한다.

- Claude 루프는 1~6회, FastAPI 전체 실행은 40초로 제한한다.
- Next.js는 Agent 45초, 기존 RAG 30초를 허용하며 함수 실행 한도는 90초다.
- 질문 2,000자, 기록 12개, 메시지별 4,000자로 제한한다. 브라우저는 최근 기록만 전송한다.
- 실제 문서 출처가 없는 도구 결과는 검증 근거에 포함하지 않는다. 도구 호출 없이 생성한 답변도 근거 없음 안내로 교체한다.
- 검증 상태는 `verified` / `unverified` / `unavailable`이다. 근거 누락, 키 누락, 파싱 실패, 검토 API 오류는 `is_accurate: null`이며 성공 배지를 표시하지 않는다.
- Claude의 검토 점수는 모델의 평가 결과이며 사실 정확도의 보증은 아니다.

## 요청 제한과 환경변수

Next.js의 AI 요청은 IP 기준 10회/분 및 100회/일이다. 서버 메모리가 아닌 PostgreSQL 원자적 upsert로 여러 Vercel 인스턴스의 카운터를 공유한다. IP는 SHA-256으로 해시한다. 프록시 앞단은 전달 IP 헤더를 실제 접속자 IP로 덮어써야 한다.

카운터는 `SiteSetting`의 예약된 `_rate_limit:` 이름 공간을 사용한다. 활성 카운터는 IP·정책당 한 행을 사용하며, 오래된 행은 요청 중 확률적으로 정리한다. DB 장애 시 제한을 우회하지 않고 503을 반환한다. 차단 응답은 429와 `Retry-After`를 포함한다.

FastAPI에도 접속 피어당 60회/분의 제한이 있다. 이 보조 제한은 프로세스 단위이며 여러 worker에 공유되지 않는다. 공개 운영에서는 **동일한 `RAG_API_TOKEN`을 Next.js와 FastAPI 양쪽에 설정**해 외부 호출이 Next.js의 공유 제한을 거치게 한다. 토큰 설정 시 `/ask`와 `/agent/chat`은 Bearer 인증이 필요하며 `/health`는 공개 상태를 유지한다.

- Next.js: `DATABASE_URL`, `RAG_API_URL`, `RAG_API_TOKEN`, 선택적으로 `GUESTBOOK_ALERT_TOPIC`
- FastAPI: `GROQ_API_KEY`, 선택적으로 `GROQ_MODEL`, `ANTHROPIC_API_KEY`, `CLAUDE_MODEL`, `MAX_AGENT_TURNS`, `RAG_API_TOKEN`
- Claude 키가 없으면 Groq 경로를 사용한다. 토큰을 설정할 때에는 양쪽 값을 함께 맞춘다.

## 방명록

`/api/guestbook`의 GET은 지금 칠판의 최근 글 80개를 돌려주고 POST는 이름(20자), 글(120자) 또는 분필 선(점 1,500개), 붙일 자리를 받는다. 분필로 쓴 글은 그림이라 내용을 거르지 못하므로 숨기기로 대응한다. 링크와 욕설은 거절하고, 같은 IP에서는 10분에 3개, 하루에 10개까지 쓸 수 있다. 글은 글자로만 보여준다.

글은 `SiteSetting`의 예약된 `_guestbook:` 이름 공간에 저장하므로 DB 구조를 바꿀 필요가 없다. 관리자 페이지가 없으므로 숨길 글은 `/api/guestbook`에서 id를 찾아 `src/data/guestbook.ts`에 적는다.

글이 15개 이상이면 방문자가 "꽉 찼어요"를 누를 수 있다. `/api/guestbook/full`이 [ntfy](https://ntfy.sh)로 주인 휴대폰에 하루 한 번까지 알린다. 주제 이름을 아는 사람은 누구나 알림을 읽고 보낼 수 있으므로 추측하기 어려운 이름을 환경변수 `GUESTBOOK_ALERT_TOPIC`에만 두고 저장소에는 적지 않는다. 값이 없으면 버튼이 보이지 않는다. 새 칠판은 `src/data/guestbook.ts`의 `boardStartedAt`을 바꾸면 시작한다.

## 지금 보고 있는 사람

첫 화면과 포트폴리오 화면은 20초마다 `/api/viewers`에 POST를 보내고, 최근 1분 안에 소식이 온 탭 수를 받는다. 탭마다 만든 임의의 번호(탭을 닫으면 사라진다)의 해시만 `SiteSetting`의 예약된 `_viewer:` 이름 공간에 두고 1분이 지나면 지운다. 가려진 탭과 5분 동안 움직임이 없는 화면은 소식을 보내지 않아 DB를 깨우지 않는다. IP로 세지 않는 이유는 주소가 자주 바뀌는 망에서 한 사람이 여러 명으로 보이기 때문이다. 검색 로봇은 세지 않는다.

## 방문 통계

`portfolio-minjoo` 프로젝트의 Vercel Web Analytics로 나라, 들어온 링크, 기기, 페이지별 방문 수를 본다. 통계는 Vercel에 로그인한 주인만 볼 수 있다. 주소의 `#` 뒤는 기록되지 않으므로 포트폴리오 안의 섹션은 모두 `/portfolio` 하나로 나온다.

## 검증

```sh
npm ci
npm test
npm run lint
npm run build

cd rag-assistant
python -m venv .venv
. .venv/bin/activate
pip install -r requirements-dev.txt
pytest
python -m evaluation.run_retrieval_eval
```

웹 테스트는 격리된 PGlite PostgreSQL에서 요청 제한의 동시성·만료를 검사하고, 콘텐츠 데이터의 누락과 주소 중복을 확인한다. 운영 DB나 LLM에 요청을 보내지 않는다. Python 테스트도 SDK를 대체해 외부 호출 없이 실행한다. 실제 모델 평가는 별도의 명시적인 API 실행이 필요하다.

검색 평가는 기존 45개 사례와 80% 통과 기준을 유지한다. 현재 검색 판정 대상은 41개이며 38개가 통과한다. 정답 문서 검색률 89.3%, 근거 없음 판별률 100%다. 나머지 3개는 문서에 없는 처리량·시간 등의 수치를 묻는 부분 근거 질문이며, 현재는 보수적으로 빈 검색 결과를 반환한다. 이 수치는 해당 평가 세트에서의 결과이며 전체 질문 정확도를 뜻하지 않는다.

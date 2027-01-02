/** 글 하나의 한국어와 영어. 중국어와 일본어는 영어 글을 열쇠로 messages/에서 찾는다. */
interface Text {
  ko: string;
  en: string;
}

export interface FlowStep {
  label: Text;
  /** 왼쪽에서 몇 번째 칸인지 (0~3). 휴대폰에서는 위에서 몇 번째 줄 */
  step: number;
  /** 위에서 몇 번째 줄인지 (0~2). 휴대폰에서는 왼쪽에서 몇 번째 칸 */
  lane: number;
  /** 이 프로젝트에서 가장 고민한 곳. 색을 칠한다 */
  key?: boolean;
}

export interface ProjectLog {
  /** 프로젝트 데이터의 title */
  title: string;
  file: string;
  color: string;
  flow?: { steps: FlowStep[]; links: [from: number, to: number][] };
  entries: { date?: Text; title: Text; notes: Text[] }[];
}

/** 먼저 보이는 메인 프로젝트 수. 목록의 맨 앞에 둔다. 나머지는 눌러야 펼쳐진다 */
export const FEATURED_LOGS = 4;

/** 개발일지. 날짜와 내용은 각 저장소의 커밋 기록과 README에서 옮겼다. */
export const projectLogs: ProjectLog[] = [
  {
    title: "쌈짓돈",
    file: "ssamjitdon.md",
    color: "#F3B9C4",
    flow: {
      steps: [
        { label: { ko: "기록 입력", en: "New entry" }, step: 0, lane: 1 },
        { label: { ko: "기기에 저장", en: "Saved on device" }, step: 1, lane: 1, key: true },
        { label: { ko: "전송 대기", en: "Waiting to send" }, step: 2, lane: 1 },
        { label: { ko: "Supabase", en: "Supabase" }, step: 3, lane: 0 },
        { label: { ko: "겹치면 직접 선택", en: "Choose on conflict" }, step: 3, lane: 2, key: true },
      ],
      links: [[0, 1], [1, 2], [2, 3], [2, 4]],
    },
    entries: [
      {
        date: { ko: "2026.11.25", en: "2026.11.25" },
        title: { ko: "달력 한 장으로 시작", en: "Starting with one calendar" },
        notes: [
          { ko: "날짜를 누르면 그날 쓴 돈과 대출 납부가 같이 보이게 만들었다", en: "Tapping a date shows that day's spending and loan payments together" },
        ],
      },
      {
        date: { ko: "2026.11.27", en: "2026.11.27" },
        title: { ko: "영수증 읽기", en: "Reading receipts" },
        notes: [
          { ko: "품목마다 따로 잡히던 영수증을 최종 결제 금액 한 건으로 읽게 고쳤다", en: "Receipts are now read as one final payment instead of separate items" },
        ],
      },
      {
        date: { ko: "2026.11.28", en: "2026.11.28" },
        title: { ko: "기기가 바뀌어도 그대로", en: "The same records on every device" },
        notes: [
          { ko: "로그인을 붙이고 계정마다 기록을 맞췄다", en: "Added sign-in and synced records per account" },
          { ko: "닫힌 저장소 연결 때문에 기록이 안 보이던 문제는, 연결을 다시 열어 전체를 복구하게 했다", en: "A closed storage connection hid records, so the app now reopens it and restores everything" },
        ],
      },
      {
        date: { ko: "2026.12.08", en: "2026.12.08" },
        title: { ko: "전부 손그림으로 바꾸기", en: "Redrawing everything by hand" },
        notes: [
          { ko: "펜 하나로 그린 그림과 테마 네 가지로 화면을 새로 만들었다", en: "Rebuilt the screens with one-pen drawings and four themes" },
        ],
      },
      {
        date: { ko: "2026.12.12", en: "2026.12.12" },
        title: { ko: "차곡에서 쌈짓돈으로", en: "A new name: Ssamjitdon" },
        notes: [
          { ko: "이름을 바꾸면서도 예전 기록이 사라지지 않게, 저장소 이름은 그대로 뒀다", en: "Renamed the app but kept the storage names so old records stay safe" },
        ],
      },
      {
        date: { ko: "2026.12.16", en: "2026.12.16" },
        title: { ko: "로그인 없이 시작하기", en: "Starting without an account" },
        notes: [
          { ko: "App Store 심사를 준비하며 계정 없이도 쓸 수 있게 바꿨다. 나중에 로그인하면 기록을 옮겨 준다", en: "While preparing for App Store review, made the app usable without an account. Records move over on sign-in" },
        ],
      },
    ],
  },
  {
    title: "가나산책",
    file: "kanawalk.md",
    color: "#F6D98B",
    entries: [
      {
        date: { ko: "2026.12.27", en: "2026.12.27" },
        title: { ko: "누르면 바로 들리게", en: "Sound the moment you tap" },
        notes: [
          { ko: "소리가 늦게 나서 미리 만든 음성을 앱에 담고, 앞의 빈 소리를 잘랐다", en: "Audio was slow to start, so I bundled recordings and trimmed the silence at the front" },
        ],
      },
      {
        date: { ko: "2026.12.27", en: "2026.12.27" },
        title: { ko: "잊을 때쯤 다시 묻기", en: "Asking again before you forget" },
        notes: [
          { ko: "외운 단어를 1, 3, 7, 14, 30, 60일 뒤에 다시 물어보게 했다", en: "Learned words come back after 1, 3, 7, 14, 30, and 60 days" },
        ],
      },
      {
        date: { ko: "2026.12.28", en: "2026.12.28" },
        title: { ko: "귀로 다시 검사하기", en: "Checking everything by ear" },
        notes: [
          { ko: "れ, つ처럼 헷갈리는 글자는 목소리를 바꿔 구분되게 했다", en: "Changed the voice for letters that sounded alike, such as れ and つ" },
          { ko: "N5부터 N1까지 억양이 틀린 단어를 찾아 고쳤다", en: "Found and fixed words with the wrong pitch accent from N5 to N1" },
        ],
      },
    ],
  },
  {
    title: "포트폴리오 웹사이트",
    file: "portfolio.md",
    color: "#F4C29E",
    entries: [
      {
        date: { ko: "2026.08.16", en: "2026.08.16" },
        title: { ko: "근거 없는 답을 막기", en: "No answers without evidence" },
        notes: [
          { ko: "검색 AI가 찾은 문서가 있을 때만 답하게 하고, 평가 문제로 매번 확인했다", en: "The search AI answers only from documents it found, checked each time by an evaluation set" },
        ],
      },
      {
        date: { ko: "2026.12.31", en: "2026.12.31" },
        title: { ko: "관리자 페이지 지우기", en: "Removing the admin page" },
        notes: [
          { ko: "혼자 쓰는데 관리 화면까지 있을 필요가 없어서, 내용을 코드로 옮기고 자동 테스트를 붙였다", en: "One person does not need an admin page, so I moved content into code with automated tests" },
          { ko: "영어, 한국어, 중국어, 일본어 네 가지 언어로 늘렸다", en: "Expanded the site to English, Korean, Chinese, and Japanese" },
        ],
      },
      {
        date: { ko: "2027.01.01", en: "2027.01.01" },
        title: { ko: "고양이 기차가 달리기 시작", en: "The cat train departs" },
        notes: [
          { ko: "사이트 전체를 손그림으로 바꾸고, 경력을 기찻길로 만들었다", en: "Redrew the whole site by hand and turned my experience into a railway" },
          { ko: "휴대폰에서는 글이 읽기 어려워서 기찻길을 세로로 세웠다", en: "Text was hard to read on phones, so the railway runs vertically there" },
        ],
      },
    ],
  },
  {
    title: "개인 기술 블로그 joodev",
    file: "joodev.md",
    color: "#D0C1E8",
    entries: [
      {
        date: { ko: "2026.03.09", en: "2026.03.09" },
        title: { ko: "글 쓰는 도구부터", en: "The editor comes first" },
        notes: [
          { ko: "글쓰기 도구의 부품끼리 버전이 안 맞던 문제를 풀고, 그림을 끌어 옮길 수 있게 했다", en: "Resolved a version conflict in the editor and made media draggable" },
        ],
      },
      {
        date: { ko: "2026.03.28", en: "2026.03.28" },
        title: { ko: "느린 글 화면 고치기", en: "Fixing slow article pages" },
        notes: [
          { ko: "글을 미리 만들어 두고, 같은 데이터를 두 번 부르던 것을 없앴다", en: "Pre-rendered articles and removed duplicate database queries" },
        ],
      },
      {
        date: { ko: "2026.06.28", en: "2026.06.28" },
        title: { ko: "보안 점검", en: "A security pass" },
        notes: [
          { ko: "비밀번호를 그대로 비교하던 코드를 암호화된 값 비교로 바꿨다", en: "Replaced plain-text password checks with hashed ones" },
        ],
      },
      {
        date: { ko: "2026.11.24", en: "2026.11.24" },
        title: { ko: "쓰던 글 지키기", en: "Protecting unsaved writing" },
        notes: [
          { ko: "저장하지 않은 글이 사라지지 않게 하고, 임시 글이 밖에서 보이지 않게 막았다", en: "Kept unsaved edits from being lost and hid drafts from the public" },
        ],
      },
    ],
  },
  {
    title: "QA JOO",
    file: "qa-joo.md",
    color: "#A9D5C6",
    flow: {
      steps: [
        { label: { ko: "주소 / GitHub", en: "URL / GitHub" }, step: 0, lane: 1 },
        { label: { ko: "AI 케이스", en: "AI cases" }, step: 1, lane: 0 },
        { label: { ko: "자동 테스트 코드", en: "Test code" }, step: 1, lane: 2 },
        { label: { ko: "사람 승인", en: "Human approval" }, step: 2, lane: 2, key: true },
        { label: { ko: "실행 기록", en: "Run results" }, step: 3, lane: 2 },
        { label: { ko: "실패 분석", en: "Failure analysis" }, step: 3, lane: 0, key: true },
      ],
      links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    },
    entries: [
      {
        date: { ko: "2026.10.06", en: "2026.10.06" },
        title: { ko: "흩어진 QA 일을 한곳에 모으기", en: "Bringing scattered QA work together" },
        notes: [
          { ko: "프로젝트, 테스트 케이스, 테스트 런을 저장할 구조부터 잡았다", en: "Started with the data model for projects, test cases, and test runs" },
          { ko: "주소를 넣으면 AI가 화면을 읽고 케이스를 써 주게 했다", en: "Made AI read a site from its URL and write test cases" },
        ],
      },
      {
        date: { ko: "2026.10.06", en: "2026.10.06" },
        title: { ko: "자동 테스트를 안전하게 돌리기", en: "Running automated tests safely" },
        notes: [
          { ko: "AI가 쓴 코드를 바로 돌리면 위험해서, 사람이 승인한 코드만 실행되게 막았다", en: "Running AI-written code directly is risky, so only code approved by a person can run" },
          { ko: "실행은 웹 서버와 떼어 놓고, 돌아오는 결과에는 서명을 붙였다", en: "Moved execution off the web server and signed every result that comes back" },
        ],
      },
      {
        date: { ko: "2026.10.06", en: "2026.10.06" },
        title: { ko: "QA JOO를 Playwright로 테스트하기", en: "Testing QA JOO with Playwright" },
        notes: [
          { ko: "테스트끼리 같은 예시 데이터를 써서 서로 영향을 줬고, 수동 실행 테스트를 따로 떼어 해결했다", en: "Tests shared the same sample data and affected each other, so I made the manual run tests independent" },
        ],
      },
      {
        date: { ko: "2026.10.07", en: "2026.10.07" },
        title: { ko: "복잡한 화면 덜어 내기", en: "Cutting down a busy interface" },
        notes: [
          { ko: "왼쪽 메뉴를 없애고 프로젝트를 앨범처럼 보여 줬다", en: "Removed the side menu and showed projects like an album" },
          { ko: "케이스마다 승인하는 단계가 번거로워서 뺐다. 필요 없는 케이스는 지우면 된다", en: "Approving every case was tedious, so I dropped that step. Unneeded cases can simply be deleted" },
        ],
      },
      {
        date: { ko: "2026.10.07", en: "2026.10.07" },
        title: { ko: "직접 써 보며 버그 잡기", en: "Finding bugs by using it myself" },
        notes: [
          { ko: "지운 AI 케이스가 다시 제안되던 문제를 고쳤다", en: "Fixed deleted AI cases being suggested again" },
          { ko: "휴대폰에서 화면이 옆으로 밀리던 것도 바로잡았다", en: "Stopped pages from scrolling sideways on phones" },
        ],
      },
    ],
  },
  {
    title: "E-commerce Backend Engineering",
    file: "e-commerce.md",
    color: "#F6D98B",
    flow: {
      steps: [
        { label: { ko: "주문 대기열 (Redis)", en: "Order queue (Redis)" }, step: 0, lane: 0, key: true },
        { label: { ko: "주문 / 결제", en: "Order / payment" }, step: 1, lane: 0 },
        { label: { ko: "쿠폰 요청", en: "Coupon request" }, step: 0, lane: 2 },
        { label: { ko: "Outbox", en: "Outbox" }, step: 1, lane: 2, key: true },
        { label: { ko: "Kafka", en: "Kafka" }, step: 2, lane: 2 },
        { label: { ko: "쿠폰 발급", en: "Coupon issued" }, step: 3, lane: 2 },
        { label: { ko: "실시간 랭킹 (Redis)", en: "Live ranking (Redis)" }, step: 2, lane: 0, key: true },
        { label: { ko: "주간 / 월간 집계", en: "Weekly / monthly" }, step: 3, lane: 0 },
      ],
      links: [[0, 1], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7]],
    },
    entries: [
      {
        date: { ko: "1주차", en: "Week 1" },
        title: { ko: "테스트부터 쓰고 만들기", en: "Writing tests first" },
        notes: [
          { ko: "회원가입 테스트를 먼저 쓰고, 실패를 따라가며 바깥에서 안쪽으로 구현했다", en: "Wrote the sign-up test first, then followed its failures from the outside in" },
        ],
      },
      {
        date: { ko: "4주차", en: "Week 4" },
        title: { ko: "동시에 눌러도 어긋나지 않게", en: "Staying correct under simultaneous requests" },
        notes: [
          { ko: "쿠폰만 쓰이고 재고 차감은 실패할 수 있어서, 둘을 한 트랜잭션으로 묶었다", en: "A coupon could be used while the stock update failed, so I put both in one transaction" },
          { ko: "같은 사람이 좋아요를 동시에 여러 번 눌러도 하나만 저장되게 막았다", en: "Made repeated simultaneous likes from one person save only once" },
        ],
      },
      {
        date: { ko: "6주차", en: "Week 6" },
        title: { ko: "결제가 중간에 끊긴다면", en: "When a payment is cut off" },
        notes: [
          { ko: "1분 넘게 결과가 없는 결제는 스케줄러가 결제사에 다시 물어보고, 실패면 재고까지 되돌린다", en: "A scheduler asks the payment provider about payments with no result after a minute and restores stock if they failed" },
        ],
      },
      {
        date: { ko: "7주차", en: "Week 7" },
        title: { ko: "이벤트를 잃어버리지 않기", en: "Never losing an event" },
        notes: [
          { ko: "쿠폰 요청은 저장됐는데 Kafka로 보내기 전에 서버가 꺼지면 이벤트가 사라진다", en: "If the server stops after saving a coupon request but before sending it to Kafka, the event is lost" },
          { ko: "요청과 이벤트를 DB에 함께 적어 두고, 나중에 보내는 Outbox를 넣었다", en: "Added an outbox: save the request and event together in the database, then send later" },
        ],
      },
      {
        date: { ko: "8주차", en: "Week 8" },
        title: { ko: "2,000명이 한꺼번에 들어오면", en: "When 2,000 people arrive at once" },
        notes: [
          { ko: "줄에서 꺼내기와 입장권 발급 사이에 끊기면 순서를 잃어서, Lua로 한 번에 처리했다", en: "A failure between leaving the queue and getting a pass would lose the spot, so one Lua script does both" },
        ],
      },
      {
        date: { ko: "9주차", en: "Week 9" },
        title: { ko: "자정마다 비는 랭킹", en: "The ranking that emptied at midnight" },
        notes: [
          { ko: "날짜가 바뀌면 랭킹이 텅 비어서, 전날 점수의 10%를 넘겨 시작하게 했다", en: "The ranking was empty after midnight, so each day starts with 10% of yesterday's scores" },
        ],
      },
    ],
  },
  {
    title: "Mandool",
    file: "mandool.md",
    color: "#B9CDEB",
    flow: {
      steps: [
        { label: { ko: "내 휴대폰", en: "My phone" }, step: 0, lane: 0 },
        { label: { ko: "상대 휴대폰", en: "Partner's phone" }, step: 0, lane: 2 },
        { label: { ko: "서버가 확인", en: "Server check" }, step: 1, lane: 1, key: true },
        { label: { ko: "Supabase", en: "Supabase" }, step: 2, lane: 1 },
        { label: { ko: "두 화면에 반영", en: "Both screens update" }, step: 3, lane: 1, key: true },
      ],
      links: [[0, 2], [1, 2], [2, 3], [3, 4]],
    },
    entries: [
      {
        date: { ko: "2026.10.29", en: "2026.10.29" },
        title: { ko: "둘이 쓰는 앱 만들기", en: "An app for two" },
        notes: [
          { ko: "로그인, 커플 연결, 공유 달력, 짧은 영상 기록으로 첫 화면들을 만들었다", en: "Built the first screens: sign-in, pairing, a shared calendar, and short videos" },
        ],
      },
      {
        date: { ko: "2026.11.04", en: "2026.11.04" },
        title: { ko: "만두가 태어난 날", en: "The day the dumpling was born" },
        notes: [
          { ko: "둘이 함께한 만큼 자라는 만두를 홈에 넣었다", en: "Put a dumpling on the home screen that grows with what the couple does together" },
          { ko: "오목의 차례와 승패는 휴대폰이 아니라 서버가 정하게 했다", en: "Let the server, not the phones, decide turns and winners in omok" },
        ],
      },
      {
        date: { ko: "2026.11.12", en: "2026.11.12" },
        title: { ko: "느린 그림 줄이기", en: "Shrinking slow images" },
        notes: [
          { ko: "3MB였던 마을 지도를 0.65MB로 줄이고, 홈에서 미리 불러왔다", en: "Cut the village map from 3 MB to 0.65 MB and preloaded it on the home screen" },
        ],
      },
      {
        date: { ko: "2026.11.17", en: "2026.11.17" },
        title: { ko: "두 번 일어나면 안 되는 일", en: "Things that must never happen twice" },
        notes: [
          { ko: "끊긴 결제를 되살리면서 재화가 두 번 지급되지 않게 막았다", en: "Recovered interrupted payments without ever giving out coins twice" },
          { ko: "같은 날 브이로그가 중복으로 만들어지는 것도 막았다", en: "Stopped the same day's vlog from being created twice" },
        ],
      },
      {
        date: { ko: "2026.11.25", en: "2026.11.25" },
        title: { ko: "초대 코드 지키기", en: "Protecting invite codes" },
        notes: [
          { ko: "코드를 8자리로 늘리고, 여러 번 틀리면 잠시 막히게 했다", en: "Made codes eight characters long and limited wrong attempts" },
        ],
      },
      {
        date: { ko: "2026.11.28", en: "2026.11.28" },
        title: { ko: "심사 규칙에 맞추기", en: "Meeting the store rules" },
        notes: [
          { ko: "App Store 규칙을 읽고 앱 안의 결제와 개인정보 화면을 고쳤다", en: "Read the App Store rules and reworked in-app purchases and privacy screens" },
        ],
      },
    ],
  },
  {
    title: "Maclog",
    file: "maclog.md",
    color: "#D0C1E8",
    entries: [
      {
        date: { ko: "2026.12", en: "2026.12" },
        title: { ko: "맥으로 브이로그 찍기", en: "Filming vlogs on a Mac" },
        notes: [
          { ko: "보이는 화면과 저장된 영상이 달라지지 않게, 둘 다 같은 처리 과정을 거치게 했다", en: "Preview and saved video go through the same pipeline, so they always match" },
        ],
      },
      {
        date: { ko: "2026.12", en: "2026.12" },
        title: { ko: "고개를 돌려도 귀가 붙어 있게", en: "Ears that stay on when you turn" },
        notes: [
          { ko: "꾸미기 위치를 두 눈 사이 거리로 정해서, 얼굴 크기가 달라도 맞게 했다", en: "Placed effects by the distance between the eyes, so they fit any face size" },
          { ko: "가상 얼굴로 기준 그림을 만들고, 앱이 똑같이 그리는지 자동으로 비교했다", en: "Made reference images from a virtual face and compared the app's output automatically" },
        ],
      },
      {
        date: { ko: "2026.12", en: "2026.12" },
        title: { ko: "말하면 적히는 자막", en: "Captions as you speak" },
        notes: [
          { ko: "실시간 자막은 조금 늦고 고칠 수 없어서, 찍은 뒤 한 줄씩 고치는 방법도 넣었다", en: "Live captions lag a little and cannot be edited, so I added line-by-line editing after recording" },
        ],
      },
    ],
  },
  {
    title: "ReviewForge",
    file: "reviewforge.md",
    color: "#F3B9C4",
    entries: [
      {
        date: { ko: "2026.08.22", en: "2026.08.22" },
        title: { ko: "하루 만에 출품작 만들기", en: "Building a hackathon entry in a day" },
        notes: [
          { ko: "캠페인 주소를 넣으면 조건을 읽고 신청 글을 써 주는 첫 버전을 만들었다", en: "Built a first version that reads a campaign URL and writes an application" },
          { ko: "실제 모드에서 스폰서 API가 정말 연결됐는지 확인하는 과정을 넣었다", en: "Added checks that the sponsor APIs were really connected in live mode" },
        ],
      },
      {
        date: { ko: "2026.08.24", en: "2026.08.24" },
        title: { ko: "결과 화면 덜어 내기", en: "Simplifying the results" },
        notes: [
          { ko: "여러 개 보여 주던 신청 문구를 가장 좋은 하나로 줄였다", en: "Cut several application drafts down to one" },
        ],
      },
      {
        date: { ko: "2026.09.03", en: "2026.09.03" },
        title: { ko: "외부 서비스 없이도 돌아가게", en: "Working without outside services" },
        notes: [
          { ko: "API 키가 없으면 멈추던 신청과 후기 작성을 앱 안의 엔진으로 옮겼다", en: "Moved writing into a built-in engine so it works without API keys" },
        ],
      },
    ],
  },
  {
    title: "Starry Settlers",
    file: "starry-settlers.md",
    color: "#B9CDEB",
    entries: [
      {
        date: { ko: "2026.08.05", en: "2026.08.05" },
        title: { ko: "브라우저에서 걷는 행성", en: "A planet you can walk in the browser" },
        notes: [
          { ko: "움직이는 첫 버전을 만들고, 평평한 맵을 둥근 행성으로 바꿨다", en: "Built the first playable version, then turned the flat map into a round planet" },
          { ko: "땅이 둥글어지자 나무와 바위가 떠 보여서, 표면에 맞게 다시 붙였다", en: "Trees and rocks floated on the curved ground, so I re-seated them on the surface" },
        ],
      },
      {
        date: { ko: "2026.08.08", en: "2026.08.08" },
        title: { ko: "더 넓어 보이게", en: "Making it feel bigger" },
        notes: [
          { ko: "물건을 작게 하고 간격을 넓힌 뒤, 부딪히는 범위도 다시 맞췄다", en: "Shrank objects, widened the spacing, and retuned collisions to match" },
          { ko: "땅을 블록 모양으로 바꾸고 별빛 채집 놀이를 넣었다", en: "Switched the ground to blocks and added starlight gathering" },
        ],
      },
    ],
  },
  {
    title: "보바중국어",
    file: "bobachinese.md",
    color: "#F4C29E",
    entries: [
      {
        date: { ko: "2026.12.31", en: "2026.12.31" },
        title: { ko: "가나산책의 중국어 친구", en: "A Chinese sibling for KanaWalk" },
        notes: [
          { ko: "문제를 풀 때마다 버블티에 펄이 쌓이고, 10문제면 한 잔이 되게 했다", en: "Each answer drops a pearl into a bubble tea, and ten fill the cup" },
        ],
      },
      {
        date: { ko: "2026.12.31", en: "2026.12.31" },
        title: { ko: "틀린 발음을 막기", en: "Blocking wrong readings" },
        notes: [
          { ko: "읽는 법이 여럿인 한자는 추측하지 않고, 모르면 만들기를 멈추게 했다", en: "The build stops instead of guessing when a character's reading is unknown" },
          { ko: "한 글자는 합성 음성의 성조가 뭉개져서 원어민 녹음을 썼다", en: "Synthetic speech blurred tones on single syllables, so I used native recordings" },
        ],
      },
    ],
  },
  {
    title: "ISTQB CTFL Quick Study",
    file: "istqb.md",
    color: "#A9D5C6",
    entries: [
      {
        date: { ko: "2026.06.06", en: "2026.06.06" },
        title: { ko: "내 시험공부에서 시작", en: "Starting from my own exam prep" },
        notes: [
          { ko: "샘플 시험 네 세트와 교재 PDF를 앱 하나에 모았다", en: "Put four sample exams and the syllabus PDF into one app" },
        ],
      },
      {
        date: { ko: "2026.06.11", en: "2026.06.11" },
        title: { ko: "틀린 문제 다시 풀기", en: "Retrying wrong answers" },
        notes: [
          { ko: "오답 노트, 이어 풀기, 65% 합격 판정을 넣었다", en: "Added a wrong-answer notebook, resume, and a 65% pass mark" },
        ],
      },
      {
        date: { ko: "2026.08.13", en: "2026.08.13" },
        title: { ko: "깨진 지문 되살리기", en: "Restoring broken questions" },
        notes: [
          { ko: "PDF에서 뽑은 글이 붙거나 끊겨서 문장을 복원했다", en: "Text extracted from the PDF was merged or cut, so I restored the sentences" },
          { ko: "표와 그림이 있는 문제는 원본 시험지를 그대로 보여 줬다", en: "Questions with tables and diagrams show the original exam page" },
        ],
      },
    ],
  },
  {
    title: "QA Minjoo Helper",
    file: "qa-minjoo-helper.md",
    color: "#F6D98B",
    entries: [
      {
        date: { ko: "2025.05", en: "2025.05" },
        title: { ko: "흩어진 수정 요청 모으기", en: "Collecting scattered change requests" },
        notes: [
          { ko: "메모장과 Slack에 흩어진 테스트 케이스 수정 요청을 한곳에 적게 만들었다", en: "Made one place for test case change requests scattered across notes and Slack" },
        ],
      },
      {
        title: { ko: "여럿이 함께 적기", en: "Writing together" },
        notes: [
          { ko: "여러 명이 동시에 적으면 내용이 겹칠 수 있어서, 바뀐 내용을 실시간으로 맞췄다", en: "Simultaneous edits could collide, so changes sync in real time" },
          { ko: "수정, 추가, 삭제로 나눠 요약해 주는 기능을 붙였다", en: "Added summaries grouped by edits, additions, and removals" },
        ],
      },
    ],
  },
];

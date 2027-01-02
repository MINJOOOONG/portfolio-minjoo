import type { Lang } from "./languages";

const locale = {
  // ── language-toggle.tsx ──
  "language.select": { ko: "언어 선택", en: "Select language", zh: "选择语言", ja: "言語を選択" },

  // ── viewers.tsx ──
  "viewers.one": { ko: "1명이 보고 있어요", en: "1 person here", zh: "1 人在看", ja: "1人が見ています" },
  "viewers.many": { ko: "{n}명이 보고 있어요", en: "{n} people here", zh: "{n} 人在看", ja: "{n}人が見ています" },

  // ── guestbook.tsx ──
  "guestbook.title": { ko: "방명록", en: "Guestbook", zh: "留言板", ja: "ゲストブック" },
  "guestbook.intro": { ko: "한마디 남기고 가세요!", en: "Leave a note before you go!", zh: "留句话再走吧！", ja: "ひとこと残していってください！" },
  "guestbook.notes": { ko: "남긴 글", en: "Notes", zh: "留言", ja: "メッセージ" },
  "guestbook.name": { ko: "이름", en: "Name", zh: "名字", ja: "名前" },
  "guestbook.message": { ko: "칠판에 남길 말", en: "Your note", zh: "想写的话", ja: "メッセージを書く" },
  "guestbook.write": { ko: "분필 들기", en: "Pick up chalk", zh: "拿起粉笔", ja: "チョークを持つ" },
  "guestbook.draw": { ko: "분필로 쓰기", en: "Chalk", zh: "粉笔写", ja: "チョークで書く" },
  "guestbook.type": { ko: "글자로 쓰기", en: "Type", zh: "打字", ja: "文字で書く" },
  "guestbook.drawHere": { ko: "여기에 분필로 쓰거나 그려 보세요", en: "Write or draw here with chalk", zh: "用粉笔在这里写字或画画吧", ja: "ここにチョークで書いたり描いたりしてね" },
  "guestbook.chalk": { ko: "분필 색", en: "Chalk color", zh: "粉笔颜色", ja: "チョークの色" },
  "guestbook.chalkOut": { ko: "분필을 다 썼어요. 이제 붙여 주세요!", en: "Out of chalk. Time to stick it on!", zh: "粉笔用完了，贴上去吧！", ja: "チョークを使い切りました。貼ってみましょう！" },
  "guestbook.undo": { ko: "한 획 지우기", en: "Undo", zh: "擦掉一笔", ja: "一画消す" },
  "guestbook.back": { ko: "돌아가기", en: "Back", zh: "返回", ja: "戻る" },
  "guestbook.toPlace": { ko: "붙이러 가기", en: "Next: stick it", zh: "去贴上", ja: "貼りに行く" },
  "guestbook.placeHow": { ko: "원하는 자리로 끌거나 눌러서 옮기세요", en: "Drag it or tap a spot to move it", zh: "拖动或点击想贴的位置", ja: "ドラッグするか、場所をタップして動かせます" },
  "guestbook.rewrite": { ko: "다시 쓰기", en: "Rewrite", zh: "重写", ja: "書き直す" },
  "guestbook.stick": { ko: "여기에 붙이기", en: "Stick it here", zh: "贴在这里", ja: "ここに貼る" },
  "guestbook.drawn": { ko: "분필로 쓴 글", en: "A chalk note", zh: "粉笔留言", ja: "チョークのメッセージ" },
  "guestbook.full": { ko: "꽉 찼어요!", en: "It's full!", zh: "写满了！", ja: "いっぱいです！" },
  "guestbook.told": { ko: "민주에게 알렸어요. 고마워요!", en: "Minjoo has been told. Thank you!", zh: "已经告诉 Minjoo 了，谢谢！", ja: "Minjooに知らせました。ありがとう！" },
  "guestbook.alertFailed": { ko: "알리지 못했어요. 잠시 후 다시 눌러 주세요.", en: "Could not send it. Please try again soon.", zh: "没能通知，请稍后再试。", ja: "知らせられませんでした。少し後でお試しください。" },
  "guestbook.rule": { ko: "누구나 볼 수 있어요.", en: "Everyone can see this.", zh: "所有人都能看到。", ja: "誰でも見られます。" },
  "guestbook.empty": { ko: "아직 비어 있어요. 첫 글을 남겨 주세요!", en: "Nothing here yet. Be the first!", zh: "还没有留言，来写第一条吧！", ja: "まだ空っぽです。最初のひとことをどうぞ！" },
  "guestbook.loading": { ko: "칠판을 가져오는 중...", en: "Getting the board...", zh: "正在搬来黑板……", ja: "黒板を運んでいます…" },
  "guestbook.unavailable": { ko: "지금은 글을 불러올 수 없어요. 잠시 후 다시 열어 주세요.", en: "Could not load the notes. Please try again soon.", zh: "暂时无法读取留言，请稍后再试。", ja: "メッセージを読み込めません。少し後でもう一度お試しください。" },
  "guestbook.sending": { ko: "잠시만요...", en: "One moment...", zh: "请稍等……", ja: "少し待ってね…" },
  "guestbook.saved": { ko: "칠판에 붙였어요. 고마워요!", en: "It's on the board. Thank you!", zh: "已经贴到黑板上了，谢谢！", ja: "黒板に貼りました。ありがとう！" },
  "guestbook.link": { ko: "링크는 남길 수 없어요.", en: "Links are not allowed.", zh: "不能留下链接。", ja: "リンクは書けません。" },
  "guestbook.words": { ko: "고운 말로 다시 써 주세요.", en: "Please use kinder words.", zh: "请换成友善的话。", ja: "やさしい言葉で書いてください。" },
  "guestbook.limit": { ko: "너무 자주 남겼어요. 잠시 후 다시 써 주세요.", en: "Too many notes. Please wait a while.", zh: "留言太频繁了，请稍后再试。", ja: "続けて書きすぎです。少し後でお試しください。" },
  "guestbook.failed": { ko: "저장하지 못했어요. 잠시 후 다시 써 주세요.", en: "Could not save it. Please try again soon.", zh: "没能保存，请稍后再试。", ja: "保存できませんでした。少し後でお試しください。" },

  // ── hero.tsx ──
  "hero.name": { ko: "서민주", en: "Minjoo Suh", zh: "Minjoo Suh", ja: "Minjoo Suh" },
  "hero.status": { ko: "구직 중", en: "Open to Work", zh: "正在求职", ja: "求職中" },
  "hero.summary": {
    ko: "QA 실무와 백엔드 개발 경험을 바탕으로 사용자 불편을 로그, 데이터, 코드, 제품 흐름까지 함께 분석합니다.",
    en: "Combining QA expertise and backend development experience to analyze user pain points through logs, data, code, and product flows.",
    zh: "结合 QA 实务与后端开发经验，从日志、数据、代码和产品流程多方面分析用户的不便。",
    ja: "QAの実務とバックエンド開発の経験を生かし、ユーザーの不便をログ、データ、コード、製品の流れから総合的に分析します。",
  },

  // ── about.tsx ──


  // ── experience.tsx ──
  "experience.say": { ko: "인생은 여행이야!", en: "Life is a journey!", zh: "人生就是旅行！", ja: "人生は旅だよ！" },
  "experience.toot": { ko: "뿌뿌!", en: "Toot toot!", zh: "呜呜！", ja: "ポッポー！" },
  "experience.soundOn": { ko: "기차 소리 켜기", en: "Turn train sound on", zh: "打开火车声音", ja: "汽車の音をオンにする" },
  "experience.soundOff": { ko: "기차 소리 끄기", en: "Turn train sound off", zh: "关闭火车声音", ja: "汽車の音をオフにする" },

  // ── projects.tsx ──
  "projects.imageFallback": { ko: "이미지를 불러올 수 없습니다", en: "Unable to load image", zh: "无法加载图片", ja: "画像を読み込めません" },
  "projects.log": { ko: "개발일지", en: "Development log", zh: "开发日志", ja: "開発日誌" },
  "projects.logFiles": { ko: "프로젝트 파일", en: "Project files", zh: "项目文件", ja: "プロジェクトのファイル" },
  "projects.logMore": { ko: "다른 프로젝트 {n}개", en: "{n} more projects", zh: "其他 {n} 个项目", ja: "ほかのプロジェクト {n}件" },
  "projects.logLess": { ko: "접기", en: "Show less", zh: "收起", ja: "閉じる" },
  "projects.logTop": { ko: "맨 위로", en: "Back to top", zh: "回到顶部", ja: "一番上へ" },
  "projects.overview": { ko: "프로젝트 개요", en: "Project Overview", zh: "项目概述", ja: "プロジェクト概要" },
  "projects.implementation": { ko: "주요 구현", en: "Key Implementation", zh: "主要实现", ja: "主な実装" },
  "projects.technicalChallenges": { ko: "기술적 고민", en: "Technical Challenges", zh: "技术挑战", ja: "技術的な課題" },
  "projects.techStack": { ko: "기술 스택", en: "Tech Stack", zh: "技术栈", ja: "技術スタック" },
  "projects.results": { ko: "결과 및 배운 점", en: "Results & Lessons Learned", zh: "成果与收获", ja: "結果と学び" },
  "projects.defaultResult": {
    ko: "프로젝트를 통해 실무 수준의 설계와 구현 역량을 확보했습니다.",
    en: "Gained practical-level design and implementation skills through this project.",
    zh: "通过这个项目，掌握了可用于实际工作的设计与实现能力。",
    ja: "このプロジェクトを通じて、実務レベルの設計・実装力を身につけました。",
  },
  "projects.projectImage": { ko: "프로젝트 이미지", en: "Project image", zh: "项目图片", ja: "プロジェクト画像" },
  "projects.media": { ko: "프로젝트 미디어", en: "Project Media", zh: "项目媒体", ja: "プロジェクトのメディア" },
  "projects.viewNewTab": { ko: "새 창으로 보기", en: "View in new tab", zh: "在新标签页中查看", ja: "新しいタブで表示" },
  "projects.attachments": { ko: "첨부 문서", en: "Attachments", zh: "附件", ja: "添付資料" },
  "projects.open": { ko: "열기", en: "Open", zh: "打开", ja: "開く" },
  "projects.screenCapture": { ko: "화면 캡처", en: "Screenshot", zh: "截图", ja: "スクリーンショット" },
  "projects.designRule": { ko: "디자인 규칙", en: "Design Rule", zh: "设计规则", ja: "デザインルール" },
  "projects.designRuleRef": { ko: "참고 화면", en: "reference", zh: "参考画面", ja: "参考画面" },
  "projects.copied": { ko: "복사됨!", en: "Copied!", zh: "已复制！", ja: "コピーしました！" },
  "projects.copyLink": { ko: "링크 복사", en: "Copy Link", zh: "复制链接", ja: "リンクをコピー" },
  "projects.prev": { ko: "이전", en: "Previous", zh: "上一个", ja: "前へ" },
  "projects.next": { ko: "다음", en: "Next", zh: "下一个", ja: "次へ" },
  "projects.close": { ko: "닫기", en: "Close", zh: "关闭", ja: "閉じる" },
  "projects.schedule": { ko: "개발일정", en: "Timeline", zh: "开发周期", ja: "開発期間" },
  "projects.teamSize": { ko: "개발인원", en: "Team", zh: "团队规模", ja: "開発人数" },
  "projects.techStackLabel": { ko: "기술스택", en: "Tech Stack", zh: "技术栈", ja: "技術スタック" },
  "projects.backToList": { ko: "프로젝트 목록으로 돌아가기", en: "Back to project list", zh: "返回项目列表", ja: "プロジェクト一覧に戻る" },
  "projects.detail": { ko: "프로젝트 상세", en: "Project Detail", zh: "项目详情", ja: "プロジェクト詳細" },

  // ── articles.tsx ──
  "articles.copyPageLink": { ko: "페이지 링크 복사", en: "Copy Page Link", zh: "复制页面链接", ja: "ページのリンクをコピー" },

  // ── home-page.tsx ──
  "entry.ariaLabel": { ko: "포트폴리오로 들어가기", en: "Enter portfolio", zh: "进入作品集", ja: "ポートフォリオに入る" },

  "home.hello": { ko: "안녕하세요,\n서민주예요!", en: "Hi,\nI'm Minjoo!", zh: "你好，\n我是 Minjoo！", ja: "こんにちは、\nMinjooです！" },
  "home.role": { ko: "AI 기반 엔지니어", en: "AI driven engineer", zh: "AI 驱动型工程师", ja: "AI駆動型エンジニア" },
  "home.motto": { ko: "생산성과 효율을 추구합니다", en: "Pursues productivity and efficiency", zh: "追求生产力与效率", ja: "生産性と効率を追求します" },

  // ── scene-layout.tsx ──
  "nav.previous": { ko: "이전 화면", en: "Previous section", zh: "上一部分", ja: "前のセクション" },
  "nav.next": { ko: "다음 화면", en: "Next section", zh: "下一部分", ja: "次のセクション" },

  // ── portfolio-ask-bar.tsx ──
  "ask.openSearch": { ko: "AI 검색 열기", en: "Open AI Search", zh: "打开 AI 搜索", ja: "AI検索を開く" },
  "ask.placeholder": { ko: "포트폴리오에 대해 질문하세요…", en: "Ask about my work…", zh: "欢迎询问我的作品…", ja: "私の仕事について質問…" },
  "ask.button": { ko: "AI 질문", en: "Ask AI", zh: "询问 AI", ja: "AIに質問" },
  "ask.error": { ko: "오류가 발생했습니다.", en: "An error occurred.", zh: "发生错误。", ja: "エラーが発生しました。" },
  "ask.rateLimited": {
    ko: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.",
    en: "Too many requests. Please try again later.",
    zh: "请求过多，请稍后再试。",
    ja: "リクエストが多すぎます。しばらくしてからもう一度お試しください。",
  },
  "ask.invalid": {
    ko: "질문을 1~2,000자 이내로 입력해주세요.",
    en: "Please enter a question of 1 to 2,000 characters.",
    zh: "请输入 1 至 2,000 个字符的问题。",
    ja: "質問は1〜2,000文字で入力してください。",
  },
  "ask.connectionError": {
    ko: "AI 어시스턴트에 연결할 수 없습니다.",
    en: "Cannot connect to the AI assistant.",
    zh: "无法连接到 AI 助手。",
    ja: "AIアシスタントに接続できません。",
  },

  // ── portfolio-assistant-page.tsx ──
  "assistant.back": { ko: "포트폴리오로 돌아가기", en: "Back to portfolio", zh: "返回作品集", ja: "ポートフォリオに戻る" },
  "assistant.title": { ko: "RAG AI와 대화 중", en: "Chatting with RAG AI", zh: "正在与 RAG AI 对话", ja: "RAG AIとチャット中" },
  "assistant.connected": { ko: "RAG AI와 연결했습니다", en: "Connected to RAG AI", zh: "已连接 RAG AI", ja: "RAG AIに接続しました" },
  "assistant.greeting": {
    ko: "서민주 포트폴리오에 대해\n궁금한 내용을 물어보세요.",
    en: "Ask me anything about\nMinjoo's portfolio.",
    zh: "关于 Minjoo 的作品集，\n欢迎随时提问。",
    ja: "ポートフォリオについて\n気軽に質問してください。",
  },
  "assistant.description": {
    ko: "프로젝트, 기술 스택, 경험, AI 활용 방식에 대해 답변합니다.",
    en: "I can answer questions about projects, tech stack, experience, and AI usage.",
    zh: "可以回答有关项目、技术栈、经历和 AI 使用方式的问题。建议使用韩语或英语提问。",
    ja: "プロジェクト、技術スタック、経験、AIの活用方法についてお答えします。韓国語または英語での質問をおすすめします。",
  },
  "assistant.preparing": { ko: "답변을 준비하고 있습니다", en: "Preparing an answer", zh: "正在准备回答", ja: "回答を準備しています" },
  "assistant.privacyWarning": {
    ko: "개인정보나 민감한 정보를 입력하지 말아 주세요.",
    en: "Please do not enter personal or sensitive information.",
    zh: "请勿输入个人信息或敏感信息。",
    ja: "個人情報や機密情報は入力しないでください。",
  },
  "assistant.placeholder": { ko: "메시지를 입력해 주세요", en: "Type your message", zh: "请输入消息", ja: "メッセージを入力してください" },
  "assistant.send": { ko: "메시지 보내기", en: "Send message", zh: "发送消息", ja: "メッセージを送信" },
  "assistant.toolsUsed": { ko: "사용된 도구", en: "Tools Used", zh: "使用的工具", ja: "使用したツール" },
  "assistant.verified": { ko: "검증 완료", en: "Verified", zh: "已验证", ja: "検証済み" },
  "assistant.unverified": { ko: "검증 실패", en: "Unverified", zh: "验证未通过", ja: "検証に失敗" },
  "assistant.analyzing": { ko: "도구를 사용하여 분석 중입니다", en: "Analyzing with tools", zh: "正在使用工具分析", ja: "ツールを使って分析中" },


  "assistant.unavailable": { ko: "검증 미완료", en: "Verification unavailable", zh: "未完成验证", ja: "検証未完了" },
  "assistant.tool.search_portfolio": { ko: "포트폴리오 검색", en: "Portfolio Search", zh: "作品集搜索", ja: "ポートフォリオ検索" },
  "assistant.tool.get_project_details": { ko: "프로젝트 상세", en: "Project Details", zh: "项目详情", ja: "プロジェクト詳細" },
  "assistant.tool.compare_skills": { ko: "스킬 비교", en: "Skill Compare", zh: "技能对比", ja: "スキル比較" },
  "assistant.tool.get_contact_info": { ko: "연락처 조회", en: "Contact Info", zh: "联系方式", ja: "連絡先" },

  // ── pdf-viewer.tsx ──
  "pdf.loading": { ko: "PDF 로딩 중...", en: "Loading PDF...", zh: "正在加载 PDF...", ja: "PDFを読み込み中..." },
  "pdf.error": { ko: "PDF를 불러올 수 없습니다", en: "Unable to load PDF", zh: "无法加载 PDF", ja: "PDFを読み込めません" },
  "pdf.openDirectly": { ko: "직접 열기", en: "Open directly", zh: "直接打开", ja: "直接開く" },
  "pdf.measuring": { ko: "PDF 크기 계산 중...", en: "Preparing PDF...", zh: "正在准备 PDF...", ja: "PDFを準備中..." },
  "pdf.prevPage": { ko: "이전 페이지", en: "Previous page", zh: "上一页", ja: "前のページ" },
  "pdf.nextPage": { ko: "다음 페이지", en: "Next page", zh: "下一页", ja: "次のページ" },

  // ── portfolio-page.tsx (resume data) ──
  "resume.name": { ko: "서민주", en: "Minjoo Suh", zh: "Minjoo Suh", ja: "Minjoo Suh" },
  "resume.location": { ko: "경기도 고양시", en: "Goyang, Gyeonggi-do", zh: "韩国京畿道高阳市", ja: "韓国・京畿道高陽市" },
  "resume.summary": {
    ko: "QA 실무와 백엔드 개발 경험을 바탕으로 사용자 불편을 로그, 데이터, 코드, 제품 흐름까지 함께 분석합니다. AI를 적극적으로 활용해 반복 업무를 줄이고, 더 정확한 검증과 빠른 실행이 가능한 서비스를 만드는 데 집중합니다.",
    en: "Combining QA expertise and backend development, I analyze user issues through logs, data, code, and product flows. I actively leverage AI to reduce repetitive work and focus on building services with more accurate verification and faster execution.",
    zh: "我结合 QA 实务与后端开发经验，从日志、数据、代码和产品流程多方面分析用户的不便。我积极运用 AI 减少重复工作，专注于打造验证更准确、执行更迅速的服务。",
    ja: "QAの実務とバックエンド開発の経験を生かし、ユーザーの不便をログ、データ、コード、製品の流れから総合的に分析します。AIを積極的に活用して反復作業を減らし、より正確な検証と素早い実行ができるサービスづくりに力を入れています。",
  },
} as const satisfies Record<string, Record<Lang, string>>;

export type LocaleKey = keyof typeof locale;

export function isLocaleKey(key: string): key is LocaleKey {
  return Object.hasOwn(locale, key);
}

/** 서버 오류 문구는 한국어뿐이라 상태 코드로 현재 언어의 문구를 고른다. */
export function assistantError(status: number, lang: Lang): string {
  if (status === 429) return locale["ask.rateLimited"][lang];
  if (status === 400 || status === 413) return locale["ask.invalid"][lang];
  if (status === 503) return locale["ask.connectionError"][lang];
  return locale["ask.error"][lang];
}

export function l(key: LocaleKey, lang: Lang): string {
  return locale[key][lang];
}

export default locale;

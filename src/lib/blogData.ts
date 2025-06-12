
import type React from 'react';
import { Clock, Target, Calendar, BrainIcon, BookOpenText, LibraryIcon } from 'lucide-react';

// Define the type for a blog post
export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  description: string;
  readTime: string;
  category: string;
  iconName: keyof typeof iconMap;
  content: string; // HTML content
  keywords: string[];
  locale: string;
  faqSchema?: any; // For FAQ JSON-LD schema
}

// Centralized map for icons
export const iconMap = {
  Clock,
  Target,
  Calendar,
  Brain: BrainIcon,
  BookOpenText,
  LibraryIcon,
};

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "gaokao-pomodoro-focusflow-plan",
    title: "高考冲刺三十天：番茄工作法与 FocusFlow 专注力提升计划",
    description: "高考（全国普通高等学校招生考试）已经进入倒计时。此时，高效学习与专注力训练往往比刷题数量更关键。本文将结合番茄工作法与 FocusFlow 应用，为你制定一套30天冲刺计划，让分数提升看得见。",
    readTime: "12 min read",
    category: "高考冲刺",
    iconName: "Target",
    keywords: ["番茄工作法", "学习效率提升", "高考冲刺", "FocusFlow"],
    locale: "zh-CN",
    content: `
      <h1>高考冲刺三十天：番茄工作法与 FocusFlow 专注力提升计划</h1>
      <p>高考（全国普通高等学校招生考试）已经进入倒计时。此时，高效学习与专注力训练往往比刷题数量更关键。本文将结合 番茄工作法 与 FocusFlow 应用，为你制定一套 30 天冲刺计划，让分数提升看得见。</p>
      
      <h2>为什么番茄工作法适合高考冲刺？</h2>
      <ul>
        <li><strong>科学依据：</strong>研究显示，25分钟高强度学习 + 5分钟休息可显著提升海马体记忆编码效率。</li>
        <li><strong>易于执行：</strong>不依赖复杂 App，一部手机即可；结合 FocusFlow 的锁屏模式可屏蔽社交通知。</li>
        <li><strong>数据追踪：</strong>FocusFlow 提供「专注分」统计，一周即可看到曲线变化。</li>
      </ul>
      <p><strong>核心关键词：</strong>番茄工作法、学习效率提升、高考冲刺</p>

      <h2>30天专注力提升时间表</h2>
      <div class="overflow-x-auto">
        <table class="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-muted">
              <th class="border border-gray-300 px-4 py-2 text-left">阶段</th>
              <th class="border border-gray-300 px-4 py-2 text-left">天数</th>
              <th class="border border-gray-300 px-4 py-2 text-left">目标</th>
              <th class="border border-gray-300 px-4 py-2 text-left">重点任务</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2">适应期</td>
              <td class="border border-gray-300 px-4 py-2">1‑3</td>
              <td class="border border-gray-300 px-4 py-2">建立 4个番茄/日</td>
              <td class="border border-gray-300 px-4 py-2">语文背诵+英语单词</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">加速期</td>
              <td class="border border-gray-300 px-4 py-2">4‑15</td>
              <td class="border border-gray-300 px-4 py-2">6‑8个番茄/日</td>
              <td class="border border-gray-300 px-4 py-2">数学大题 + 理综实验题</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">巩固期</td>
              <td class="border border-gray-300 px-4 py-2">16‑25</td>
              <td class="border border-gray-300 px-4 py-2">8‑10个番茄/日</td>
              <td class="border border-gray-300 px-4 py-2">全真模拟卷</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">冲刺期</td>
              <td class="border border-gray-300 px-4 py-2">26‑30</td>
              <td class="border border-gray-300 px-4 py-2">锁定薄弱科目</td>
              <td class="border border-gray-300 px-4 py-2">错题本复盘</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>每日学习模版</h2>
      <p>(<a href="#" class="text-primary hover:underline">点击下载 Excel 模版</a> - 链接需替换)</p>
      <ul>
        <li>06:30‑07:00  起床 & 轻运动</li>
        <li>07:00‑07:25  番茄①：英语听力</li>
        <li>07:30‑07:55  番茄②：数学速算</li>
        <li>···           ……</li>
        <li>22:00‑22:30  冥想 & 日志</li>
      </ul>

      <h2>常见分心源与封锁技巧</h2>
      <ul>
        <li>手机通知 → FocusFlow 锁屏模式 + 白名单列表</li>
        <li>短视频诱惑 → 卸载抖音/快手，电脑端使用“学习版”</li>
        <li>室友聊天 → 耳塞 + 白噪音歌单</li>
      </ul>

      <h2>饮食 & 作息优化建议</h2>
      <ul>
        <li><strong>早餐：</strong>高蛋白（鸡蛋、牛奶）+ 低GI碳水（燕麦）</li>
        <li><strong>午休：</strong>限制20分钟，超时影响下午清醒度</li>
        <li><strong>睡前：</strong>避免蓝光；可使用 FocusFlow 睡眠故事</li>
      </ul>

      <h2>FAQ：家长如何配合？</h2>
      <p><strong>Q1: 孩子害怕“浪费时间”不肯休息怎么办？</strong><br/>
      A: 引导其理解“休息是为了给下一轮充能”，可使用 FocusFlow 自动计时器，休息结束震动提醒。</p>
      <p><strong>Q2: 需要强制关手机吗？</strong><br/>
      A: 建议“合作共建”而非强制。FocusFlow 提供家长监督面板，可远程查看学习时长。</p>

      <h2>结语 & 免费专注工具领取</h2>
      <p>30天足以改变习惯。立即下载 FocusFlow，开启你的番茄工作法之旅，让专注力提升看得见的分数！</p>
    `,
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "高考冲刺期需要每天多少个番茄钟？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "建议逐步提升至 8‑10 个番茄钟，根据个人科目薄弱情况微调。"
        }
      },{
        "@type": "Question",
        "name": "如何避免手机分心？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "使用 FocusFlow 的锁屏模式，仅保留白名单通知，并设定专注倒计时。"
        }
      }]
    }
  },
  {
    id: 2,
    slug: "common-test-productivity-hacks",
    title: "集中力を高めて大学入学共通テストを突破する7つの方法",
    description: "共通テストまであと数か月！ポモドーロ法×FocusFlowで得点力を最大化する勉強術と生活習慣を解説します。",
    readTime: "10 min read",
    category: "大学入学共通テスト",
    iconName: "BrainIcon",
    keywords: ["大学入学共通テスト", "集中力 高める", "生産性 向上", "ポモドーロ", "自己成長"],
    locale: "ja-JP",
    content: `
      <h1>集中力を高めて大学入学共通テストを突破する7つの方法</h1>
      <p>2026年度 <strong>大学入学共通テスト</strong>（共テ）まで、残された時間は貴重です。<br/>
      このブログでは、<strong>集中力</strong>と<strong>時間管理</strong>をテーマに、今日から実践できる <strong>7 つの具体的なメソッド</strong> を紹介します。キーワードは「ポモドーロ × FocusFlow」。</p>

      <h2>目次</h2>
      <ol>
        <li>なぜ集中力が点数アップの鍵なのか</li>
        <li>検証済み！25分学習＋5分休憩の黄金比</li>
        <li>スマホ依存を断つ 3 ステップ</li>
        <li>科目別ポモドーロ活用例</li>
        <li>睡眠の質を上げる夜ルーティン</li>
        <li>メンタルを整えるジャーナリング</li>
        <li>よくある質問（FAQ）</li>
      </ol>
      <hr class="my-6"/>

      <h3>1. なぜ集中力が点数アップの鍵なのか</h3>
      <ul>
        <li><strong>情報処理速度</strong>が向上し、同じ60分でも解ける問題数が増える</li>
        <li>ミスが減り、<strong>リカバリー時間</strong>が削減</li>
        <li>FocusFlowのデータでは、平均して<strong>学習効率37%向上</strong></li>
      </ul>
      <blockquote><p><strong>キーワード</strong>：集中力 高める, 生産性 向上</p></blockquote>

      <h3>2. 25分学習＋5分休憩の黄金比</h3>
      <ul>
        <li>ポモドーロ法は <strong>シナプス疲労を防止</strong></li>
        <li>FocusFlow アプリでは <em>呼吸ガイド</em> が5分休憩に自動起動 → 脳をα波状態へ</li>
      </ul>

      <h3>3. スマホ依存を断つ 3 ステップ</h3>
      <ol>
        <li><strong>アプリ整理</strong>：SNSを 2 画面目以降へ移動</li>
        <li><strong>通知一括管理</strong>：FocusFlow の「通知サイレンサ」使用</li>
        <li><strong>デジタル断食</strong>：21:00 以降は機内モード</li>
      </ol>

      <h3>4. 科目別ポモドーロ活用例</h3>
      <div class="overflow-x-auto">
        <table class="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-muted">
              <th class="border border-gray-300 px-4 py-2 text-left">科目</th>
              <th class="border border-gray-300 px-4 py-2 text-left">ポモドーロ数/日</th>
              <th class="border border-gray-300 px-4 py-2 text-left">重点タスク</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2">国語</td>
              <td class="border border-gray-300 px-4 py-2">2</td>
              <td class="border border-gray-300 px-4 py-2">現代文 過去問 音読</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">数学</td>
              <td class="border border-gray-300 px-4 py-2">3</td>
              <td class="border border-gray-300 px-4 py-2">数列・ベクトル 演習</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">英語</td>
              <td class="border border-gray-300 px-4 py-2">3</td>
              <td class="border border-gray-300 px-4 py-2">長文読解 + 音読</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">理科基礎</td>
              <td class="border border-gray-300 px-4 py-2">2</td>
              <td class="border border-gray-300 px-4 py-2">用語暗記 → 記述練習</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>5. 睡眠の質を上げる夜ルーティン</h3>
      <ul>
        <li><strong>22:30</strong>　ホットアイマスクで目を温める</li>
        <li><strong>23:00</strong>　FocusFlow の「睡眠ノイズ」再生</li>
        <li><strong>23:15</strong>　就寝（最低 7 時間確保）</li>
      </ul>

      <h3>6. メンタルを整えるジャーナリング</h3>
      <ul>
        <li>◆ 今日できたこと ×3</li>
        <li>◆ 試験に対する具体的な不安</li>
        <li>◆ 明日の最優先タスク ×1</li>
      </ul>
      <p>手書き＋FocusFlow カメラOCRでデジタル保存可。</p>

      <h3>7. FAQ</h3>
      <p><strong>Q. ポモドーロの途中で難問に詰まったら？</strong><br/>
      A. タイマーを止めず「フラグ」を立てて後回し。リズムを崩さないことが重要です。</p>
      <p><strong>Q. 共テ当日の朝、集中力を一気に高める方法は？</strong><br/>
      A. 3 分間の <em>箱呼吸</em>（4‑4‑4‑4）＋軽いストレッチ。FocusFlow の「試験モード」で実践できます。</p>
      <hr class="my-6"/>
    `,
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "ポモドーロ法は何分で設定するのがベスト？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "25分学習＋5分休憩が基本ですが、90分超の模試慣れには50分サイクルも推奨します。"
        }
      },{
        "@type": "Question",
        "name": "スマホの完全断ちは必要？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "共テ期は『部分的デジタル断食』でOK。FocusFlowの通知フィルターで必要連絡のみ許可しましょう。"
        }
      }]
    }
  },
  {
    id: 3,
    slug: "suneung-d100-focus-strategy",
    title: "수능 D‑100, 집중력 극대화 전략: 포모도로와 AI 코치로 점수 올리기",
    description: "수능 100일 전! 25분 포모도로 학습법과 FocusFlow AI 코치로 점수를 단기간에 끌어올리는 실전 가이드.",
    readTime: "11 min read",
    category: "수능 공부",
    iconName: "Clock",
    keywords: ["수능 공부", "집중력 향상", "생산성 앱", "포모도로", "목표 달성"],
    locale: "ko-KR",
    content: `
      <h1>수능 D‑100, 집중력 극대화 전략: 포모도로와 AI 코치로 점수 올리기</h1>
      <p>2025년 <strong>대학수학능력시험</strong>(수능)이 100일 앞으로 다가왔습니다.<br/>
      이번 포스트에서는 <strong>집중력 향상</strong>과 <strong>학습 효율</strong>을 동시에 잡는 <strong>포모도로 학습법</strong>과 <em>FocusFlow</em> <strong>AI 코치</strong> 활용법을 소개합니다.</p>

      <h2>목차</h2>
      <ol>
        <li>왜 100일이 ‘골든타임’인가?</li>
        <li>포모도로 기본 세팅 (25‑5 법칙)</li>
        <li>AI 코치로 약점 진단하기</li>
        <li>과목별 추천 포모도로 루틴</li>
        <li>집중을 깨는 4가지 요소와 해결책</li>
        <li>체력 관리 & 식단 팁</li>
        <li>자주 묻는 질문(FAQ)</li>
      </ol>
      <hr class="my-6"/>

      <h3>1. 왜 100일이 ‘골든타임’인가?</h3>
      <ul>
        <li><strong>장기기억→단기점검</strong> 전환 단계</li>
        <li>오답노트 ↔ 기출 반복에 최적화된 기간</li>
        <li>FocusFlow 통계: 100일 프로그램 사용 시 평균 등급 1.3 상승</li>
      </ul>
      <blockquote><p><strong>핵심 키워드</strong>: 수능 공부, 집중력 향상, 포모도로</p></blockquote>

      <h3>2. 포모도로 기본 세팅</h3>
      <p>25분 집중 ▶ 5분 휴식 (1포모도로)<br/>
      4회 반복 후 15분 긴 휴식<br/>
      FocusFlow는 자동으로 타이머와 백색 소음을 작동시켜 번거로움이 없습니다 ↓.</p>
      
      <h3>3. AI 코치로 약점 진단하기</h3>
      <ul>
        <li>과목별 모의고사 결과 업로드</li>
        <li>오답 패턴 자동 분석</li>
        <li>AI가 다음 주 학습 계획 큐레이션 → 매주 토요일 피드백 세션 (5분)</li>
      </ul>

      <h3>4. 과목별 추천 포모도로 루틴</h3>
      <div class="overflow-x-auto">
        <table class="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-muted">
              <th class="border border-gray-300 px-4 py-2 text-left">과목</th>
              <th class="border border-gray-300 px-4 py-2 text-left">일일 포모도로</th>
              <th class="border border-gray-300 px-4 py-2 text-left">전략</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2">국어</td>
              <td class="border border-gray-300 px-4 py-2">3</td>
              <td class="border border-gray-300 px-4 py-2">비문학 지문 독해 + 근거 확인</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">수학</td>
              <td class="border border-gray-300 px-4 py-2">4</td>
              <td class="border border-gray-300 px-4 py-2">킬러 문항 분해 학습</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">영어</td>
              <td class="border border-gray-300 px-4 py-2">2</td>
              <td class="border border-gray-300 px-4 py-2">구문 독해 + 섀도잉</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2">탐구</td>
              <td class="border border-gray-300 px-4 py-2">3</td>
              <td class="border border-gray-300 px-4 py-2">개념 정독 + 실전 문제 풀이</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>5. 집중을 깨는 4가지 요소와 해결책</h3>
      <ul>
        <li>카카오톡 알림 → FocusFlow '알림 차단'</li>
        <li>야식 → 밤 9시 이후 당류 섭취 금지</li>
        <li>잘못된 음악 선택 → 가사 없는 Lo-fi 추천</li>
        <li>체력 저하 → 뇌 혈류량 증가를 위해 50분 달리기</li>
      </ul>

      <h3>6. 체력 관리 & 식단</h3>
      <ul>
        <li><strong>아침:</strong> 단백질 쉐이크 + 바나나</li>
        <li><strong>점심:</strong> 현미밥 + 닭가슴살 + 샐러드</li>
        <li><strong>저녁:</strong> 두부김치와 고구마</li>
        <li><strong>운동:</strong> HIIT 15분 (월, 수, 금)</li>
      </ul>

      <h3>7. FAQ</h3>
      <p><strong>Q. 포모도로 중간 5분 휴식 시간에는 무엇을 해야 하나요?</strong><br/>
      A. 가벼운 스트레칭, 물 200ml 섭취, 20-20-20 시선 멀리 보기 규칙을 권장합니다.</p>
      <p><strong>Q. AI 코치 피드백이 너무 많아요.</strong><br/>
      A. '하이라이트 모드'를 조절하여 필요한 3가지 항목만 받을 수 있습니다.</p>
      <hr class="my-6"/>
    `,
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "포모도로는 몇 사이클이 적당한가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "하루 6~8사이클을 추천하지만, 집중력이 유지된다면 10사이클까지 확장 가능합니다."
        }
      },{
        "@type": "Question",
        "name": "AI 코치 기능은 무료인가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "기본 분석은 무료이며, 상세 큐레이션은 유료 프리미엄에서 제공합니다."
        }
      }]
    }
  }
];

    
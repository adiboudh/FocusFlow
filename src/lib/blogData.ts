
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
  content: string; // HTML content - will be loaded from a file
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

export const blogPosts: Omit<BlogPost, 'content'>[] = [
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
    description: "수능 100일 전! 25분 포모도로 학습법과 FocusFlow AI 코치로 점수를 단기간에 끌어올리는 실전 가이드。",
    readTime: "11 min read",
    category: "수능 공부",
    iconName: "Clock",
    keywords: ["수능 공부", "집중력 향상", "생산성 앱", "포모도로", "목표 달성"],
    locale: "ko-KR",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "포모도로는 몇 사이클이 적당한가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "하루 6~8사이클을 추천하지만, 집중력이 유지된다면 10사이클까지 확장 가능합니다。"
        }
      },{
        "@type": "Question",
        "name": "AI 코치 기능은 무료인가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "기본 분석은 무료이며, 상세 큐레이션은 유료 프리미엄에서 제공합니다。"
        }
      }]
    }
  },
  {
    id: 4,
    slug: "challenges-indian-students-jee-neet-upsc",
    title: "Navigating the Labyrinth: Challenges Faced by Indian Students in JEE, NEET, and UPSC",
    description: "An in-depth look at the unique difficulties Indian students encounter while preparing for highly competitive exams like JEE, NEET, and UPSC, and strategies to overcome them.",
    readTime: "15 min read",
    category: "Indian Competitive Exams",
    iconName: "LibraryIcon",
    keywords: ["JEE", "NEET", "UPSC", "Indian students", "competitive exams", "study challenges", "mental health", "academic pressure"],
    locale: "en-IN",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "How many hours should I study daily for JEE/NEET/UPSC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Quality of study matters more than quantity. Aim for 8-10 focused hours, incorporating breaks and revisions. Listen to your body and avoid burnout."
        }
      },{
        "@type": "Question",
        "name": "How can I manage stress during exam preparation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Incorporate short meditation, deep breathing, regular exercise, and sufficient sleep. Talk to someone you trust about your feelings. Use FocusFlow's mindful breaks."
        }
      },{
        "@type": "Question",
        "name": "Is coaching essential for these exams?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While coaching provides structure and guidance, it's not strictly essential. Many successful candidates rely on self-study and online resources. Focus on understanding concepts thoroughly."
        }
      }]
    }
  }
];


import type React from 'react';
import { Clock, Target, Calendar, BrainIcon, BookOpenText, LibraryIcon, University, Landmark, Satellite, Microscope, Bookmark, Globe2, FileText, CheckSquare, ListChecks, Briefcase, UserCheck, Route, Building, BarChart, HardHat, Package } from 'lucide-react';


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
  locale?: string;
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
  University,
  Landmark,
  Satellite,
  Microscope,
  Bookmark,
  Globe2,
  FileText,
  CheckSquare,
  ListChecks,
  Briefcase,
  UserCheck,
  Route,
  Building,
  BarChart,
  HardHat,
  Package,
};

export const blogPosts: Omit<BlogPost, 'content'>[] = [
  {
    id: 35,
    slug: "nri-oci-admissions-conversion-2025",
    title: "NRI/OCI Admissions 2025: Eligibility, Documents & Indian-to-NRI Category Conversion",
    description: "Complete 2025 guide to NRI/OCI admissions—eligibility, sponsor rules, required documents, fees, and steps to convert Indian to NRI category.",
    readTime: "15 min read",
    category: "Admissions",
    iconName: "Globe2",
    keywords: ["NRI admission 2025", "OCI admission India", "convert Indian to NRI category", "NRI sponsored category", "NRI certificate documents", "NRI quota eligibility", "OCI vs Indian admission rules", "DASA", "JoSAA NRI conversion"],
  },
  {
    id: 36,
    slug: "mop-up-admission-2025-class-12-merit",
    title: "Mop-Up Admissions 2025 (Non-CUET): Class XII Merit, Dates & Required Documents",
    description: "Late 2025 mop-up admissions using Class XII marks: who’s eligible, dates, seat matrix, tie-breakers, and required documents.",
    readTime: "12 min read",
    category: "Admissions",
    iconName: "UserCheck",
    keywords: ["mop-up admission 2025", "class 12 merit admissions 2025", "non-cuet admission 2025", "mop up round counselling", "merit list tie breaker", "spot round admission"],
  },
  {
    id: 37,
    slug: "change-academic-stream-late-guide",
    title: "Changing Academic Streams Late: Dos, Don’ts & Real Outcomes (2025 Guide)",
    description: "Switching streams late? Learn what to do, what to avoid, bridge learning gaps, and see real outcomes from students who switched successfully.",
    readTime: "13 min read",
    category: "Career Guidance",
    iconName: "Route",
    keywords: ["change stream after 12th", "switch from science to commerce", "late stream change", "bridge courses", "academic stream switch success stories", "career change for students"],
  },
  {
    id: 38,
    slug: "gap-year-to-hospitality-careers",
    title: "Gap Year to Global Hospitality Careers: Jobs, Courses & Success Path (2025)",
    description: "Turn your gap year into a hospitality career—skills, certifications, internships, top roles, and global pathways (cruise lines, UAE, Europe).",
    readTime: "12 min read",
    category: "Career Guidance",
    iconName: "Briefcase",
    keywords: ["hospitality careers 2025", "gap year jobs hospitality", "hotel management jobs without degree", "F&B internships", "cruise line careers India", "jobs in Dubai hospitality"],
  },
  {
    id: 39,
    slug: "college-reporting-travel-guide",
    title: "College Reporting Travel Guide: Tickets, Packing, Documents & Safety",
    description: "Travel smart for college reporting: when to book tickets, what to pack, documents to carry, hostel hacks, and safety tips for students and parents.",
    readTime: "10 min read",
    category: "Student Life",
    iconName: "Package",
    keywords: ["college reporting travel", "student travel checklist", "what to carry for college reporting", "hostel packing list", "student travel insurance India", "first day of college prep"],
  },
  {
    id: 40,
    slug: "iit-madras-joining-instructions-2026",
    title: "IIT Madras 2026: Seat Allotment & Joining Instructions (UG JoSAA)",
    description: "IIT Madras 2026 joining guide—JoSAA allotment, fee payment, document upload, medical & hostel forms, reporting timelines, and FAQs.",
    readTime: "13 min read",
    category: "IIT Admissions",
    iconName: "Building",
    keywords: ["IIT Madras joining instructions 2026", "IITM seat allotment 2026", "JoSAA reporting IIT Madras", "IITM document upload", "IIT hostel admission 2026", "IIT first year reporting"],
  },
  {
    id: 41,
    slug: "iiit-hyderabad-btech-admissions-guide",
    title: "IIIT Hyderabad B.Tech Admission 2025–26: UGEE, JEE, Olympiad & Reporting Guide",
    description: "IIIT Hyderabad B.Tech admissions via UGEE, JEE, Olympiad & DASA—eligibility, selection, interview, and reporting steps with documents.",
    readTime: "13 min read",
    category: "Admissions",
    iconName: "University",
    keywords: ["IIIT Hyderabad admission 2026", "IIIT H UGEE 2026", "IIIT Hyderabad JEE mode", "IIIT H Olympiad mode", "IIIT H DASA international", "reporting documents for IIIT"],
  },
  {
    id: 42,
    slug: "iit-delhi-closing-ranks-2025",
    title: "IIT Delhi Closing Ranks 2025 (Final Round): Branch-Wise Analysis",
    description: "IIT Delhi 2025 final-round closing ranks—branch-wise (Open, EWS, OBC-NCL, SC, ST, Female), trends vs 2024, and branch-switch signals.",
    readTime: "12 min read",
    category: "IIT Rankings",
    iconName: "BarChart",
    keywords: ["IIT Delhi closing rank 2025", "JoSAA IITD 2025 cutoff", "IIT Delhi branch-wise cutoff", "IITD category-wise cutoff", "last round closing ranks", "JEE Advanced rank for IIT Delhi"],
  },
  {
    id: 43,
    slug: "mat-60-day-prep-shortcuts",
    title: "Crack MAT in 60 Days: Section-wise Shortcuts, Hacks & 8-Week Plan",
    description: "Beat MAT in 60 days—8-week plan, section-wise shortcuts for Quant, DI, Verbal, Reasoning, plus mocks, accuracy hacks, and resources.",
    readTime: "14 min read",
    category: "MBA Entrance",
    iconName: "Brain",
    keywords: ["MAT 60 days preparation", "MAT shortcuts", "MAT study plan 2 months", "MAT syllabus strategy", "MAT IBT vs PBT", "MAT mock tests", "MAT exam preparation"],
  },
  {
    id: 44,
    slug: "top-google-career-certifications-2025",
    title: "Top Google Career Certificates 2025: Skills, Jobs, Salaries & Roadmaps",
    description: "Google Career Certificates in 2025—Data Analytics, UX, Project Mgmt, Cybersecurity, IT Support, BI: skills learned, jobs, time & ROI.",
    readTime: "14 min read",
    category: "Certifications",
    iconName: "HardHat",
    keywords: ["Google career certificates 2025", "best Google certificates", "Google data analytics certificate India", "Google UX design certificate jobs", "Google project management salary", "Google cybersecurity certificate India"],
  },
  {
    id: 45,
    slug: "last-minute-college-reporting-tips",
    title: "Last-Minute College Reporting Tips: Documents, Fees, Travel & Avoiding Rejection",
    description: "Reporting tomorrow? Here’s your last-minute checklist—documents, fee payment proofs, travel hacks, and common pitfalls to avoid rejection.",
    readTime: "10 min read",
    category: "Student Life",
    iconName: "CheckSquare",
    keywords: ["last minute college reporting", "admission reporting tips", "college document checklist", "on-spot fee payment", "reporting day mistakes", "college admission final day"],
  },
  {
    id: 46,
    slug: "cat-2025-6-month-plan-working-professionals",
    title: "CAT 2025 in 6 Months: Working Professionals’ Time-Smart Prep Plan",
    description: "6-month CAT plan for working pros—weekday 2-hr sprints, weekend deep work, section strategies, mock calendar, and burnout control.",
    readTime: "15 min read",
    category: "MBA Entrance",
    iconName: "Briefcase",
    keywords: ["CAT 6 months working professionals", "CAT study plan while working", "CAT 2025 strategy", "CAT mocks schedule", "VARC DILR QA plan", "CAT preparation for non-engineers"],
  },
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
    iconName: "Brain",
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
  },
  {
    id: 5,
    slug: "digitales-lernen-abitur",
    title: "Digitales Lernen für das Abitur: Fokus und Effizienz",
    description: "Erfahren Sie, wie Sie mit modernen Tools wie FocusFlow und Techniken wie Pomodoro die Herausforderungen des digitalen Lernens für das Abitur meistern und Ihre Konzentration schärfen.",
    readTime: "9 min read",
    category: "Abitur-Vorbereitung",
    iconName: "BookOpenText",
    keywords: ["Abitur", "Lernstrategien", "digitale Werkzeuge", "Produktivität", "FocusFlow", "Pomodoro"],
    locale: "de-DE",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "Wie viele Stunden pro Tag sollte ich für das Abitur digital lernen?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Qualität ist wichtiger als Quantität. Planen Sie 4-6 fokussierte Stunden pro Tag, aufgeteilt in Pomodoro-Einheiten, anstatt 8 unkonzentrierte Stunden. Nutzen Sie Pausen effektiv zur Erholung."
        }
      },{
        "@type": "Question",
        "name": "Was kann ich gegen ständige Ablenkungen am Computer tun?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nutzen Sie spezielle Fokus-Anwendungen wie FocusFlow, die den Bildschirm sperren und ablenkende Webseiten blockieren. Schalten Sie außerdem alle nicht notwendigen Benachrichtigungen auf Ihrem Computer und Smartphone aus."
        }
      }]
    }
  },
  {
    id: 6,
    slug: "sat-act-focus-strategies",
    title: "Mastering the SAT & ACT: Advanced Focus & Stamina Strategies",
    description: "A comprehensive guide to building the mental stamina and focus required for peak performance on the SAT and ACT. Learn advanced techniques for time management, concentration, and using digital tools to unlock your highest score.",
    readTime: "11 min read",
    category: "Standardized Tests",
    iconName: "Brain",
    keywords: ["SAT prep", "ACT tips", "standardized tests", "study focus", "time management", "FocusFlow", "test stamina", "cognitive endurance", "neuroscience of focus", "test preparation schedule"],
    locale: "en-US",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is 'focus stamina' and how do I build it for the SAT/ACT?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Focus stamina is the ability to maintain high concentration for extended periods, like the 3+ hours of the SAT or ACT. Build it by taking full, timed practice tests and gradually increasing your study session lengths using methods like the Pomodoro Technique with a tool like FocusFlow."
        }
      },{
        "@type": "Question",
        "name": "How can I avoid running out of time on a section?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Time management is key. During practice, strictly time every section. Develop a pacing strategy and a rule for not getting stuck on any single question for too long. Mark it and return to it if you have time at the end."
        }
      }]
    }
  },
  {
    id: 7,
    slug: "neuroscience-of-focus",
    title: "The Neuroscience of Deep Focus: How to Train Your Brain",
    description: "Unlock your brain's potential by understanding the science behind deep work. Learn how to train your prefrontal cortex, manage neurotransmitters, and build systems for peak performance.",
    readTime: "14 min read",
    category: "Productivity Science",
    iconName: "Brain",
    keywords: ["neuroscience", "deep focus", "productivity", "brain training", "cognitive performance", "prefrontal cortex"],
    locale: "en-US",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is the single most effective way to improve focus?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Consistent mindfulness meditation is widely considered one of the most effective long-term strategies. It directly trains your brain's attention networks, much like exercising a muscle."
        }
      },{
        "@type": "Question",
        "name": "How does sleep affect concentration?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sleep is critical. During sleep, your brain clears out metabolic waste and consolidates memories. A lack of quality sleep severely impairs the function of the prefrontal cortex, leading to poor focus and decision-making."
        }
      }]
    }
  },
  {
    id: 8,
    slug: "a-level-revision-plan",
    title: "A-Level Exam Domination: A 3-Month Strategic Revision Plan",
    description: "A comprehensive, phased 3-month revision strategy for A-Level students. Move from content consolidation to active mastery with this actionable guide.",
    readTime: "12 min read",
    category: "A-Levels",
    iconName: "Calendar",
    keywords: ["A-Levels", "revision plan", "study guide", "exam preparation", "time management", "UK students"],
    locale: "en-GB",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is the 'Blurting Method' for revision?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Blurting Method is an active recall technique where you study a topic for a short period, then close the book and write down ('blurt') everything you can remember. You then use a different color pen to correct and add missed information, creating a powerful, personalized study guide."
        }
      },{
        "@type": "Question",
        "name": "How many past papers should I do?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Aim for at least 10 full past papers per subject. Quality over quantity is key. It's more important to thoroughly analyze your mistakes on 10 papers than to carelessly complete 20."
        }
      }]
    }
  },
  {
    id: 9,
    slug: "advanced-time-management",
    title: "Beyond Pomodoro: Advanced Time Management Techniques",
    description: "Ready to level up your productivity? This guide explores advanced systems like Time Blocking, the Eisenhower Matrix, and Parkinson's Law to help you achieve ambitious goals.",
    readTime: "10 min read",
    category: "Productivity",
    iconName: "Clock",
    keywords: ["time management", "productivity systems", "time blocking", "eisenhower matrix", "parkinsons law", "advanced pomodoro"],
    locale: "en-US",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is Time Blocking?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Time Blocking is the practice of scheduling your entire day into specific blocks of time dedicated to particular tasks. Instead of a to-do list, your calendar becomes a concrete action plan."
        }
      },{
        "@type": "Question",
        "name": "What is the most important quadrant in the Eisenhower Matrix?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Quadrant 2 (Important but Not Urgent) is the most critical for long-term success. These are activities like planning, exercising, and skill-building that don't have immediate deadlines but provide the greatest return."
        }
      }]
    }
  },
  {
    id: 10,
    slug: "managing-cognitive-load",
    title: "Managing Cognitive Load: Learn More Without Burning Out",
    description: "Feeling overwhelmed by information? Learn about the three types of cognitive load and discover practical strategies to reduce mental strain, improve retention, and learn more effectively.",
    readTime: "11 min read",
    category: "Learning Science",
    iconName: "BookOpenText",
    keywords: ["cognitive load", "learning theory", "study smart", "burnout", "working memory", "effective learning"],
    locale: "en-US",
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is the difference between good and bad cognitive load?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "'Bad' (Extraneous) cognitive load is mental effort wasted on distractions or poor instructions. 'Good' (Germane) cognitive load is the effort used to actually process and understand new information. The goal is to minimize the bad to maximize the good."
        }
      },{
        "@type": "Question",
        "name": "How can I reduce cognitive load when studying a complex topic?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Break the topic into its smallest possible components and master each one before moving on. Also, use pre-training to learn key vocabulary beforehand. This manages the topic's inherent (Intrinsic) difficulty."
        }
      }]
    }
  },
  {
    id: 11,
    slug: "nirf-dental-college-rankings-2025",
    title: "NIRF Dental College Rankings 2025: Top 40 Best Dental Colleges in India",
    description: "Explore NIRF Dental Rankings 2025—Top 40 colleges with scores, rank changes, fees, cutoffs, and placements.",
    readTime: "18 min read",
    category: "NIRF Rankings",
    iconName: "University",
    keywords: ["nirf dental ranking 2025", "best dental colleges in india 2025", "dental college ranking NIRF", "BDS colleges ranking", "dental NIRF score", "top 40 dental colleges india"],
  },
  {
    id: 12,
    slug: "nirf-dental-2025-vs-2024-rank-changes",
    title: "NIRF 2025 Dental vs 2024: Top Gainers and Droppers",
    description: "See which dental colleges soared or slid in NIRF 2025 vs 2024—gainers, losers, score gaps, and reasons.",
    readTime: "12 min read",
    category: "NIRF Analysis",
    iconName: "Landmark",
    keywords: ["nirf dental rank change 2025", "nirf dental 2025 gainers", "dental college ranking changes", "top nirf dental colleges"],
  },
  {
    id: 13,
    slug: "iit-delhi-nirf-2025-ranking",
    title: "IIT Delhi in NIRF 2025: Category-wise Ranks, Scores & Growth",
    description: "IIT Delhi’s NIRF 2025 performance across Engineering, Research, Overall, and Innovation—trends, score breakdown, and comparison.",
    readTime: "13 min read",
    category: "IIT Rankings",
    iconName: "Satellite",
    keywords: ["iit delhi nirf 2025", "iit delhi nirf rank 2025", "iit delhi engineering rank", "iit delhi research ranking"],
  },
  {
    id: 14,
    slug: "bits-pilani-nirf-2025-ranking",
    title: "BITS Pilani in NIRF 2025: Where It Stands and Why",
    description: "BITS Pilani’s NIRF 2025 rank and score across categories, 5-year trend, and how it stacks up vs IITs and top private institutes.",
    readTime: "11 min read",
    category: "Private Colleges",
    iconName: "Bookmark",
    keywords: ["bits pilani nirf 2025 rank", "bits ranking 2025", "bits vs iit nirf", "top private engineering colleges india"],
  },
  {
    id: 15,
    slug: "ggsipu-cuet-2025-offline-application",
    title: "CUET 2025 Admissions at GGSIPU: Offline Application Form, Dates, Eligibility & Steps",
    description: "GGSIPU CUET 2025 admissions: offline application process, eligibility, fees, documents, and step-by-step guide for UG/PG.",
    readTime: "10 min read",
    category: "Admissions",
    iconName: "FileText",
    keywords: ["ggsipu cuet 2025 offline application", "ggsipu admissions 2025 cuet", "ipu cuet admissions", "ggsipu offline form"],
  },
  {
    id: 16,
    slug: "nirf-2025-college-rankings-top-20",
    title: "Top 20 Colleges in India: NIRF 2025 vs 2024",
    description: "NIRF College Rankings 2025—Top 20 list with 2024 comparison, scores, rank changes, and category highlights.",
    readTime: "12 min read",
    category: "NIRF Rankings",
    iconName: "ListChecks",
    keywords: ["nirf college ranking 2025 top 20", "best colleges in india", "top du colleges nirf", "nirf 2025 list"],
  },
  {
    id: 17,
    slug: "nirf-2025-university-rankings-top-10",
    title: "NIRF 2025 University Rankings: Top 10 and What’s Changed",
    description: "See NIRF 2025 top 10 universities with 2024 comparison, scores, and what the changes mean for applicants.",
    readTime: "11 min read",
    category: "NIRF Rankings",
    iconName: "University",
    keywords: ["nirf university ranking 2025 top 10", "top universities india", "iisc nirf rank", "jnu nirf rank 2025"],
  },
  {
    id: 18,
    slug: "nirf-overall-rankings-2025-top-10",
    title: "Top 10 Institutions in India: NIRF Overall 2025",
    description: "NIRF 2025 overall rankings—Top 10 institutions with scores, strengths, and key takeaways for students.",
    readTime: "10 min read",
    category: "NIRF Rankings",
    iconName: "Landmark",
    keywords: ["nirf overall ranking 2025 top 10", "top 10 institutes in india", "iit madras nirf rank", "best institution in india"],
  },
  {
    id: 19,
    slug: "nirf-2025-engineering-top-10",
    title: "Top 10 Engineering Colleges in India: NIRF Rankings 2025",
    description: "India’s top 10 engineering colleges per NIRF 2025—scores, strengths, and how to choose the right branch and campus.",
    readTime: "11 min read",
    category: "Engineering",
    iconName: "Satellite",
    keywords: ["nirf engineering ranking 2025 top 10", "top 10 iits in india", "best engineering colleges nirf", "iit placements ranking"],
  },
  {
    id: 20,
    slug: "nirf-2025-architecture-planning-top-10",
    title: "Top 10 Architecture & Planning Colleges: NIRF 2025 vs 2024",
    description: "NIRF 2025 top 10 architecture & planning colleges with 2024 comparison, fees, seats, and choosing tips.",
    readTime: "11 min read",
    category: "Architecture",
    iconName: "Bookmark",
    keywords: ["nirf architecture ranking 2025", "best planning colleges india 2025", "top b.arch colleges", "nata colleges ranking"],
  },
  {
    id: 21,
    slug: "jelet-2025-syllabus-exam-pattern",
    title: "JELET 2025 Syllabus: Full Topics List and Latest Exam Pattern",
    description: "Download JELET 2025 syllabus—subject-wise topics, weightage, exam pattern, and top scoring strategies.",
    readTime: "12 min read",
    category: "State Exams",
    iconName: "FileText",
    keywords: ["jelet syllabus 2025", "jelet exam pattern 2025", "wbjeeb jelet syllabus", "jelet preparation"],
  },
  {
    id: 22,
    slug: "jelet-2025-application-form",
    title: "JELET 2025 Application Form: How to Apply, Important Dates & Eligibility",
    description: "JELET 2025 application guide—eligibility, documents, fees, and a step-by-step form-filling process with pro tips.",
    readTime: "10 min read",
    category: "Admissions",
    iconName: "CheckSquare",
    keywords: ["jelet 2025 application form", "jelet eligibility 2025", "wbjeeb jelet apply online", "jelet registration 2025"],
  }
];


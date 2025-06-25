
import type React from 'react';
import { GraduationCap, Landmark, Satellite, Globe, Target, University, Microscope, Bookmark, Globe2 } from 'lucide-react';

export interface StudyResource {
  name: string;
  url: string;
  description: string;
}

export interface StudyMaterial {
  id: number;
  slug: string;
  title: string;
  region: string;
  iconName: keyof typeof studyMaterialIconMap;
  description: string;
  syllabus: string; // HTML content
  requirements: string; // HTML content
  resources: StudyResource[];
  keywords: string[];
}

export const studyMaterialIconMap = {
  GraduationCap,
  Landmark,
  Satellite,
  Globe,
  Target,
  University,
  Microscope,
  Bookmark,
  Globe2
};

export const studyMaterials: StudyMaterial[] = [
  {
    id: 1,
    slug: 'jee-main-advanced',
    title: 'JEE Main & Advanced',
    region: 'India',
    iconName: 'Satellite',
    description: 'Comprehensive guide for the Joint Entrance Examination for admission to top engineering colleges in India, including IITs and NITs.',
    syllabus: `
      <p>The syllabus covers three subjects: Physics, Chemistry, and Mathematics, based on the 11th and 12th-grade curriculum of the CBSE board.</p>
      <ul>
        <li><strong>Physics:</strong> Mechanics, Electrodynamics, Optics, Modern Physics, Thermodynamics.</li>
        <li><strong>Chemistry:</strong> Physical, Organic, and Inorganic Chemistry. Key topics include Chemical Bonding, p-block elements, Coordination Compounds, and Organic reaction mechanisms.</li>
        <li><strong>Mathematics:</strong> Algebra, Trigonometry, Calculus, Coordinate Geometry, Vectors & 3D Geometry.</li>
      </ul>
    `,
    requirements: `
      <ul>
        <li><strong>Eligibility:</strong> Candidates must have passed their Class 12 or equivalent examination.</li>
        <li><strong>Attempts:</strong> A candidate can attempt JEE Main for three consecutive years. JEE Advanced can be attempted a maximum of two times in two consecutive years.</li>
        <li><strong>Subjects in 12th:</strong> Must have Physics, Chemistry, and Mathematics as compulsory subjects.</li>
      </ul>
    `,
    resources: [
      { name: 'Official JEE Advanced Website', url: 'https://jeeadv.ac.in/', description: 'Official source for syllabus, past papers, and announcements.' },
      { name: 'NTA JEE Main Website', url: 'https://jeemain.nta.nic.in/', description: 'Official source for JEE Main information by the National Testing Agency.' },
      { name: 'NPTEL Video Lectures', url: 'https://nptel.ac.in/', description: 'High-quality engineering lectures from IIT professors.' },
    ],
    keywords: ["JEE Main", "JEE Advanced", "IIT", "Engineering", "India"],
  },
  {
    id: 2,
    slug: 'neet-ug',
    title: 'NEET-UG',
    region: 'India',
    iconName: 'Microscope',
    description: 'The National Eligibility cum Entrance Test is the primary medical entrance examination in India for students aspiring to study medicine (MBBS/BDS).',
    syllabus: `
      <p>The syllabus is based on the Class 11th and 12th curriculum, focusing on Physics, Chemistry, and Biology.</p>
      <ul>
        <li><strong>Physics:</strong> Mechanics, Thermodynamics, Electromagnetism, Optics, Modern Physics.</li>
        <li><strong>Chemistry:</strong> Physical, Organic, and Inorganic Chemistry.</li>
        <li><strong>Biology:</strong> Diversity in Living World, Structural Organisation, Cell Structure, Plant Physiology, Human Physiology, Genetics and Evolution, Ecology.</li>
      </ul>
    `,
    requirements: `
      <ul>
        <li><strong>Eligibility:</strong> Must have passed Class 12 with Physics, Chemistry, Biology/Biotechnology, and English as core subjects.</li>
        <li><strong>Age Limit:</strong> Must be at least 17 years old at the time of admission.</li>
      </ul>
    `,
    resources: [
      { name: 'Official NEET (NTA) Website', url: 'https://neet.nta.nic.in/', description: 'Official portal for all NEET-UG related information.' },
      { name: 'NCERT Textbooks Online', url: 'https://ncert.nic.in/textbook.php', description: 'Core textbooks which form the base for the NEET syllabus.' },
    ],
    keywords: ["NEET", "MBBS", "Medical", "India"],
  },
  {
    id: 3,
    slug: 'upsc-cse',
    title: 'UPSC Civil Services Exam',
    region: 'India',
    iconName: 'Landmark',
    description: 'A nationwide competitive examination for recruitment to various Civil Services of the Government of India, including IAS, IFS, and IPS.',
    syllabus: `
      <p>The exam consists of three stages: Preliminary Exam (CSAT), Main Exam, and an Interview.</p>
      <ul>
        <li><strong>Prelims:</strong> General Studies Paper I (History, Geography, Polity, Economy, Science, Current Affairs) and Paper II (Comprehension, Logical Reasoning, Basic Numeracy).</li>
        <li><strong>Mains:</strong> Nine descriptive papers, including an essay, language papers, four General Studies papers, and two optional subject papers.</li>
      </ul>
    `,
    requirements: `
       <ul>
        <li><strong>Nationality:</strong> Must be a citizen of India (for IAS/IPS).</li>
        <li><strong>Education:</strong> Must hold a degree from any recognized university.</li>
        <li><strong>Age Limit:</strong> Typically between 21 and 32 years, with relaxations for certain categories.</li>
      </ul>
    `,
    resources: [
      { name: 'Official UPSC Website', url: 'https://upsc.gov.in/', description: 'The official source for notifications, syllabus, and results.' },
      { name: 'PIB India', url: 'https://pib.gov.in/', description: 'Press Information Bureau for authentic government updates and current affairs.' },
    ],
    keywords: ["UPSC", "IAS", "Civil Services", "India"],
  },
  {
    id: 4,
    slug: 'sat',
    title: 'SAT (Scholastic Aptitude Test)',
    region: 'USA / Global',
    iconName: 'Target',
    description: 'A standardized test widely used for college admissions in the United States. It tests Reading, Writing & Language, and Math skills.',
    syllabus: `
      <p>The Digital SAT has two sections: Reading and Writing, and Math.</p>
      <ul>
        <li><strong>Reading and Writing:</strong> Assesses comprehension, analysis, and editing skills across various passages.</li>
        <li><strong>Math:</strong> Covers Algebra, Advanced Math, Problem-Solving and Data Analysis, and Geometry and Trigonometry. A calculator is now allowed on all math questions.</li>
      </ul>
    `,
    requirements: `
      <p>There are no official prerequisites for taking the SAT. It is typically taken by high school students applying to colleges.</p>
    `,
    resources: [
      { name: 'Official College Board Website', url: 'https://www.collegeboard.org/', description: 'The official body that administers the SAT. Find practice tests and registration info here.' },
      { name: 'Khan Academy Official SAT Practice', url: 'https://www.khanacademy.org/sat', description: 'Free, personalized practice plans and full-length tests.' },
    ],
    keywords: ["SAT", "College Admissions", "USA", "Standardized Test"],
  },
  {
    id: 5,
    slug: 'gaokao',
    title: 'Gaokao (高考)',
    region: 'China',
    iconName: 'University',
    description: 'The National College Entrance Examination in China, known for its high stakes and difficulty, determining admission to virtually all universities.',
    syllabus: `
      <p>Core subjects include Chinese, Mathematics, and a Foreign Language (usually English). Students also choose between:</p>
      <ul>
        <li><strong>Science Stream (理科):</strong> Physics, Chemistry, and Biology.</li>
        <li><strong>Liberal Arts Stream (文科):</strong> History, Geography, and Political Science.</li>
      </ul>
      <p>The exact structure and subjects can vary by province.</p>
    `,
    requirements: `
      <p>Generally, any citizen with a senior high school diploma (or equivalent) is eligible to participate.</p>
    `,
    resources: [
      { name: 'China Education and Research Network (CERNET)', url: 'http://www.edu.cn/gaokao/', description: 'Official news and information portal for Gaokao (in Chinese).' },
    ],
    keywords: ["Gaokao", "高考", "China", "College Entrance Exam"],
  },
  {
    id: 6,
    slug: 'abitur',
    title: 'Abitur',
    region: 'Germany',
    iconName: 'Bookmark',
    description: 'The qualification granted at the end of secondary education in Germany, required for university admission. The final exams are known as Abiturprüfungen.',
    syllabus: `
      <p>The syllabus is determined by each German state (Bundesland) but generally includes a broad range of subjects from which students choose their examination subjects (Prüfungsfächer).</p>
      <ul>
        <li>Exams are taken in at least four subjects, typically including German, Mathematics, and a foreign language.</li>
        <li>Students choose two subjects as their advanced courses (Leistungskurse) and at least two as basic courses (Grundkurse).</li>
      </ul>
    `,
    requirements: `
      <p>Students must successfully complete the final two years of secondary school (gymnasiale Oberstufe) and pass the final Abitur examinations.</p>
    `,
    resources: [
      { name: 'Deutscher Bildungsserver', url: 'https://www.bildungsserver.de/', description: 'A central internet guide to the German education system.' },
      { name: 'Study in Germany', url: 'https://www.study-in-germany.de/en/', description: 'Official campaign to promote Germany as a study destination, with info on requirements.' },
    ],
    keywords: ["Abitur", "Germany", "University Admission", "Gymnasium"],
  },
  {
    id: 7,
    slug: 'a-levels',
    title: 'A-Levels',
    region: 'UK / Global',
    iconName: 'Globe2',
    description: 'A subject-based qualification conferred as part of the General Certificate of Education in the UK, and a common requirement for university entrance.',
    syllabus: `
      <p>Students typically choose 3 or 4 subjects to study in-depth over two years. The syllabus is specific to the chosen subjects and the exam board (e.g., AQA, Edexcel, OCR).</p>
      <ul>
        <li>Common subjects include Mathematics, Physics, Chemistry, Biology, History, English Literature, and Economics.</li>
        <li>Assessment is primarily through final examinations at the end of the two-year course.</li>
      </ul>
    `,
    requirements: `
       <p>Students usually need to have passed GCSEs (or equivalent) in a range of subjects, often with specific grade requirements in the subjects they wish to study at A-Level.</p>
    `,
    resources: [
      { name: 'UCAS Website', url: 'https://www.ucas.com/', description: 'The Universities and Colleges Admissions Service in the UK, with information on entry requirements.' },
      { name: 'BBC Bitesize - A-Levels', url: 'https://www.bbc.co.uk/bitesize/levels/zpq49j6', description: 'Free study resources and revision guides for many A-Level subjects.' },
    ],
    keywords: ["A-Levels", "UK", "University", "GCE"],
  }
];

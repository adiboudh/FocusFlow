
import type React from 'react';
import { GraduationCap, Landmark, Satellite, Globe, Target, University, Microscope, Bookmark, Globe2, BrainIcon } from 'lucide-react';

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
  Globe2,
  Brain: BrainIcon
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
      <h3>Exam Structure Overview</h3>
      <p>The JEE is a two-tiered examination designed to test a candidate's analytical and problem-solving skills in Physics, Chemistry, and Mathematics. Success in JEE Main is a prerequisite to appear for JEE Advanced, the gateway to the prestigious Indian Institutes of Technology (IITs).</p>
      
      <img src="https://images.pexels.com/photos/5905497/pexels-photo-5905497.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="A student focused on solving complex math problems on a whiteboard, representing JEE preparation" class="w-full rounded-lg shadow-md my-4" data-ai-hint="student whiteboard">

      <h4>JEE Main</h4>
      <ul>
        <li><strong>Mode:</strong> Computer-Based Test (CBT).</li>
        <li><strong>Papers:</strong> Paper 1 for B.E./B.Tech, Paper 2A for B.Arch, Paper 2B for B.Planning.</li>
        <li><strong>Subjects (Paper 1):</strong> Physics, Chemistry, and Mathematics, with equal weightage.</li>
        <li><strong>Question Type:</strong> A mix of Multiple Choice Questions (MCQs) with a single correct answer, and Numerical Value Questions where the answer must be entered as an integer.</li>
        <li><strong>Marking Scheme:</strong> Typically +4 for a correct answer, -1 for an incorrect MCQ (no negative marking for numerical questions).</li>
      </ul>

      <h4>JEE Advanced</h4>
      <ul>
        <li><strong>Mode:</strong> Exclusively a Computer-Based Test (CBT).</li>
        <li><strong>Papers:</strong> Two compulsory papers of 3 hours each (Paper 1 and Paper 2), held on the same day. Both must be attempted.</li>
        <li><strong>Subjects:</strong> Higher-level concepts in Physics, Chemistry, and Mathematics.</li>
        <li><strong>Question Type:</strong> The question pattern is unpredictable and changes every year. It can include a variety of formats like MCQs with one or more correct answers, numerical value questions, paragraph-based questions, and matching lists. This tests the depth of understanding and adaptability.</li>
      </ul>

      <h3>Detailed Subject-wise Syllabus</h3>
      <p>The syllabus is extensive, primarily covering the CBSE and state board curricula for Classes 11 and 12, but with a focus on application and advanced problem-solving.</p>
      <div class="overflow-x-auto my-4">
        <table class="min-w-full border-collapse border border-gray-300">
          <thead class="bg-muted">
            <tr>
              <th class="border border-gray-300 px-4 py-2 text-left">Subject</th>
              <th class="border border-gray-300 px-4 py-2 text-left">High-Weightage Topics</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 px-4 py-2"><strong>Physics</strong></td>
              <td class="border border-gray-300 px-4 py-2">Mechanics (especially Rotational Motion), Electrodynamics (including EMI and AC circuits), Thermodynamics, Optics, and Modern Physics.</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2"><strong>Chemistry</strong></td>
              <td class="border border-gray-300 px-4 py-2">Physical (Chemical Equilibrium, Electrochemistry, Kinetics), Organic (General Organic Chemistry, Reaction Mechanisms, Name Reactions), Inorganic (Chemical Bonding, p,d,f-block elements, Coordination Compounds).</td>
            </tr>
            <tr>
              <td class="border border-gray-300 px-4 py-2"><strong>Mathematics</strong></td>
              <td class="border border-gray-300 px-4 py-2">Calculus (Differential and Integral), Coordinate Geometry (Conic Sections), Vectors & 3D Geometry, Complex Numbers & Quadratic Equations, Probability & Permutations.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <blockquote><p>Analysis of past papers reveals a trend towards inter-disciplinary questions, especially in JEE Advanced. For instance, a question might combine concepts from Electromagnetism and Thermodynamics. A siloed approach to subjects is no longer sufficient.</p></blockquote>
    `,
    requirements: `
      <h3>Eligibility Criteria</h3>
      <ul>
        <li><strong>JEE Main:</strong> Candidates must have passed their Class 12 or equivalent examination with Physics and Mathematics as compulsory subjects, along with one of Chemistry/Biotechnology/Biology/Technical Vocational subject. For NITs/IIITs, candidates must also secure at least 75% marks (65% for SC/ST) in their Class 12 exam or be in the top 20 percentile of their respective boards.</li>
        <li><strong>JEE Advanced:</strong> Candidates must be among the top 250,000 successful candidates (including all categories) in the B.E./B.Tech paper of JEE Main. They must also satisfy the 75% marks / top 20 percentile criteria for IIT admissions.</li>
        <li><strong>Age Limit:</strong> There is no age limit for JEE Main. For JEE Advanced, candidates must not have been born before a specified date (changes annually, but offers a window of a few years post-high school).</li>
        <li><strong>Attempts:</strong> A candidate can attempt JEE Main for three consecutive years. JEE Advanced can be attempted a maximum of two times in two consecutive years.</li>
      </ul>
    `,
    resources: [
      { name: 'Official JEE Advanced Website', url: 'https://jeeadv.ac.in/', description: 'Official source for syllabus, past papers, and announcements.' },
      { name: 'NTA JEE Main Website', url: 'https://jeemain.nta.nic.in/', description: 'Official source for JEE Main information by the National Testing Agency.' },
      { name: 'NPTEL Video Lectures', url: 'https://nptel.ac.in/', description: 'High-quality engineering and science lectures from IIT professors.' },
      { name: 'Physics Galaxy by Ashish Arora', url: 'https://www.physicsgalaxy.com/', description: 'A highly respected resource for in-depth Physics concepts.' },
    ],
    keywords: ["JEE Main", "JEE Advanced", "IIT", "Engineering", "India", "Exam Pattern", "Syllabus"],
  },
  {
    id: 2,
    slug: 'neet-ug',
    title: 'NEET-UG',
    region: 'India',
    iconName: 'Microscope',
    description: 'The National Eligibility cum Entrance Test is the sole medical entrance examination in India for students aspiring to study medicine (MBBS/BDS) and other related courses.',
    syllabus: `
      <img src="https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="A scientist looking into a microscope in a modern lab, representing medical and biological studies for NEET." class="w-full rounded-lg shadow-md my-4" data-ai-hint="scientist microscope">
      <h3>Exam Structure</h3>
      <p>NEET-UG is a pen-and-paper, single-day examination. It is crucial to manage time effectively across the sections.</p>
      <ul>
        <li><strong>Subjects:</strong> Physics, Chemistry, and Biology (Botany & Zoology).</li>
        <li><strong>Total Questions:</strong> 200 questions, out of which 180 need to be attempted. Each subject is divided into Section A (35 questions, all compulsory) and Section B (15 questions, attempt any 10).</li>
        <li><strong>Marking:</strong> +4 for a correct answer, -1 for an incorrect answer.</li>
      </ul>
      <h3>Core Syllabus Areas</h3>
      <p>The syllabus is based on the Class 11th and 12th curriculum, with a strong emphasis on NCERT textbooks.</p>
      <ul>
        <li><strong>Physics:</strong> Often considered the rank-deciding subject. Key areas include Mechanics, Electrodynamics, Thermodynamics, Optics, and Modern Physics. Application-based questions are common.</li>
        <li><strong>Chemistry:</strong> Equally divided between Physical, Organic, and Inorganic Chemistry. Strong conceptual understanding of topics like Chemical Bonding, GOC, and Equilibrium is essential.</li>
        <li><strong>Biology:</strong> Carries the highest weightage (360 out of 720 marks). It covers the full spectrum from Diversity in Living World, Structural Organisation, Cell Structure, Plant Physiology, Human Physiology, to Genetics, Evolution, and Ecology. Memorization of examples and diagrams from NCERT is critical.</li>
      </ul>
    `,
    requirements: `
      <h3>Eligibility Criteria</h3>
      <ul>
        <li><strong>Education:</strong> Must have passed or be appearing for Class 12 or equivalent with Physics, Chemistry, Biology/Biotechnology, and English as core subjects.</li>
        <li><strong>Marks:</strong> A minimum of 50% aggregate marks in PCB subjects for the General category (40% for reserved categories).</li>
        <li><strong>Age Limit:</strong> Must be at least 17 years old as of December 31st of the year of admission. There is no upper age limit.</li>
      </ul>
    `,
    resources: [
      { name: 'Official NEET (NTA) Website', url: 'https://neet.nta.nic.in/', description: 'Official portal for all NEET-UG related information.' },
      { name: 'NCERT Textbooks Online', url: 'https://ncert.nic.in/textbook.php', description: 'Core textbooks which form the absolute base for the NEET syllabus.' },
    ],
    keywords: ["NEET", "MBBS", "Medical", "India", "Biology", "NTA"],
  },
  {
    id: 3,
    slug: 'upsc-cse',
    title: 'UPSC Civil Services Exam',
    region: 'India',
    iconName: 'Landmark',
    description: 'A nationwide competitive examination for recruitment to various premier Civil Services of the Government of India, including the prestigious IAS, IFS, and IPS.',
    syllabus: `
      <img src="https://images.pexels.com/photos/11059993/pexels-photo-11059993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="The Parliament of India, representing the goal of the UPSC Civil Services Exam." class="w-full rounded-lg shadow-md my-4" data-ai-hint="parliament india">
      <p>The exam is a year-long process consisting of three stages, each designed to test different abilities.</p>
      <ul>
        <li><strong>Stage 1: Preliminary Exam (Objective):</strong> An elimination round. It consists of two papers:
          <ul>
            <li>General Studies Paper I: Tests knowledge on History, Geography, Polity, Economy, Science, Environment, and Current Affairs. Marks from this paper determine qualification for Mains.</li>
            <li>General Studies Paper II (CSAT): A qualifying paper testing Comprehension, Logical Reasoning, and Basic Numeracy. Candidates must score at least 33%.</li>
          </ul>
        </li>
        <li><strong>Stage 2: Main Exam (Descriptive):</strong> Candidates who clear Prelims appear for Mains. It consists of nine descriptive papers:
          <ul>
            <li>Two qualifying language papers.</li>
            <li>Paper I: Essay.</li>
            <li>Papers II-V: Four General Studies papers covering topics like Heritage, Governance, Constitution, Social Justice, Technology, and Ethics.</li>
            <li>Papers VI-VII: Two papers on an optional subject chosen by the candidate.</li>
          </ul>
        </li>
        <li><strong>Stage 3: Personality Test (Interview):</strong> The final stage where a board of experts assesses the candidate's suitability for a career in public service.</li>
      </ul>
    `,
    requirements: `
       <h3>Eligibility Criteria</h3>
       <ul>
        <li><strong>Nationality:</strong> Must be a citizen of India (for IAS/IPS/IFS). For other services, subjects of Nepal, Bhutan, or Tibetan refugees are also eligible under certain conditions.</li>
        <li><strong>Education:</strong> Must hold a degree from any Central, State, or Deemed university, or possess an equivalent qualification.</li>
        <li><strong>Age Limit:</strong> Typically between 21 and 32 years as of August 1st of the examination year. Relaxations apply for OBC, SC/ST, and other specific categories.</li>
        <li><strong>Attempts:</strong> General category candidates have 6 attempts until they reach the age limit.</li>
      </ul>
    `,
    resources: [
      { name: 'Official UPSC Website', url: 'https://upsc.gov.in/', description: 'The official source for notifications, syllabus, and results.' },
      { name: 'PIB India', url: 'https://pib.gov.in/', description: 'Press Information Bureau for authentic government updates and current affairs.' },
      { name: 'The Hindu Newspaper', url: 'https://www.thehindu.com/', description: 'Widely recommended for current affairs and editorial analysis.'}
    ],
    keywords: ["UPSC", "IAS", "Civil Services", "India", "CSAT"],
  },
  {
    id: 4,
    slug: 'sat',
    title: 'SAT (Scholastic Aptitude Test)',
    region: 'USA / Global',
    iconName: 'Target',
    description: 'A standardized test widely used for college admissions in the United States. It is designed to assess a student\'s readiness for college.',
    syllabus: `
      <img src="https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="A diverse group of high school students collaborating, representing the demographic for the SAT." class="w-full rounded-lg shadow-md my-4" data-ai-hint="students collaborating">
      <p>As of early 2024, the SAT has transitioned to a fully digital, adaptive format. The test is shorter and tailored to the student's performance.</p>
      <ul>
        <li><strong>Format:</strong> The test is divided into two sections, each with two modules. A student's performance on the first module determines the difficulty of the second module.</li>
        <li><strong>Section 1: Reading and Writing:</strong> This section combines the previous Reading and Writing sections. It features shorter passages (or pairs of passages) with a single question for each. It assesses comprehension, analysis, rhetoric, and editing skills.</li>
        <li><strong>Section 2: Math:</strong> This section covers a range of math practices, with an emphasis on Algebra, Advanced Math, Problem-Solving and Data Analysis, and Geometry and Trigonometry. A calculator is now allowed on the entire math section, and a basic on-screen calculator (Desmos) is provided.</li>
      </ul>
    `,
    requirements: `
      <h3>Eligibility & Requirements</h3>
      <p>There are no official age or grade prerequisites for taking the SAT. It is primarily designed for and taken by high school juniors and seniors who are applying to colleges and universities. Registration is done through the College Board website, and students should be aware of registration deadlines for their desired test date.</p>
    `,
    resources: [
      { name: 'Official College Board Website', url: 'https://www.collegeboard.org/', description: 'The official body that administers the SAT. Find practice tests, registration info, and score reports here.' },
      { name: 'Khan Academy Official Digital SAT Prep', url: 'https://www.khanacademy.org/digital-sat', description: 'Free, personalized practice plans and full-length adaptive tests in partnership with the College Board.' },
    ],
    keywords: ["SAT", "Digital SAT", "College Admissions", "USA", "Standardized Test", "College Board"],
  },
  {
    id: 5,
    slug: 'gaokao',
    title: 'Gaokao (高考)',
    region: 'China',
    iconName: 'University',
    description: 'The National College Entrance Examination in China, known for its high stakes and intensity, which serves as the primary determinant for university admission.',
    syllabus: `
      <img src="https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="A large university lecture hall, symbolizing higher education in China, the goal of the Gaokao." class="w-full rounded-lg shadow-md my-4" data-ai-hint="lecture hall university">
      <h3>Structure and Subjects</h3>
      <p>The Gaokao is not a single national test but varies by province. However, a common format is the "3+X" model.</p>
      <ul>
        <li><strong>The "3":</strong> Three compulsory subjects for all students: Chinese, Mathematics, and a Foreign Language (typically English, but sometimes Japanese or Russian).</li>
        <li><strong>The "X" (or "+"):</strong> This component varies. In the traditional model, students choose between:
            <ul>
                <li><strong>Science Stream (理科 - lǐkē):</strong> Physics, Chemistry, and Biology.</li>
                <li><strong>Liberal Arts Stream (文科 - wénkē):</strong> History, Geography, and Political Science.</li>
            </ul>
        </li>
        <li><strong>New Gaokao Reforms:</strong> Many provinces have adopted reforms where students have more flexibility, choosing 3 subjects from a list of 6 (Physics, Chemistry, Biology, History, Geography, Politics).</li>
      </ul>
    `,
    requirements: `
      <h3>Eligibility</h3>
      <p>Generally, any citizen who has completed or is about to complete their senior high school diploma (or an equivalent qualification) is eligible to participate. There are specific registration processes and deadlines that must be followed within each province.</p>
    `,
    resources: [
      { name: 'China Education and Research Network (CERNET)', url: 'http://www.edu.cn/gaokao/', description: 'Official news and information portal for Gaokao (in Chinese).' },
    ],
    keywords: ["Gaokao", "高考", "China", "College Entrance Exam", "理科", "文科"],
  },
  {
    id: 6,
    slug: 'abitur',
    title: 'Abitur',
    region: 'Germany',
    iconName: 'Bookmark',
    description: 'The qualification granted at the end of secondary education in Germany, required for university admission. The final exams are known as Abiturprüfungen.',
    syllabus: `
      <img src="https://images.pexels.com/photos/207700/pexels-photo-207700.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="A classic library or bookstore setting, representing the academic rigor of the German Abitur." class="w-full rounded-lg shadow-md my-4" data-ai-hint="library books">
      <h3>Structure and Subjects</h3>
      <p>The Abitur system is decentralized, with each of the 16 German states (Bundesländer) defining its own specifics. However, the core structure is similar.</p>
      <ul>
        <li>Students accumulate points during the final two years of school (gymnasiale Oberstufe), which contribute to the final Abitur grade.</li>
        <li>The final exams (Abiturprüfungen) are taken in at least four or five subjects.</li>
        <li>Subjects are typically categorized into fields like languages/literature/arts, social sciences, and mathematics/natural sciences/technology.</li>
        <li>Students must choose two subjects as their advanced courses (Leistungskurse - LK) which are studied more intensively, and at least two as basic courses (Grundskurse - GK). German and Mathematics are often mandatory exam subjects.</li>
      </ul>
    `,
    requirements: `
      <h3>Eligibility</h3>
      <p>Students must successfully complete the coursework and credit requirements of the final two years of the German secondary school designed for university preparation (Gymnasium or Gesamtschule) and pass the final Abitur examinations. The final grade is a combination of course grades and exam grades.</p>
    `,
    resources: [
      { name: 'Deutscher Bildungsserver', url: 'https://www.bildungsserver.de/', description: 'A central internet guide to the German education system, with links to state-specific information.' },
      { name: 'Study in Germany', url: 'https://www.study-in-germany.de/en/', description: 'Official campaign to promote Germany as a study destination, with info on requirements.' },
    ],
    keywords: ["Abitur", "Germany", "University Admission", "Gymnasium", "Leistungskurs"],
  },
  {
    id: 7,
    slug: 'a-levels',
    title: 'A-Levels',
    region: 'UK / Global',
    iconName: 'Globe2',
    description: 'A subject-based qualification conferred as part of the General Certificate of Education in the UK, and a common requirement for university entrance worldwide.',
    syllabus: `
      <img src="https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="The exterior of a classic British university, such as Oxford or Cambridge, a common goal for A-Level students." class="w-full rounded-lg shadow-md my-4" data-ai-hint="university building">
      <h3>Structure and Subjects</h3>
      <p>A-Levels are known for their depth and specialization. Students typically choose 3 or 4 subjects to study in-depth over two years (Year 12 and Year 13).</p>
      <ul>
        <li>The curriculum and exams are set by various exam boards (e.g., AQA, Edexcel, OCR), so the exact content can differ slightly.</li>
        <li>Common subjects include Mathematics, Further Mathematics, Physics, Chemistry, Biology, History, English Literature, Economics, and Psychology.</li>
        <li>Assessment is primarily linear, meaning it is based on final examinations at the end of the two-year course, although some subjects may have a coursework component.</li>
      </ul>
    `,
    requirements: `
       <h3>Eligibility</h3>
       <p>To begin A-Level studies, students usually need to have passed their General Certificate of Secondary Education (GCSE) exams (or an equivalent qualification like IGCSE). Typically, schools require at least five GCSEs at grades 9 to 4 (A* to C), often with higher grade requirements (e.g., 6 or 7) in the specific subjects a student wishes to pursue at A-Level.</p>
    `,
    resources: [
      { name: 'UCAS Website', url: 'https://www.ucas.com/', description: 'The Universities and Colleges Admissions Service in the UK, with detailed information on university entry requirements based on A-Level results.' },
      { name: 'BBC Bitesize - A-Levels', url: 'https://www.bbc.co.uk/bitesize/levels/zpq49j6', description: 'Free study resources, notes, and revision guides for many popular A-Level subjects.' },
    ],
    keywords: ["A-Levels", "UK", "University", "GCE", "UCAS"],
  },
  {
    id: 76,
    slug: 'networking-interview-roadmap',
    title: 'The Complete Networking Interview Roadmap (2025)',
    region: 'Career Guidance',
    iconName: 'Brain',
    description: 'A definitive guide to mastering networking fundamentals, advanced routing, security, and system design for technical interviews.',
    syllabus: ``,
    requirements: ``,
    resources: [],
    keywords: ["Networking", "Interviews", "System Design", "TCP/IP", "BGP", "OSPF", "Security"],
  }
];

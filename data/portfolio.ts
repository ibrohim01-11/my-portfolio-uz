import type { Lang } from "@/context/LanguageContext";

export const CV_URL = "/Ibrohim_Tohirjonov_CV.pdf";

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  category: string;
};

export const portfolioData: Record<
  Lang,
  {
    ui: {
      badge: string;
      viewProjects: string;
      downloadCv: string;
      downloadCvNav: string;
      contactMe: string;
      aboutTitle: string;
      languagesTitle: string;
      projectsTitle: string;
      projectsLead: string;
      allFilter: string;
      experienceTitle: string;
      publicationsTitle: string;
      certsTitle: string;
      zoomImage: string;
      skillsTitle: string;
      contactTitle: string;
      contactLead: string;
    };
    navLinks: { href: string; label: string }[];
    profile: {
      name: string;
      title: string;
      location: string;
      email: string;
      phone: string;
      linkedin: string;
      github: string;
      telegram: string;
      telegramHandle: string;
      languages: string[];
      about: string;
      stats: { value: string; label: string }[];
    };
    experience: {
      title: string;
      org: string;
      period: string;
      points: string[];
    }[];
    projectFilters: string[];
    projects: {
      title: string;
      category: string;
      tags: string[];
      description: string;
      github: string;
      demo: string;
    }[];
    publications: {
      date: string;
      kind: string;
      title: string;
      detail: string;
    }[];
    certFilters: string[];
    certifications: Certificate[];
    skills: {
      group: string;
      items: string[];
    }[];
  }
> = {
  uz: {
    ui: {
      badge: '"TIQXMMI" MTU · Energetika fakulteti · Davlat granti',
      viewProjects: "Loyihalarni ko'rish",
      downloadCv: "CV yuklab olish",
      downloadCvNav: "CV yuklab olish",
      contactMe: "Bog'lanish",
      aboutTitle: "Men haqimda",
      languagesTitle: "Tillar",
      projectsTitle: "Loyihalar",
      projectsLead: "Amaliy sun'iy intellekt va ma'lumotlar tahlili tizimlari.",
      allFilter: "Barchasi",
      experienceTitle: "Ta'lim va Faoliyat",
      publicationsTitle: "Ilmiy maqolalar va konferensiyalar",
      certsTitle: "Sertifikatlar, Olimpiadalar va Mukofotlar",
      zoomImage: "Rasmni kattalashtirish",
      skillsTitle: "Texnik va Muhandislik Ko'nikmalari",
      contactTitle: "Bog'lanish",
      contactLead: "Tadqiqot, stajirovka va hamkorlik takliflari uchun yozing.",
    },
    navLinks: [
      { href: "#haqida", label: "Men haqimda" },
      { href: "#loyihalar", label: "Loyihalar" },
      { href: "#talim", label: "Ta'lim va Faoliyat" },
      { href: "#maqolalar", label: "Ilmiy maqolalar" },
      { href: "#sertifikatlar", label: "Sertifikatlar" },
      { href: "#aloqa", label: "Bog'lanish" },
    ],
    profile: {
      name: "Ibrohim Tohirjonov",
      title: "Energetika muhandisligi yo'nalishi talabasi | Data Scientist va ML muhandisi",
      location: "Toshkent shahri, O'zbekiston",
      email: "ibrohimtohirjonov111@gmail.com",
      phone: "+998 (88) 555-16-81",
      linkedin: "https://www.linkedin.com/in/ibrokhimovvv",
      github: "https://github.com/ibrohim01-11",
      telegram: "https://t.me/Ibrohimmm_7",
      telegramHandle: "@Ibrohimmm_7",
      languages: [
        "O'zbek tili (Ona tili)",
        "Ingliz tili (IELTS 6.0 — CEFR B2)",
        "Rus tili (So'zlashuv darajasida)",
        "Turk tili (Boshlang'ich)",
        "Arab tili (Boshlang'ich)",
      ],
      about:
        '"Toshkent irrigatsiya va qishloq xo\'jaligini mexanizatsiyalash muhandislari instituti" Milliy tadqiqot universiteti ("TIQXMMI" MTU) Energetika fakultetining 2-bosqich davlat granti talabasi (GPA 5.0 / 5.0). Asosiy ilmiy va amaliy qiziqishlari qayta tiklanuvchi energiya manbalari, quyosh energetikasi tizimlari, gidroenergetika (GAES) hamda issiqlik texnikasiga qaratilgan. Muhandislik hisob-kitoblari va energetika tizimlarini tahlil qilishda zamonaviy ma\'lumotlar tahlili (Data Science) va sun\'iy intellekt vositalaridan samarali foydalanadi.',
      stats: [
        { value: "5.0 / 5.0", label: "GPA" },
        { value: "2-bosqich", label: "Davlat granti" },
        { value: "14", label: "Sertifikat va mukofot" },
        { value: "3", label: "Ilmiy nashr" },
      ],
    },
    experience: [
      {
        title: "Energetika muhandisligi (Bakalavriat, 60710400)",
        org: '"TIQXMMI" Milliy tadqiqot universiteti',
        period: "2025 – Hozirgacha",
        points: [
          "Energetika fakulteti, 2-bosqich, 203-guruh talabasi (Davlat granti asosida).",
          "Barcha fanlar bo'yicha a'lo o'zlashtirish ko'rsatkichi (GPA: 5.0 / 5.0).",
          "O'zlashtirilayotgan asosiy yo'nalishlar: Qayta tiklanuvchi energiya manbalari, Issiqlik texnikasi va gidroenergetika, Elektr apparatlari va jihozlari, Issiqlik balansi va energiya samaradorligi.",
          '"Hududiy Elektr Tarmoqlari" AJ hamda "O\'zbekgidroenergo" AJ rahbariyati bilan ochiq muloqotlar va sohaga oid ilmiy-amaliy seminarlarning faol ishtirokchisi.',
        ],
      },
      {
        title: "Data Science & AI Tadqiqotchi (Research Fellow)",
        org: "IT Park Uzbekistan",
        period: "2025 – Hozirgacha",
        points: [
          "Jahon banki va IT-Academy ko'magidagi milliy raqamli inklyuziya dasturini (216 soat texnik + 30 soat soft skills) tamomlagan.",
          "Muhandislik, biznes va logistika ma'lumotlarini tahlil qilish (EDA), prediktiv modellashtirish va hujjatlar bilan ishlovchi sun'iy intellekt yordamchilarini yaratish tajribasiga ega.",
          '"Universitet tadbirkorlik ekotizimini rivojlantirish" dasturida startap loyihalarning texnik-iqtisodiy asoslari (unit-ekonomika) bo\'yicha ishlagan.',
        ],
      },
    ],
    projectFilters: ["Barchasi", "RAG va Agentlar", "Fine-Tuning"],
    projects: [
      {
        title: "Adaptive Multimodal Agentic RAG Assistant",
        category: "RAG va Agentlar",
        tags: ["LangGraph", "LangChain", "Qdrant", "FastAPI", "Next.js", "Vision Models"],
        description:
          "Hujjatlar (matn va PDF'dagi rasm hamda diagrammalar) asosida savollarga javob beradigan sun'iy intellekt yordamchisi. Topilgan ma'lumot yetarli bo'lmaganda avtomatik jonli veb-qidiruvga o'tadi va javob berishdan oldin gallyutsinatsiyani o'zi tekshiradi.",
        github: "https://github.com/ibrohim01-11",
        demo: "https://adaptive-rag-frontend.vercel.app/",
      },
      {
        title: "TechNova Multi-Agent AI Analyst",
        category: "RAG va Agentlar",
        tags: ["LangGraph", "Gemini", "SQLite", "Qdrant", "FastAPI", "Next.js", "Tavily"],
        description:
          "Oddiy tildagi biznes savollarini maxsus Retriever, SQL, Code va Web agentlarga yo'naltiruvchi supervisor arxitekturali (StateGraph) ko'p agentli tahlil tizimi. Har bir javobni dalillar asosida tekshiruvchi va 2 martagacha o'zini tuzatuvchi Critic Agent o'rnatilgan.",
        github: "https://github.com/ibrohim01-11",
        demo: "https://multi-agent-analyst-7.vercel.app/",
      },
      {
        title: "Fine-Tuned Loan Terms Assistant",
        category: "Fine-Tuning",
        tags: ["QLoRA", "Transformers", "PEFT", "TRL", "Qwen2.5-1.5B-Instruct", "Google Colab"],
        description:
          "Real bank kredit va qarz shartnomalari (PDF) asosida aniq manbali javob berish, rad etish va shartnomada yo'q ma'lumotlarni ko'rsatish bo'yicha QLoRA usulida maxsus o'qitilgan (fine-tuned) til modeli.",
        github: "https://github.com/ibrohim01-11",
        demo: "",
      },
    ],
    publications: [
      {
        date: "2026-yil 18-aprel",
        kind: "Xalqaro ilmiy-amaliy konferensiya maqolasi",
        title: "Искусственный интеллект в обучении русскому языку: перспективы, методики и риски внедрения",
        detail:
          'UDK 811.161:004.8 — "Raqamlashtirish sharoitida zamonaviy didaktik modellardan foydalanish" xalqaro konferensiyasi to\'plami, 183–186-betlar (hammualliflikda).',
      },
      {
        date: "2026-yil 9-iyun",
        kind: "Yosh olimlar va iqtidorli talabalar anjumani maqolasi",
        title: "Aniq integralning geometriya va fizika masalalarini yechishdagi amaliy tadbiqlari",
        detail:
          '"Qishloq va suv xo\'jaligining zamonaviy muammolari" XXV anjumani to\'plami, 1410–1414-betlar ("TIQXMMI" MTU).',
      },
      {
        date: "2026-yil aprel–may",
        kind: "Xalqaro ilmiy-ijodiy antologiya",
        title: "Abdulla Oripov — Millatning qalbidan chiqqan she'riyat nabirasi",
        detail:
          'Amazon Books tarmog\'ida chop etilgan "SCIENCE & PROGRESS (Ilm-fan va taraqqiyot)" (ISBN-13: 979-8257126093) va "Ertangi kun bunyodkorlari" (3-son) xalqaro antologiyalarida nashr etilgan.',
      },
    ],
    certFilters: [
      "Barchasi",
      "Energetika va Xalqaro tadbirlar",
      "Olimpiada va Fan",
      "AI va Qo'shimcha ko'nikmalar",
    ],
    certifications: [
      { title: "IELTS Academic — 6.0 ball (CEFR B2 daraja)", issuer: "British Council Uzbekistan", date: "2025-yil may", description: "Listening 6.5, Reading 6.5, Writing 6.0, Speaking 5.5.", image: "/certificates/ielts.jpg", category: "Olimpiada va Fan" },
      { title: "Matematika fanidan Milliy sertifikat — B daraja (87.92%)", issuer: "Bilim va malakalarni baholash agentligi", date: "2025–2028", description: "B daraja, 87.92% (57.15 ball). Sertifikat amal qilish muddati: 2025–2028.", image: "/certificates/math-cert.jpg", category: "Olimpiada va Fan" },
      { title: "Fizika fanidan olimpiada — Faxrli 3-o'rin", issuer: "Mirzo Ulug'bek nomidagi O'zbekiston Milliy universiteti (O'zMU)", date: "Toshkent shahar bosqichi", description: "Fizika fanidan o'tkazilgan olimpiadaning Toshkent shahar bosqichida faxrli 3-o'rin.", image: "/certificates/nuuz-physics.jpg", category: "Olimpiada va Fan" },
      { title: '"TIQXMMI" MTU Energetika fakulteti Dekani Tashakkurnomasi', issuer: '"TIQXMMI" MTU, Fakultet dekani D. Qodirov', date: "2026-yil", description: "A'lo o'qishi, namunali tartib-intizomi hamda fakultet va universitet miqyosidagi tadbirlarda faol ishtiroki uchun ota-onasiga berilgan minnatdorchilik tashakkurnomasi.", image: "/certificates/dekan-tashakkurnoma.jpg", category: "Energetika va Xalqaro tadbirlar" },
      { title: '"Hududiy Elektr Tarmoqlari" AJ Tashakkurnomasi va Noutbuk mukofoti', issuer: '"Hududiy Elektr Tarmoqlari" AJ', date: "02.04.2026", description: "Boshqaruv raisi A. Askarov tomonidan mamlakat energetika sohasi uchun yuqori malakali kadr bo'lish yo'lidagi mehnati va namunali xulqi uchun taqdirlangan.", image: "/certificates/het-award.jpg", category: "Energetika va Xalqaro tadbirlar" },
      { title: "AI va Machine Learning kompleks dasturi sertifikati", issuer: "IT Park Uzbekistan, IT-Academy va Jahon banki", date: "28.08.2026", description: "216 soat texnik tayyorgarlik + 30 soat soft skills.", image: "/certificates/ai-ml-itpark.jpg", category: "AI va Qo'shimcha ko'nikmalar" },
      { title: "Erasmus+ DEBSEUz xalqaro konferensiyasi sertifikati", issuer: '"TIQXMMI" MTU', date: "7–9 oktyabr, 2026", description: '"O\'zbekistonda quyosh energetikasi bo\'yicha bakalavriat dasturini rivojlantirish" yakuniy konferensiyasi ishtirokchisi.', image: "/certificates/erasmus-debseuz.jpg", category: "Energetika va Xalqaro tadbirlar" },
      { title: "Global HackAtom (Rosatom) xalqaro xakatoni sertifikati", issuer: "Rosatom", date: "20–21 aprel, 2026", description: "Edison Crew jamoasi tarkibida milliy bosqich faol ishtirokchisi.", image: "/certificates/hackatom.jpg", category: "Energetika va Xalqaro tadbirlar" },
      { title: "International Physics Competition (IPhC 2026) sertifikati", issuer: "Xalqaro fizika musobaqasi", date: "16.11.2026", description: "Saralash bosqichi, maxsus e'tirof bilan.", image: "/certificates/iphc.jpg", category: "Olimpiada va Fan" },
      { title: "International Youth Math Challenge (IYMC 2026) sertifikati", issuer: "Xalqaro yoshlar matematika olimpiadasi", date: "12.10.2026", description: "Saralash bosqichi, maxsus e'tirof bilan.", image: "/certificates/iymc.jpg", category: "Olimpiada va Fan" },
      { title: "Five Million AI Leaders sertifikati", issuer: "BAA va O'zbekiston qo'shma tashabbusi / Dubai Future Foundation", date: "21.10.2026", description: "Sun'iy intellekt bo'yicha xalqaro tashabbus sertifikati.", image: "/certificates/five-million-ai.jpg", category: "AI va Qo'shimcha ko'nikmalar" },
      { title: "SCIENCE & PROGRESS xalqaro antologiyasi sertifikati", issuer: "Amazon Books", date: "19.05.2026", description: "Amazon Books nashri va taqdimot marosimi ishtirokchisi.", image: "/certificates/science-progress.jpg", category: "Energetika va Xalqaro tadbirlar" },
      { title: '"InnoWeek-2026" xalqaro innovatsion g\'oyalar haftaligi sertifikati', issuer: "Oliy ta'lim, fan va innovatsiyalar vazirligi", date: "29.10.2026", description: "Xalqaro innovatsion g'oyalar haftaligi ishtirokchisi sertifikati.", image: "/certificates/innoweek.jpg", category: "Energetika va Xalqaro tadbirlar" },
      { title: "Universitet tashabbuskorligi va Zakovat viktorinalari", issuer: '"TIQXMMI" MTU, Prorektor R. Choriyev', date: "12.03.2026 – 26.04.2026", description: '"Tafakkur xazinasi" viktorinasi tashkilotchisi sertifikati (12.03.2026), "Eng kreativ ijodkor" II darajali diplomi (26.04.2026) va Ustoz AI sertifikati.', image: "/certificates/tafakkur-zakovat.jpg", category: "Energetika va Xalqaro tadbirlar" },
    ],
    skills: [
      { group: "Energetika va Muhandislik", items: ["Qayta tiklanuvchi energiya manbalari", "Quyosh PV tizimlari", "Gidroenergetika (GAES)", "Issiqlik texnikasi va issiqlik balansi", "Elektr apparatlari va tarmoqlari", "Energiya samaradorligi auditi"] },
      { group: "Matematika va Tahlil", items: ["Oliy matematika", "Fizika", "Ma'lumotlar tahlili (EDA)", "Prediktiv modellashtirish", "Texnik-iqtisodiy hisob-kitoblar (Unit-ekonomika)"] },
      { group: "Dasturlash va Zamonaviy Vositalar", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "LangGraph", "RAG tizimlari", "Git/GitHub", "Three.js 3D prezentatsiyalar"] },
    ],
  },

  en: {
    ui: {
      badge: '"TIIAME" NRU · Faculty of Power Engineering · State Grant',
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      downloadCvNav: "Download CV",
      contactMe: "Contact Me",
      aboutTitle: "About Me",
      languagesTitle: "Languages",
      projectsTitle: "Projects",
      projectsLead: "Applied Artificial Intelligence and Data Science systems.",
      allFilter: "All",
      experienceTitle: "Education & Experience",
      publicationsTitle: "Scientific Publications & Conferences",
      certsTitle: "Certificates, Olympiads & Awards",
      zoomImage: "Enlarge image",
      skillsTitle: "Technical & Engineering Skills",
      contactTitle: "Get in Touch",
      contactLead: "Feel free to reach out for research, internships, and collaboration opportunities.",
    },
    navLinks: [
      { href: "#haqida", label: "About" },
      { href: "#loyihalar", label: "Projects" },
      { href: "#talim", label: "Experience" },
      { href: "#maqolalar", label: "Publications" },
      { href: "#sertifikatlar", label: "Certificates" },
      { href: "#aloqa", label: "Contact" },
    ],
    profile: {
      name: "Ibrohim Tohirjonov",
      title: "Power Engineering Student | Data Scientist & ML Engineer",
      location: "Tashkent, Uzbekistan",
      email: "ibrohimtohirjonov111@gmail.com",
      phone: "+998 (88) 555-16-81",
      linkedin: "https://www.linkedin.com/in/ibrokhimovvv",
      github: "https://github.com/ibrohim01-11",
      telegram: "https://t.me/Ibrohimmm_7",
      telegramHandle: "@Ibrohimmm_7",
      languages: [
        "Uzbek (Native)",
        "English (IELTS 6.0 — CEFR B2)",
        "Russian (Conversational)",
        "Turkish (Elementary)",
        "Arabic (Elementary)",
      ],
      about:
        'Second-year State Grant student at the Faculty of Power Engineering, "Tashkent Institute of Irrigation and Agricultural Mechanization Engineers" National Research University ("TIIAME" NRU) with a 5.0 / 5.0 GPA. My primary academic and practical interests focus on renewable energy sources, solar PV systems, hydropower (pumped-storage plants), and thermal engineering. I effectively apply modern Data Science and Artificial Intelligence tools to engineering calculations and energy system analysis.',
      stats: [
        { value: "5.0 / 5.0", label: "GPA" },
        { value: "2nd Year", label: "State Grant" },
        { value: "14", label: "Certificates & Awards" },
        { value: "3", label: "Publications" },
      ],
    },
    experience: [
      {
        title: "Power Engineering (B.Sc., 60710400)",
        org: '"TIIAME" National Research University',
        period: "2025 – Present",
        points: [
          "2nd-year student, Group 203, Faculty of Power Engineering (Full State Scholarship).",
          "Highest academic performance across all subjects (GPA: 5.0 / 5.0).",
          "Core focus areas: Renewable Energy Sources, Thermal Engineering & Hydropower, Electrical Apparatus & Equipment, Heat Balance & Energy Efficiency.",
          'Active participant in open dialogues and industry seminars with the leadership of "Regional Electric Power Networks" JSC and "Uzbekhydroenergo" JSC.',
        ],
      },
      {
        title: "Data Science & AI Research Fellow",
        org: "IT Park Uzbekistan",
        period: "2025 – Present",
        points: [
          "Completed the National Digital Inclusion program supported by the World Bank and IT-Academy (216 hours technical + 30 hours soft skills).",
          "Experienced in Exploratory Data Analysis (EDA), predictive modeling for engineering/business datasets, and building document-grounded AI assistants.",
          'Worked on unit economics and techno-economic feasibility studies for startup projects in the "University Startup Ecosystem Development" program.',
        ],
      },
    ],
    projectFilters: ["All", "RAG & Agents", "Fine-Tuning"],
    projects: [
      {
        title: "Adaptive Multimodal Agentic RAG Assistant",
        category: "RAG & Agents",
        tags: ["LangGraph", "LangChain", "Qdrant", "FastAPI", "Next.js", "Vision Models"],
        description:
          "An AI assistant that answers questions from documents including text, images, and PDF diagrams. Automatically triggers live web search when local context is insufficient and self-checks for hallucinations before responding.",
        github: "https://github.com/ibrohim01-11",
        demo: "https://adaptive-rag-frontend.vercel.app/",
      },
      {
        title: "TechNova Multi-Agent AI Analyst",
        category: "RAG & Agents",
        tags: ["LangGraph", "Gemini", "SQLite", "Qdrant", "FastAPI", "Next.js", "Tavily"],
        description:
          "A supervisor-architecture (StateGraph) multi-agent analytics system routing natural language business queries to specialized Retriever, SQL, Code, and Web agents, featuring a self-correcting Critic Agent.",
        github: "https://github.com/ibrohim01-11",
        demo: "https://multi-agent-analyst-7.vercel.app/",
      },
      {
        title: "Fine-Tuned Loan Terms Assistant",
        category: "Fine-Tuning",
        tags: ["QLoRA", "Transformers", "PEFT", "TRL", "Qwen2.5-1.5B-Instruct", "Google Colab"],
        description:
          "A language model fine-tuned via QLoRA on real bank loan agreements (PDF) to deliver strictly cited answers, refuse unsupported queries, and identify missing clauses.",
        github: "https://github.com/ibrohim01-11",
        demo: "",
      },
    ],
    publications: [
      {
        date: "April 18, 2026",
        kind: "International Scientific-Practical Conference Paper",
        title: "Artificial Intelligence in Teaching Russian: Prospects, Methodologies, and Implementation Risks",
        detail:
          'UDC 811.161:004.8 — Proceedings of the International Conference "Using Modern Didactic Models in Digitalization", pp. 183–186 (co-authored).',
      },
      {
        date: "June 9, 2026",
        kind: "Conference Paper of Young Scientists & Talented Students",
        title: "Practical Applications of Definite Integrals in Solving Geometry and Physics Problems",
        detail:
          'Proceedings of the XXV Conference "Modern Problems of Agriculture and Water Management", pp. 1410–1414 ("TIIAME" NRU).',
      },
      {
        date: "April–May 2026",
        kind: "International Scientific & Creative Anthology",
        title: "Abdulla Oripov — The Grandson of Poetry Born from the Heart of the Nation",
        detail:
          'Published in the international anthologies "SCIENCE & PROGRESS" (Amazon Books, ISBN-13: 979-8257126093) and "Creators of Tomorrow" (Issue 3).',
      },
    ],
    certFilters: [
      "All",
      "Energy & International Events",
      "Olympiads & Science",
      "AI & Additional Skills",
    ],
    certifications: [
      { title: "IELTS Academic — Band 6.0 (CEFR B2)", issuer: "British Council Uzbekistan", date: "May 2025", description: "Listening 6.5, Reading 6.5, Writing 6.0, Speaking 5.5.", image: "/certificates/ielts.jpg", category: "Olympiads & Science" },
      { title: "National Mathematics Certificate — Grade B (87.92%)", issuer: "Agency for Assessment of Knowledge and Competences", date: "2025–2028", description: "Grade B, 87.92% (57.15 points). Valid through 2025–2028.", image: "/certificates/math-cert.jpg", category: "Olympiads & Science" },
      { title: "Physics Olympiad — Honorable 3rd Place", issuer: "National University of Uzbekistan (NUUz)", date: "Tashkent City Stage", description: "Awarded 3rd place in the Tashkent city stage of the Physics Olympiad.", image: "/certificates/nuuz-physics.jpg", category: "Olympiads & Science" },
      { title: 'Letter of Appreciation from the Dean of Power Engineering ("TIIAME" NRU)', issuer: '"TIIAME" NRU, Dean D. Qodirov', date: "2026", description: "Awarded to parents for his excellent academic performance, exemplary discipline, and active participation in university events.", image: "/certificates/dekan-tashakkurnoma.jpg", category: "Energy & International Events" },
      { title: '"Regional Electric Power Networks" JSC Appreciation & Laptop Award', issuer: '"Regional Electric Power Networks" JSC', date: "02.04.2026", description: "Awarded by Chairman of the Board A. Askarov for dedication to becoming a highly qualified energy specialist.", image: "/certificates/het-award.jpg", category: "Energy & International Events" },
      { title: "AI & Machine Learning Comprehensive Program Certificate", issuer: "IT Park Uzbekistan, IT-Academy & World Bank", date: "28.08.2026", description: "216 hours of technical training + 30 hours of soft skills.", image: "/certificates/ai-ml-itpark.jpg", category: "AI & Additional Skills" },
      { title: "Erasmus+ DEBSEUz International Conference Certificate", issuer: '"TIIAME" NRU', date: "Oct 7–9, 2026", description: 'Participant of the final conference "Development of Bachelor\'s Program in Solar Energy in Uzbekistan".', image: "/certificates/erasmus-debseuz.jpg", category: "Energy & International Events" },
      { title: "Global HackAtom (Rosatom) International Hackathon Certificate", issuer: "Rosatom", date: "Apr 20–21, 2026", description: "Active participant of the national stage as a member of Team Edison Crew.", image: "/certificates/hackatom.jpg", category: "Energy & International Events" },
      { title: "International Physics Competition (IPhC 2026) Certificate", issuer: "International Physics Competition", date: "16.11.2026", description: "Qualification round with special recognition.", image: "/certificates/iphc.jpg", category: "Olympiads & Science" },
      { title: "International Youth Math Challenge (IYMC 2026) Certificate", issuer: "International Youth Math Challenge", date: "12.10.2026", description: "Qualification round with special recognition.", image: "/certificates/iymc.jpg", category: "Olympiads & Science" },
      { title: "Five Million AI Leaders Certificate", issuer: "UAE–Uzbekistan Joint Initiative / Dubai Future Foundation", date: "21.10.2026", description: "International Artificial Intelligence initiative certificate.", image: "/certificates/five-million-ai.jpg", category: "AI & Additional Skills" },
      { title: "SCIENCE & PROGRESS International Anthology Certificate", issuer: "Amazon Books", date: "19.05.2026", description: "Published author and launch ceremony participant.", image: "/certificates/science-progress.jpg", category: "Energy & International Events" },
      { title: '"InnoWeek-2026" International Week of Innovative Ideas Certificate', issuer: "Ministry of Higher Education, Science and Innovations", date: "29.10.2026", description: "Participant certificate of the International Week of Innovative Ideas.", image: "/certificates/innoweek.jpg", category: "Energy & International Events" },
      { title: "University Leadership & Zakovat Intellectual Tournaments", issuer: '"TIIAME" NRU, Vice-Rector R. Choriyev', date: "12.03.2026 – 26.04.2026", description: 'Organizer certificate for "Tafakkur Xazinasi", 2nd-degree diploma "Most Creative Innovator", and Ustoz AI certificate.', image: "/certificates/tafakkur-zakovat.jpg", category: "Energy & International Events" },
    ],
    skills: [
      { group: "Energy & Engineering", items: ["Renewable Energy Sources", "Solar PV Systems", "Hydropower (PSPP)", "Thermal Engineering & Heat Balance", "Electrical Apparatus & Grids", "Energy Efficiency Audit"] },
      { group: "Mathematics & Analytics", items: ["Higher Mathematics", "Physics", "Exploratory Data Analysis (EDA)", "Predictive Modeling", "Techno-Economic Analysis (Unit Economics)"] },
      { group: "Programming & Modern Tools", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "LangGraph", "RAG Systems", "Git/GitHub", "Three.js 3D Presentations"] },
    ],
  },

  ru: {
    ui: {
      badge: 'НИУ «ТИИИМСХ» · Факультет энергетики · Госгрант',
      viewProjects: "Смотреть проекты",
      downloadCv: "Скачать резюме (CV)",
      downloadCvNav: "Скачать CV",
      contactMe: "Связаться",
      aboutTitle: "Обо мне",
      languagesTitle: "Языки",
      projectsTitle: "Проекты",
      projectsLead: "Прикладные системы искусственного интеллекта и анализа данных.",
      allFilter: "Все",
      experienceTitle: "Образование и опыт",
      publicationsTitle: "Научные статьи и конференции",
      certsTitle: "Сертификаты, олимпиады и награды",
      zoomImage: "Увеличить изображение",
      skillsTitle: "Технические и инженерные навыки",
      contactTitle: "Контакты",
      contactLead: "Пишите по вопросам исследований, стажировок и сотрудничества.",
    },
    navLinks: [
      { href: "#haqida", label: "Обо мне" },
      { href: "#loyihalar", label: "Проекты" },
      { href: "#talim", label: "Опыт" },
      { href: "#maqolalar", label: "Публикации" },
      { href: "#sertifikatlar", label: "Сертификаты" },
      { href: "#aloqa", label: "Контакты" },
    ],
    profile: {
      name: "Иброхим Тохиржонов",
      title: "Студент-энергетик | Data Scientist и ML-инженер",
      location: "г. Ташкент, Узбекистан",
      email: "ibrohimtohirjonov111@gmail.com",
      phone: "+998 (88) 555-16-81",
      linkedin: "https://www.linkedin.com/in/ibrokhimovvv",
      github: "https://github.com/ibrohim01-11",
      telegram: "https://t.me/Ibrohimmm_7",
      telegramHandle: "@Ibrohimmm_7",
      languages: [
        "Узбекский язык (Родной)",
        "Английский язык (IELTS 6.0 — CEFR B2)",
        "Русский язык (Разговорный)",
        "Турецкий язык (Начальный)",
        "Арабский язык (Начальный)",
      ],
      about:
        'Студент 2-го курса факультета энергетики Национального исследовательского университета «Ташкентский институт инженеров ирригации и механизации сельского хозяйства» (НИУ «ТИИИМСХ») на основе государственного гранта (GPA 5.0 / 5.0). Основные научные и практические интересы сосредоточены на возобновляемых источниках энергии, солнечных фотоэлектрических системах, гидроэнергетике (ГАЭС) и теплотехнике. Эффективно применяет современные инструменты анализа данных (Data Science) и искусственного интеллекта в инженерных расчетах.',
      stats: [
        { value: "5.0 / 5.0", label: "GPA" },
        { value: "2-й курс", label: "Госгрант" },
        { value: "14", label: "Сертификатов и наград" },
        { value: "3", label: "Научные публикации" },
      ],
    },
    experience: [
      {
        title: "Энергетическая инженерия (Бакалавриат, 60710400)",
        org: 'НИУ «ТИИИМСХ»',
        period: "2025 – Настоящее время",
        points: [
          "Студент 2-го курса, группа 203, факультет энергетики (государственный грант).",
          "Отличная успеваемость по всем дисциплинам (GPA: 5.0 / 5.0).",
          "Ключевые направления: Возобновляемые источники энергии, Теплотехника и гидроэнергетика, Электрические аппараты и оборудование, Тепловой баланс и энергоэффективность.",
          "Активный участник открытых диалогов и отраслевых семинаров с руководством АО «Региональные электрические сети» и АО «Узбекгидроэнерго».",
        ],
      },
      {
        title: "Исследователь Data Science & AI (Research Fellow)",
        org: "IT Park Uzbekistan",
        period: "2025 – Настоящее время",
        points: [
          "Окончил национальную программу цифровой инклюзии при поддержке Всемирного банка и IT-Academy (216 часов технической подготовки + 30 часов soft skills).",
          "Опыт разведочного анализа данных (EDA), предиктивного моделирования для инженерных и бизнес-задач, а также разработки ИИ-ассистентов для работы с документами.",
          "Работал над технико-экономическим обоснованием (юнит-экономикой) стартап-проектов в рамках программы развития университетской стартап-экосистемы.",
        ],
      },
    ],
    projectFilters: ["Все", "RAG и Агенты", "Fine-Tuning"],
    projects: [
      {
        title: "Adaptive Multimodal Agentic RAG Assistant",
        category: "RAG и Агенты",
        tags: ["LangGraph", "LangChain", "Qdrant", "FastAPI", "Next.js", "Vision Models"],
        description:
          "ИИ-помощник, отвечающий на вопросы по документам (текст, изображения и диаграммы в PDF). При нехватке локальных данных автоматически переключается на веб-поиск и проверяет ответы на галлюцинации.",
        github: "https://github.com/ibrohim01-11",
        demo: "https://adaptive-rag-frontend.vercel.app/",
      },
      {
        title: "TechNova Multi-Agent AI Analyst",
        category: "RAG и Агенты",
        tags: ["LangGraph", "Gemini", "SQLite", "Qdrant", "FastAPI", "Next.js", "Tavily"],
        description:
          "Мультиагентная аналитическая система с архитектурой супервизора (StateGraph), направляющая бизнес-запросы к специализированным Retriever, SQL, Code и Web агентам с самопроверяющим Critic Agent.",
        github: "https://github.com/ibrohim01-11",
        demo: "https://multi-agent-analyst-7.vercel.app/",
      },
      {
        title: "Fine-Tuned Loan Terms Assistant",
        category: "Fine-Tuning",
        tags: ["QLoRA", "Transformers", "PEFT", "TRL", "Qwen2.5-1.5B-Instruct", "Google Colab"],
        description:
          "Языковая модель, дообученная методом QLoRA на реальных банковских кредитных договорах (PDF) для точных ответов со ссылками на пункты и выявления отсутствующих условий.",
        github: "https://github.com/ibrohim01-11",
        demo: "",
      },
    ],
    publications: [
      {
        date: "18 апреля 2026 г.",
        kind: "Статья международной научно-практической конференции",
        title: "Искусственный интеллект в обучении русскому языку: перспективы, методики и риски внедрения",
        detail:
          "УДК 811.161:004.8 — Сборник международной конференции «Использование современных дидактических моделей в условиях цифровизации», стр. 183–186 (в соавторстве).",
      },
      {
        date: "9 июня 2026 г.",
        kind: "Статья конференции молодых ученых и одаренных студентов",
        title: "Практическое применение определенного интеграла при решении задач геометрии и физики",
        detail:
          "Сборник XXV конференции «Современные проблемы сельского и водного хозяйства», стр. 1410–1414 (НИУ «ТИИИМСХ»).",
      },
      {
        date: "Апрель–май 2026 г.",
        kind: "Международная научно-творческая антология",
        title: "Абдулла Арипов — Внук поэзии, рожденной из сердца нации",
        detail:
          "Опубликовано в международных антологиях «SCIENCE & PROGRESS (Наука и прогресс)» (Amazon Books, ISBN-13: 979-8257126093) и «Созидатели завтрашнего дня» (выпуск 3).",
      },
    ],
    certFilters: [
      "Все",
      "Энергетика и Международные события",
      "Олимпиады и Наука",
      "ИИ и Дополнительные навыки",
    ],
    certifications: [
      { title: "IELTS Academic — 6.0 баллов (уровень CEFR B2)", issuer: "British Council Uzbekistan", date: "Май 2025 г.", description: "Listening 6.5, Reading 6.5, Writing 6.0, Speaking 5.5.", image: "/certificates/ielts.jpg", category: "Олимпиады и Наука" },
      { title: "Национальный сертификат по математике — Уровень B (87.92%)", issuer: "Агентство по оценке знаний и квалификаций", date: "2025–2028", description: "Уровень B, 87.92% (57.15 баллов). Срок действия: 2025–2028.", image: "/certificates/math-cert.jpg", category: "Олимпиады и Наука" },
      { title: "Олимпиада по физике — Почетное 3-е место", issuer: "Национальный университет Узбекистана (НУУз)", date: "Ташкентский городской этап", description: "Почетное 3-е место на городском этапе олимпиады по физике.", image: "/certificates/nuuz-physics.jpg", category: "Олимпиады и Наука" },
      { title: "Благодарственное письмо декана факультета энергетики НИУ «ТИИИМСХ»", issuer: "НИУ «ТИИИМСХ», Декан факультета Д. Кодиров", date: "2026 г.", description: "Вручено родителям за отличную учебу, примерную дисциплину и активное участие в жизни университета.", image: "/certificates/dekan-tashakkurnoma.jpg", category: "Энергетика и Международные события" },
      { title: "Благодарность АО «Региональные электрические сети» и награда — ноутбук", issuer: "АО «Региональные электрические сети»", date: "02.04.2026", description: "Награжден председателем правления А. Аскаровым за стремление стать высококвалифицированным специалистом энергетики.", image: "/certificates/het-award.jpg", category: "Энергетика и Международные события" },
      { title: "Сертификат комплексной программы по ИИ и Machine Learning", issuer: "IT Park Uzbekistan, IT-Academy и Всемирный банк", date: "28.08.2026", description: "216 часов технической подготовки + 30 часов soft skills.", image: "/certificates/ai-ml-itpark.jpg", category: "ИИ и Дополнительные навыки" },
      { title: "Сертификат международной конференции Erasmus+ DEBSEUz", issuer: "НИУ «ТИИИМСХ»", date: "7–9 октября 2026 г.", description: "Участник итоговой конференции «Развитие программы бакалавриата по солнечной энергетике в Узбекистане».", image: "/certificates/erasmus-debseuz.jpg", category: "Энергетика и Международные события" },
      { title: "Сертификат международного хакатона Global HackAtom (Росатом)", issuer: "Росатом", date: "20–21 апреля 2026 г.", description: "Активный участник национального этапа в составе команды Edison Crew.", image: "/certificates/hackatom.jpg", category: "Энергетика и Международные события" },
      { title: "Сертификат International Physics Competition (IPhC 2026)", issuer: "Международное соревнование по физике", date: "16.11.2026", description: "Отборочный этап с особым отличием.", image: "/certificates/iphc.jpg", category: "Олимпиады и Наука" },
      { title: "Сертификат International Youth Math Challenge (IYMC 2026)", issuer: "Международная молодежная олимпиада по математике", date: "12.10.2026", description: "Отборочный этап с особым отличием.", image: "/certificates/iymc.jpg", category: "Олимпиады и Наука" },
      { title: "Сертификат Five Million AI Leaders", issuer: "Совместная инициатива ОАЭ и Узбекистана / Dubai Future Foundation", date: "21.10.2026", description: "Сертификат международной инициативы в области искусственного интеллекта.", image: "/certificates/five-million-ai.jpg", category: "ИИ и Дополнительные навыки" },
      { title: "Сертификат международной антологии SCIENCE & PROGRESS", issuer: "Amazon Books", date: "19.05.2026", description: "Автор публикации и участник церемонии презентации издания Amazon Books.", image: "/certificates/science-progress.jpg", category: "Энергетика и Международные события" },
      { title: "Сертификат международной недели инновационных идей «InnoWeek-2026»", issuer: "Министерство высшего образования, науки и инноваций", date: "29.10.2026", description: "Сертификат участника международной недели инновационных идей.", image: "/certificates/innoweek.jpg", category: "Энергетика и Международные события" },
      { title: "Университетская активность и интеллектуальные игры «Заковат»", issuer: "НИУ «ТИИИМСХ», Проректор Р. Чориев", date: "12.03.2026 – 26.04.2026", description: "Сертификат организатора викторины «Тафаккур хазинаси», диплом II степени «Самый креативный творец» и сертификат Ustoz AI.", image: "/certificates/tafakkur-zakovat.jpg", category: "Энергетика и Международные события" },
    ],
    skills: [
      { group: "Энергетика и Инженерия", items: ["Возобновляемые источники энергии", "Солнечные ФЭС", "Гидроэнергетика (ГАЭС)", "Теплотехника и тепловой баланс", "Электрические аппараты и сети", "Аудит энергоэффективности"] },
      { group: "Математика и Аналитика", items: ["Высшая математика", "Физика", "Разведочный анализ данных (EDA)", "Предиктивное моделирование", "Технико-экономические расчеты (Юнит-экономика)"] },
      { group: "Программирование и Инструменты", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "LangGraph", "RAG-системы", "Git/GitHub", "Three.js 3D-презентации"] },
    ],
  },
};
export const CV_URL = "/Ibrohim_Tohirjonov_CV.pdf";

export const profile = {
  name: "Ibrohim Tohirjonov",
  fullName: "Tohirjonov Ibrohim Dilshod o'g'li",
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
    "\"Toshkent irrigatsiya va qishloq xo'jaligini mexanizatsiyalash muhandislari instituti\" Milliy tadqiqot universiteti (\"TIQXMMI\" MTU) Energetika fakultetining 2-bosqich davlat granti talabasi (GPA 5.0 / 5.0). Asosiy ilmiy va amaliy qiziqishlari qayta tiklanuvchi energiya manbalari, quyosh energetikasi tizimlari, gidroenergetika (GAES) hamda issiqlik texnikasiga qaratilgan. Muhandislik hisob-kitoblari va energetika tizimlarini tahlil qilishda zamonaviy ma'lumotlar tahlili (Data Science) va sun'iy intellekt vositalaridan samarali foydalanadi.",
  stats: [
    { value: "5.0 / 5.0", label: "GPA" },
    { value: "2-bosqich", label: "Davlat granti" },
    { value: "14", label: "Sertifikat va mukofot" },
    { value: "3", label: "Ilmiy nashr" },
  ],
};

export const experience = [
  {
    title: "Energetika muhandisligi (Bakalavriat, 60710400)",
    org: "\"TIQXMMI\" Milliy tadqiqot universiteti",
    period: "2025 – Hozirgacha",
    points: [
      "Energetika fakulteti, 2-bosqich, 203-guruh talabasi (Davlat granti asosida).",
      "Barcha fanlar bo'yicha a'lo o'zlashtirish ko'rsatkichi (GPA: 5.0 / 5.0).",
      "O'zlashtirilayotgan asosiy yo'nalishlar: Qayta tiklanuvchi energiya manbalari, Issiqlik texnikasi va gidroenergetika, Elektr apparatlari va jihozlari, Issiqlik balansi va energiya samaradorligi.",
      "\"Hududiy Elektr Tarmoqlari\" AJ hamda \"O'zbekgidroenergo\" AJ rahbariyati bilan ochiq muloqotlar va sohaga oid ilmiy-amaliy seminarlarning faol ishtirokchisi.",
    ],
  },
  {
    title: "Data Science & AI Tadqiqotchi (Research Fellow)",
    org: "IT Park Uzbekistan",
    period: "2025 – Hozirgacha",
    points: [
      "Jahon banki va IT-Academy ko'magidagi milliy raqamli inklyuziya dasturini (216 soat texnik + 30 soat soft skills) tamomlagan.",
      "Muhandislik, biznes va logistika ma'lumotlarini tahlil qilish (EDA), prediktiv modellashtirish va hujjatlar bilan ishlovchi sun'iy intellekt yordamchilarini yaratish tajribasiga ega.",
      "\"Universitet tadbirkorlik ekotizimini rivojlantirish\" dasturida startap loyihalarning texnik-iqtisodiy asoslari (unit-ekonomika) bo'yicha ishlagan.",
    ],
  },
];

export const projectFilters = ["Barchasi", "RAG va Agentlar", "Fine-Tuning"] as const;

export const projects = [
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
];

export const publications = [
  {
    date: "2026-yil 18-aprel",
    kind: "Xalqaro ilmiy-amaliy konferensiya maqolasi",
    title: "Искусственный интеллект в обучении русскому языку: перспективы, методики и риски внедрения",
    detail:
      "UDK 811.161:004.8 — \"Raqamlashtirish sharoitida zamonaviy didaktik modellardan foydalanish\" xalqaro konferensiyasi to'plami, 183–186-betlar (hammualliflikda).",
  },
  {
    date: "2026-yil 9-iyun",
    kind: "Yosh olimlar va iqtidorli talabalar anjumani maqolasi",
    title: "Aniq integralning geometriya va fizika masalalarini yechishdagi amaliy tadbiqlari",
    detail:
      "\"Qishloq va suv xo'jaligining zamonaviy muammolari\" XXV anjumani to'plami, 1410–1414-betlar (\"TIQXMMI\" MTU).",
  },
  {
    date: "2026-yil aprel–may",
    kind: "Xalqaro ilmiy-ijodiy antologiya",
    title: "Abdulla Oripov — Millatning qalbidan chiqqan she'riyat nabirasi",
    detail:
      "Amazon Books tarmog'ida chop etilgan \"SCIENCE & PROGRESS (Ilm-fan va taraqqiyot)\" (ISBN-13: 979-8257126093) va \"Ertangi kun bunyodkorlari\" (3-son) xalqaro antologiyalarida nashr etilgan.",
  },
];

export const certFilters = [
  "Barchasi",
  "Energetika va Xalqaro tadbirlar",
  "Olimpiada va Fan",
  "AI va Qo'shimcha ko'nikmalar",
] as const;

export type Certificate = {
  title: string; issuer: string; date: string; description: string;
  image: string; category: Exclude<(typeof certFilters)[number], "Barchasi">;
};

const E = "Energetika va Xalqaro tadbirlar" as const;
const O = "Olimpiada va Fan" as const;
const A = "AI va Qo'shimcha ko'nikmalar" as const;

export const certifications: Certificate[] = [
  { title: "IELTS Academic — 6.0 ball (CEFR B2 daraja)", issuer: "British Council Uzbekistan", date: "2025-yil may",
    description: "Listening 6.5, Reading 6.5, Writing 6.0, Speaking 5.5.", image: "/certificates/ielts.jpg", category: O },
  { title: "Matematika fanidan Milliy sertifikat — B daraja (87.92%)", issuer: "Bilim va malakalarni baholash agentligi", date: "2025–2028",
    description: "B daraja, 87.92% (57.15 ball). Sertifikat amal qilish muddati: 2025–2028.", image: "/certificates/math-cert.jpg", category: O },
  { title: "Fizika fanidan olimpiada — Faxrli 3-o'rin", issuer: "Mirzo Ulug'bek nomidagi O'zbekiston Milliy universiteti (O'zMU)", date: "Toshkent shahar bosqichi",
    description: "Fizika fanidan o'tkazilgan olimpiadaning Toshkent shahar bosqichida faxrli 3-o'rin.", image: "/certificates/nuuz-physics.jpg", category: O },
  { title: "\"TIQXMMI\" MTU Energetika fakulteti Dekani Tashakkurnomasi", issuer: "\"TIQXMMI\" MTU, Fakultet dekani D. Qodirov", date: "2026-yil",
    description: "A'lo o'qishi, namunali tartib-intizomi hamda fakultet va universitet miqyosidagi tadbirlarda faol ishtiroki uchun ota-onasiga berilgan minnatdorchilik tashakkurnomasi.", image: "/certificates/dekan-tashakkurnoma.jpg", category: E },
  { title: "\"Hududiy Elektr Tarmoqlari\" AJ Tashakkurnomasi va Noutbuk mukofoti", issuer: "\"Hududiy Elektr Tarmoqlari\" AJ", date: "02.04.2026",
    description: "Boshqaruv raisi A. Askarov tomonidan mamlakat energetika sohasi uchun yuqori malakali kadr bo'lish yo'lidagi mehnati va namunali xulqi uchun taqdirlangan.", image: "/certificates/het-award.jpg", category: E },
  { title: "AI va Machine Learning kompleks dasturi sertifikati", issuer: "IT Park Uzbekistan, IT-Academy va Jahon banki", date: "28.08.2026",
    description: "216 soat texnik tayyorgarlik + 30 soat soft skills.", image: "/certificates/ai-ml-itpark.jpg", category: A },
  { title: "Erasmus+ DEBSEUz xalqaro konferensiyasi sertifikati", issuer: "\"TIQXMMI\" MTU", date: "7–9 oktyabr, 2026",
    description: "\"O'zbekistonda quyosh energetikasi bo'yicha bakalavriat dasturini rivojlantirish\" yakuniy konferensiyasi ishtirokchisi.", image: "/certificates/erasmus-debseuz.jpg", category: E },
  { title: "Global HackAtom (Rosatom) xalqaro xakatoni sertifikati", issuer: "Rosatom", date: "20–21 aprel, 2026",
    description: "Edison Crew jamoasi tarkibida milliy bosqich faol ishtirokchisi.", image: "/certificates/hackatom.jpg", category: E },
  { title: "International Physics Competition (IPhC 2026) sertifikati", issuer: "Xalqaro fizika musobaqasi", date: "16.11.2026",
    description: "Saralash bosqichi, maxsus e'tirof bilan.", image: "/certificates/iphc.jpg", category: O },
  { title: "International Youth Math Challenge (IYMC 2026) sertifikati", issuer: "Xalqaro yoshlar matematika olimpiadasi", date: "12.10.2026",
    description: "Saralash bosqichi, maxsus e'tirof bilan.", image: "/certificates/iymc.jpg", category: O },
  { title: "Five Million AI Leaders sertifikati", issuer: "BAA va O'zbekiston qo'shma tashabbusi / Dubai Future Foundation", date: "21.10.2026",
    description: "Sun'iy intellekt bo'yicha xalqaro tashabbus sertifikati.", image: "/certificates/five-million-ai.jpg", category: A },
  { title: "SCIENCE & PROGRESS xalqaro antologiyasi sertifikati", issuer: "Amazon Books", date: "19.05.2026",
    description: "Amazon Books nashri va taqdimot marosimi ishtirokchisi.", image: "/certificates/science-progress.jpg", category: E },
  { title: "\"InnoWeek-2026\" xalqaro innovatsion g'oyalar haftaligi sertifikati", issuer: "Oliy ta'lim, fan va innovatsiyalar vazirligi", date: "29.10.2026",
    description: "Xalqaro innovatsion g'oyalar haftaligi ishtirokchisi sertifikati.", image: "/certificates/innoweek.jpg", category: E },
  { title: "Universitet tashabbuskorligi va Zakovat viktorinalari", issuer: "\"TIQXMMI\" MTU, Prorektor R. Choriyev", date: "12.03.2026 – 26.04.2026",
    description: "\"Tafakkur xazinasi\" viktorinasi tashkilotchisi sertifikati (12.03.2026), \"Eng kreativ ijodkor\" II darajali diplomi (26.04.2026) va Ustoz AI sertifikati.", image: "/certificates/tafakkur-zakovat.jpg", category: E },
];

export const skills = [
  { group: "Energetika va Muhandislik", items: ["Qayta tiklanuvchi energiya manbalari", "Quyosh PV tizimlari", "Gidroenergetika (GAES)", "Issiqlik texnikasi va issiqlik balansi", "Elektr apparatlari va tarmoqlari", "Energiya samaradorligi auditi"] },
  { group: "Matematika va Tahlil", items: ["Oliy matematika", "Fizika", "Ma'lumotlar tahlili (EDA)", "Prediktiv modellashtirish", "Texnik-iqtisodiy hisob-kitoblar (Unit-ekonomika)"] },
  { group: "Dasturlash va Zamonaviy Vositalar", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "LangGraph", "RAG tizimlari", "Git/GitHub", "Three.js 3D prezentatsiyalar"] },
];

export const navLinks = [
  { href: "#haqida", label: "Men haqimda" },
  { href: "#loyihalar", label: "Loyihalar" },
  { href: "#talim", label: "Ta'lim va Faoliyat" },
  { href: "#maqolalar", label: "Ilmiy maqolalar" },
  { href: "#sertifikatlar", label: "Sertifikatlar" },
  { href: "#aloqa", label: "Bog'lanish" },
];
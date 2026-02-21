export type GradeLevel = "primary" | "middle" | "high";

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  grades: number[];
}

export interface Unit {
  id: string;
  subjectId: string;
  title: string;
  order: number;
  isLocked: boolean;
}

export interface TopicSlide {
  id: string;
  unitId: string;
  title: string;
  content: string;
  order: number;
}

export interface Question {
  id: string;
  unitId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const getGradeLevel = (grade: number): GradeLevel => {
  if (grade <= 4) return "primary";
  if (grade <= 8) return "middle";
  return "high";
};

export const getSubjectsForGrade = (grade: number): Subject[] => {
  return subjects.filter((s) => s.grades.includes(grade));
};

export const subjects: Subject[] = [
  {
    id: "turkish",
    name: "Turkce",
    color: "subjectTurkish",
    icon: "book-open",
    grades: [1, 2, 3, 4, 5, 6, 7, 8],
  },
  {
    id: "math",
    name: "Matematik",
    color: "subjectMath",
    icon: "percent",
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: "life",
    name: "Hayat Bilgisi",
    color: "subjectLife",
    icon: "sun",
    grades: [1, 2, 3],
  },
  {
    id: "science",
    name: "Fen Bilimleri",
    color: "subjectScience",
    icon: "zap",
    grades: [3, 4, 5, 6, 7, 8],
  },
  {
    id: "social",
    name: "Sosyal Bilgiler",
    color: "subjectSocial",
    icon: "globe",
    grades: [4, 5, 6, 7],
  },
  {
    id: "english",
    name: "Ingilizce",
    color: "subjectEnglish",
    icon: "message-circle",
    grades: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: "physics",
    name: "Fizik",
    color: "subjectPhysics",
    icon: "activity",
    grades: [9, 10, 11, 12],
  },
  {
    id: "chemistry",
    name: "Kimya",
    color: "subjectChemistry",
    icon: "droplet",
    grades: [9, 10, 11, 12],
  },
  {
    id: "biology",
    name: "Biyoloji",
    color: "subjectBiology",
    icon: "heart",
    grades: [9, 10, 11, 12],
  },
  {
    id: "literature",
    name: "Turk Dili ve Edebiyati",
    color: "subjectLiterature",
    icon: "feather",
    grades: [9, 10, 11, 12],
  },
];

export const getUnitsForSubject = (subjectId: string, grade: number): Unit[] => {
  const key = `${subjectId}_${grade}`;
  const unitData = sampleUnits[key] || sampleUnits[subjectId];
  if (!unitData) return [];
  return unitData.map((unit, index) => ({
    ...unit,
    isLocked: index > 0,
  }));
};

const sampleUnits: Record<string, Unit[]> = {
  math: [
    { id: "math-1", subjectId: "math", title: "Sayilar ve Basamak Degeri", order: 1, isLocked: false },
    { id: "math-2", subjectId: "math", title: "Toplama Islemi", order: 2, isLocked: true },
    { id: "math-3", subjectId: "math", title: "Cikarma Islemi", order: 3, isLocked: true },
    { id: "math-4", subjectId: "math", title: "Carpma Islemi", order: 4, isLocked: true },
    { id: "math-5", subjectId: "math", title: "Bolme Islemi", order: 5, isLocked: true },
  ],
  turkish: [
    { id: "turkish-1", subjectId: "turkish", title: "Sesli Harfler", order: 1, isLocked: false },
    { id: "turkish-2", subjectId: "turkish", title: "Sessiz Harfler", order: 2, isLocked: true },
    { id: "turkish-3", subjectId: "turkish", title: "Hece Bilgisi", order: 3, isLocked: true },
    { id: "turkish-4", subjectId: "turkish", title: "Kelime Olusturma", order: 4, isLocked: true },
    { id: "turkish-5", subjectId: "turkish", title: "Cumle Kurma", order: 5, isLocked: true },
  ],
  science: [
    { id: "science-1", subjectId: "science", title: "Canlilar Dunyasi", order: 1, isLocked: false },
    { id: "science-2", subjectId: "science", title: "Madde ve Degisim", order: 2, isLocked: true },
    { id: "science-3", subjectId: "science", title: "Kuvvet ve Hareket", order: 3, isLocked: true },
    { id: "science-4", subjectId: "science", title: "Isik ve Ses", order: 4, isLocked: true },
    { id: "science-5", subjectId: "science", title: "Dunyamiz ve Uzay", order: 5, isLocked: true },
  ],
  life: [
    { id: "life-1", subjectId: "life", title: "Okulumuz", order: 1, isLocked: false },
    { id: "life-2", subjectId: "life", title: "Ailemiz", order: 2, isLocked: true },
    { id: "life-3", subjectId: "life", title: "Saglikli Yasam", order: 3, isLocked: true },
    { id: "life-4", subjectId: "life", title: "Doga ve Cevre", order: 4, isLocked: true },
    { id: "life-5", subjectId: "life", title: "Guvenli Yasam", order: 5, isLocked: true },
  ],
  social: [
    { id: "social-1", subjectId: "social", title: "Birey ve Toplum", order: 1, isLocked: false },
    { id: "social-2", subjectId: "social", title: "Kultur ve Miras", order: 2, isLocked: true },
    { id: "social-3", subjectId: "social", title: "Insanlar ve Yonetim", order: 3, isLocked: true },
    { id: "social-4", subjectId: "social", title: "Uretim ve Tuketim", order: 4, isLocked: true },
    { id: "social-5", subjectId: "social", title: "Kuresel Baglantilar", order: 5, isLocked: true },
  ],
  english: [
    { id: "english-1", subjectId: "english", title: "Greetings", order: 1, isLocked: false },
    { id: "english-2", subjectId: "english", title: "Numbers", order: 2, isLocked: true },
    { id: "english-3", subjectId: "english", title: "Colors", order: 3, isLocked: true },
    { id: "english-4", subjectId: "english", title: "Family", order: 4, isLocked: true },
    { id: "english-5", subjectId: "english", title: "Animals", order: 5, isLocked: true },
  ],
  physics: [
    { id: "physics-1", subjectId: "physics", title: "Fizik Bilimine Giris", order: 1, isLocked: false },
    { id: "physics-2", subjectId: "physics", title: "Madde ve Ozellikleri", order: 2, isLocked: true },
    { id: "physics-3", subjectId: "physics", title: "Hareket ve Kuvvet", order: 3, isLocked: true },
    { id: "physics-4", subjectId: "physics", title: "Enerji", order: 4, isLocked: true },
    { id: "physics-5", subjectId: "physics", title: "Isi ve Sicaklik", order: 5, isLocked: true },
  ],
  chemistry: [
    { id: "chemistry-1", subjectId: "chemistry", title: "Kimya Bilimi", order: 1, isLocked: false },
    { id: "chemistry-2", subjectId: "chemistry", title: "Atom ve Yapisi", order: 2, isLocked: true },
    { id: "chemistry-3", subjectId: "chemistry", title: "Periyodik Tablo", order: 3, isLocked: true },
    { id: "chemistry-4", subjectId: "chemistry", title: "Kimyasal Turler", order: 4, isLocked: true },
    { id: "chemistry-5", subjectId: "chemistry", title: "Mol Kavrami", order: 5, isLocked: true },
  ],
  biology: [
    { id: "biology-1", subjectId: "biology", title: "Yasam Bilimi", order: 1, isLocked: false },
    { id: "biology-2", subjectId: "biology", title: "Hucre", order: 2, isLocked: true },
    { id: "biology-3", subjectId: "biology", title: "Canlilarin Siniflandirilmasi", order: 3, isLocked: true },
    { id: "biology-4", subjectId: "biology", title: "Ekosistem", order: 4, isLocked: true },
    { id: "biology-5", subjectId: "biology", title: "Insan Vucudu", order: 5, isLocked: true },
  ],
  literature: [
    { id: "literature-1", subjectId: "literature", title: "Edebiyata Giris", order: 1, isLocked: false },
    { id: "literature-2", subjectId: "literature", title: "Siir Turleri", order: 2, isLocked: true },
    { id: "literature-3", subjectId: "literature", title: "Hikaye ve Roman", order: 3, isLocked: true },
    { id: "literature-4", subjectId: "literature", title: "Tiyatro", order: 4, isLocked: true },
    { id: "literature-5", subjectId: "literature", title: "Deneme ve Makale", order: 5, isLocked: true },
  ],
};

export const getTopicSlidesForUnit = (unitId: string): TopicSlide[] => {
  const slides = sampleTopicSlides[unitId];
  return slides || [];
};

const sampleTopicSlides: Record<string, TopicSlide[]> = {
  "math-1": [
    {
      id: "slide-1",
      unitId: "math-1",
      title: "Sayilar Nedir?",
      content: "Sayilar, miktar ve sirayi ifade etmek icin kullandigimiz sembollerdir. Gunluk hayatimizda her yerde sayilari kullaniriz: yasimizi soylerken, para sayarken, telefon numarasi verirken...",
      order: 1,
    },
    {
      id: "slide-2",
      unitId: "math-1",
      title: "Dogal Sayilar",
      content: "0, 1, 2, 3, 4, 5... seklinde devam eden sayilara dogal sayilar denir. Saymaya 0'dan baslariz ve birer birer artar.",
      order: 2,
    },
    {
      id: "slide-3",
      unitId: "math-1",
      title: "Birler Basamagi",
      content: "Her sayinin en sagindaki rakam birler basamagindadir. Ornegin 25 sayisinda 5 birler basamagindadir.",
      order: 3,
    },
    {
      id: "slide-4",
      unitId: "math-1",
      title: "Onlar Basamagi",
      content: "Iki basamakli bir sayinin solundaki rakam onlar basamagindadir. Ornegin 25 sayisinda 2 onlar basamagindadir ve degeri 20'dir.",
      order: 4,
    },
    {
      id: "slide-5",
      unitId: "math-1",
      title: "Basamak Degeri",
      content: "Bir rakamin basamak degeri, o rakamin bulundugu basamaga gore belirlenir. 35 sayisinda: 3'un degeri 30, 5'in degeri 5'tir. 30 + 5 = 35",
      order: 5,
    },
  ],
  "turkish-1": [
    {
      id: "turkish-slide-1",
      unitId: "turkish-1",
      title: "Sesli Harfler Nedir?",
      content: "Sesli harfler, agzimizi acarak soyledigimiz harflerdir. Turkce'de 8 tane sesli harf vardir.",
      order: 1,
    },
    {
      id: "turkish-slide-2",
      unitId: "turkish-1",
      title: "Kalin Sesli Harfler",
      content: "A, I, O, U harfleri kalin sesli harflerdir. Bu harfleri soylerken dilimiz agzimizin gerisinde kalir.",
      order: 2,
    },
    {
      id: "turkish-slide-3",
      unitId: "turkish-1",
      title: "Ince Sesli Harfler",
      content: "E, I, O, U harfleri ince sesli harflerdir. Bu harfleri soylerken dilimiz agzimizin onune gelir.",
      order: 3,
    },
    {
      id: "turkish-slide-4",
      unitId: "turkish-1",
      title: "Duz ve Yuvarlak Sesli Harfler",
      content: "A, E, I, I duz sesli harflerdir. O, O, U, U ise yuvarlak sesli harflerdir. Dudaklarimizin sekline gore ayrilirlar.",
      order: 4,
    },
    {
      id: "turkish-slide-5",
      unitId: "turkish-1",
      title: "Sesli Harflerin Onemi",
      content: "Her hecede en az bir sesli harf bulunur. Sesli harfler kelimelerin okunusunu belirler ve Turkce'nin ses uyumunu saglar.",
      order: 5,
    },
  ],
  "science-1": [
    {
      id: "science-slide-1",
      unitId: "science-1",
      title: "Canlilar Nedir?",
      content: "Canlilar, yasam belirtileri gosteren varliklardir. Beslenme, buyume, solunum, hareket, uyarilara tepki ve ureme gibi ozellikleri vardir.",
      order: 1,
    },
    {
      id: "science-slide-2",
      unitId: "science-1",
      title: "Bitkiler",
      content: "Bitkiler kendi besinlerini uretebilen canlilardir. Gunes isigi, su ve karbondioksit kullanarak fotosentez yaparlar.",
      order: 2,
    },
    {
      id: "science-slide-3",
      unitId: "science-1",
      title: "Hayvanlar",
      content: "Hayvanlar besinlerini disaridan alan canlilardir. Otcullar bitki, etciller et, hem etcil hem otcullar ise her ikisini de yer.",
      order: 3,
    },
    {
      id: "science-slide-4",
      unitId: "science-1",
      title: "Insanlar",
      content: "Insanlar da canlidir. Diger canlilardan farkli olarak dusunme, konusma ve arac yapma yeteneklerine sahiptir.",
      order: 4,
    },
    {
      id: "science-slide-5",
      unitId: "science-1",
      title: "Canli ve Cansiz",
      content: "Tas, su, hava gibi varliklar cansizdir. Yasam belirtileri gostermezler ama canlilarin yasamasi icin gereklidirler.",
      order: 5,
    },
  ],
  "life-1": [
    {
      id: "life-slide-1",
      unitId: "life-1",
      title: "Okulumuz",
      content: "Okul, ogrendigimiz ve arkadaslarimizla vakit gecirdigimiz ozel bir yerdir. Burada okumayi, yazmayi ve bircok yeni sey ogreniriz.",
      order: 1,
    },
    {
      id: "life-slide-2",
      unitId: "life-1",
      title: "Sinifimiz",
      content: "Sinifimizda siralar, masa, tahta ve ogretmen masasi bulunur. Her ogrencinin oturdugu bir yeri vardir.",
      order: 2,
    },
    {
      id: "life-slide-3",
      unitId: "life-1",
      title: "Ogretmenimiz",
      content: "Ogretmenimiz bize yeni seyler ogretir, sorularimizi yanitlar ve bize yol gosterir. Ona saygi duyariz.",
      order: 3,
    },
    {
      id: "life-slide-4",
      unitId: "life-1",
      title: "Arkadaslarimiz",
      content: "Okulda bircok arkadasimiz var. Birlikte oynar, ogrenir ve paylasariz. Iyi arkadaslar birbirine yardim eder.",
      order: 4,
    },
    {
      id: "life-slide-5",
      unitId: "life-1",
      title: "Okul Kurallari",
      content: "Okulda kurallara uyariz: zamaninda gelir, sessiz olur, siramizi bekler ve esyalarimiza dikkat ederiz.",
      order: 5,
    },
  ],
};

export const getQuestionsForUnit = (unitId: string): Question[] => {
  const questions = sampleQuestions[unitId];
  return questions || [];
};

const sampleQuestions: Record<string, Question[]> = {
  "math-1": [
    {
      id: "q1",
      unitId: "math-1",
      question: "47 sayisinda 4 rakaminin basamak degeri kactir?",
      options: ["4", "7", "40", "47"],
      correctIndex: 2,
      explanation: "4 rakami onlar basamaginda oldugu icin degeri 40'tir.",
    },
    {
      id: "q2",
      unitId: "math-1",
      question: "Hangi sayi 3 onluk ve 5 birlikten olusur?",
      options: ["53", "35", "8", "305"],
      correctIndex: 1,
      explanation: "3 onluk = 30, 5 birlik = 5. Toplami 35'tir.",
    },
    {
      id: "q3",
      unitId: "math-1",
      question: "89 sayisinin birler basamagindaki rakam hangisidir?",
      options: ["8", "9", "89", "17"],
      correctIndex: 1,
      explanation: "Birler basamagi en sagdaki rakamdur, yani 9.",
    },
    {
      id: "q4",
      unitId: "math-1",
      question: "6 onluk kac eder?",
      options: ["6", "16", "60", "66"],
      correctIndex: 2,
      explanation: "6 onluk = 6 x 10 = 60",
    },
    {
      id: "q5",
      unitId: "math-1",
      question: "72 sayisi kac onluk ve kac birlikten olusur?",
      options: ["7 onluk 2 birlik", "2 onluk 7 birlik", "72 birlik", "27 onluk"],
      correctIndex: 0,
      explanation: "72 = 70 + 2 = 7 onluk + 2 birlik",
    },
    {
      id: "q6",
      unitId: "math-1",
      question: "Asagidakilerden hangisi dogal sayi degildir?",
      options: ["0", "5", "-3", "100"],
      correctIndex: 2,
      explanation: "Negatif sayilar dogal sayi degildir. Dogal sayilar 0'dan baslar.",
    },
    {
      id: "q7",
      unitId: "math-1",
      question: "56 sayisinda 5 ile 6'nin basamak degerleri toplami kactir?",
      options: ["11", "56", "65", "506"],
      correctIndex: 1,
      explanation: "5'in degeri 50, 6'nin degeri 6. Toplam = 50 + 6 = 56",
    },
    {
      id: "q8",
      unitId: "math-1",
      question: "En kucuk iki basamakli dogal sayi hangisidir?",
      options: ["0", "1", "10", "11"],
      correctIndex: 2,
      explanation: "En kucuk iki basamakli sayi 10'dur.",
    },
    {
      id: "q9",
      unitId: "math-1",
      question: "4 birlik + 3 onluk = ?",
      options: ["7", "34", "43", "304"],
      correctIndex: 1,
      explanation: "3 onluk = 30, 4 birlik = 4. Toplam = 30 + 4 = 34",
    },
    {
      id: "q10",
      unitId: "math-1",
      question: "99 sayisindan sonra gelen sayi hangisidir?",
      options: ["98", "100", "999", "90"],
      correctIndex: 1,
      explanation: "99'dan sonra 100 gelir. Bu ilk uc basamakli dogal sayidir.",
    },
  ],
  "turkish-1": [
    {
      id: "turkish-q1",
      unitId: "turkish-1",
      question: "Asagidakilerden hangisi sesli harftir?",
      options: ["B", "K", "A", "M"],
      correctIndex: 2,
      explanation: "A sesli bir harftir. B, K, M sessiz harflerdir.",
    },
    {
      id: "turkish-q2",
      unitId: "turkish-1",
      question: "Turkce'de kac tane sesli harf vardir?",
      options: ["5", "8", "21", "29"],
      correctIndex: 1,
      explanation: "Turkce'de 8 sesli harf vardir: A, E, I, I, O, O, U, U",
    },
    {
      id: "turkish-q3",
      unitId: "turkish-1",
      question: "Hangisi kalin sesli harftir?",
      options: ["E", "I", "O", "U"],
      correctIndex: 2,
      explanation: "O kalin sesli harftir. Kalin sesli harfler: A, I, O, U",
    },
    {
      id: "turkish-q4",
      unitId: "turkish-1",
      question: "Hangisi ince sesli harftir?",
      options: ["A", "I", "O", "U"],
      correctIndex: 2,
      explanation: "O ince sesli harftir. Ince sesli harfler: E, I, O, U",
    },
    {
      id: "turkish-q5",
      unitId: "turkish-1",
      question: "'Kitap' kelimesinde kac sesli harf var?",
      options: ["1", "2", "3", "4"],
      correctIndex: 1,
      explanation: "Kitap kelimesinde 'i' ve 'a' olmak uzere 2 sesli harf var.",
    },
  ],
  "science-1": [
    {
      id: "science-q1",
      unitId: "science-1",
      question: "Asagidakilerden hangisi canlidir?",
      options: ["Tas", "Su", "Agac", "Hava"],
      correctIndex: 2,
      explanation: "Agac bir canlidir. Buyur, beslenir ve urer.",
    },
    {
      id: "science-q2",
      unitId: "science-1",
      question: "Bitkiler besinlerini nasil uretir?",
      options: ["Yemek yiyerek", "Fotosentez yaparak", "Hayvan yiyerek", "Bekleyerek"],
      correctIndex: 1,
      explanation: "Bitkiler fotosentez yaparak kendi besinlerini uretir.",
    },
    {
      id: "science-q3",
      unitId: "science-1",
      question: "Hangisi canlilarin ortak ozelligi degildir?",
      options: ["Beslenmek", "Buyumek", "Ucmak", "Solunum yapmak"],
      correctIndex: 2,
      explanation: "Her canli ucamaz. Ama her canli beslenir, buyur ve solunum yapar.",
    },
    {
      id: "science-q4",
      unitId: "science-1",
      question: "Otcul hayvanlar ne yer?",
      options: ["Et", "Bitki", "Tas", "Su"],
      correctIndex: 1,
      explanation: "Otcul hayvanlar bitki yerler.",
    },
    {
      id: "science-q5",
      unitId: "science-1",
      question: "Hangisi cansiz varliktir?",
      options: ["Kus", "Cicek", "Balik", "Tas"],
      correctIndex: 3,
      explanation: "Tas cansiz bir varliktir. Yasam belirtileri gostermez.",
    },
  ],
  "life-1": [
    {
      id: "life-q1",
      unitId: "life-1",
      question: "Okulda neler ogreniriz?",
      options: ["Sadece oyun", "Okuma ve yazma", "Sadece yemek", "Hicbir sey"],
      correctIndex: 1,
      explanation: "Okulda okuma, yazma ve bircok yeni sey ogreniriz.",
    },
    {
      id: "life-q2",
      unitId: "life-1",
      question: "Sinifta kimden ogreniriz?",
      options: ["Ogretmenden", "Masadan", "Tahtadan", "Pencereden"],
      correctIndex: 0,
      explanation: "Sinifta ogretmenimizden ogreniriz.",
    },
    {
      id: "life-q3",
      unitId: "life-1",
      question: "Iyi bir arkadas ne yapar?",
      options: ["Kavga eder", "Yardim eder", "Esyalari alir", "Bagirir"],
      correctIndex: 1,
      explanation: "Iyi arkadaslar birbirine yardim eder.",
    },
    {
      id: "life-q4",
      unitId: "life-1",
      question: "Okula nasil gelmeliyiz?",
      options: ["Gec", "Zamaninda", "Erken degil", "Aksam"],
      correctIndex: 1,
      explanation: "Okula zamaninda gelmeliyiz.",
    },
    {
      id: "life-q5",
      unitId: "life-1",
      question: "Sinifta ne yapmaliyiz?",
      options: ["Bagirmaliyiz", "Sessiz olmaliyiz", "Kosmaliyiz", "Uyumaliyiz"],
      correctIndex: 1,
      explanation: "Sinifta sessiz olmali ve derse dikkat etmeliyiz.",
    },
  ],
};

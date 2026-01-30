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

export interface UserProgress {
  oderId: string;
  oderId: string;
  oderId: string;
  userId: string;
  grade: number;
  completedUnits: string[];
  currentUnit: string | null;
  xp: number;
  streak: number;
  lastActiveDate: string;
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
    name: "Türkçe",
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
    name: "İngilizce",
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
    name: "Türk Dili ve Edebiyatı",
    color: "subjectLiterature",
    icon: "feather",
    grades: [9, 10, 11, 12],
  },
];

export const getUnitsForSubject = (subjectId: string, grade: number): Unit[] => {
  const unitData = sampleUnits[subjectId];
  if (!unitData) return [];
  return unitData.map((unit, index) => ({
    ...unit,
    isLocked: index > 0,
  }));
};

const sampleUnits: Record<string, Unit[]> = {
  math: [
    { id: "math-1", subjectId: "math", title: "Sayılar ve Basamak Değeri", order: 1, isLocked: false },
    { id: "math-2", subjectId: "math", title: "Toplama İşlemi", order: 2, isLocked: true },
    { id: "math-3", subjectId: "math", title: "Çıkarma İşlemi", order: 3, isLocked: true },
    { id: "math-4", subjectId: "math", title: "Çarpma İşlemi", order: 4, isLocked: true },
    { id: "math-5", subjectId: "math", title: "Bölme İşlemi", order: 5, isLocked: true },
  ],
  turkish: [
    { id: "turkish-1", subjectId: "turkish", title: "Sesli Harfler", order: 1, isLocked: false },
    { id: "turkish-2", subjectId: "turkish", title: "Sessiz Harfler", order: 2, isLocked: true },
    { id: "turkish-3", subjectId: "turkish", title: "Hece Bilgisi", order: 3, isLocked: true },
    { id: "turkish-4", subjectId: "turkish", title: "Kelime Oluşturma", order: 4, isLocked: true },
    { id: "turkish-5", subjectId: "turkish", title: "Cümle Kurma", order: 5, isLocked: true },
  ],
  science: [
    { id: "science-1", subjectId: "science", title: "Canlılar Dünyası", order: 1, isLocked: false },
    { id: "science-2", subjectId: "science", title: "Madde ve Değişim", order: 2, isLocked: true },
    { id: "science-3", subjectId: "science", title: "Kuvvet ve Hareket", order: 3, isLocked: true },
    { id: "science-4", subjectId: "science", title: "Işık ve Ses", order: 4, isLocked: true },
    { id: "science-5", subjectId: "science", title: "Dünyamız ve Uzay", order: 5, isLocked: true },
  ],
  life: [
    { id: "life-1", subjectId: "life", title: "Okulumuz", order: 1, isLocked: false },
    { id: "life-2", subjectId: "life", title: "Ailemiz", order: 2, isLocked: true },
    { id: "life-3", subjectId: "life", title: "Sağlıklı Yaşam", order: 3, isLocked: true },
    { id: "life-4", subjectId: "life", title: "Doğa ve Çevre", order: 4, isLocked: true },
    { id: "life-5", subjectId: "life", title: "Güvenli Yaşam", order: 5, isLocked: true },
  ],
  social: [
    { id: "social-1", subjectId: "social", title: "Birey ve Toplum", order: 1, isLocked: false },
    { id: "social-2", subjectId: "social", title: "Kültür ve Miras", order: 2, isLocked: true },
    { id: "social-3", subjectId: "social", title: "İnsanlar ve Yönetim", order: 3, isLocked: true },
    { id: "social-4", subjectId: "social", title: "Üretim ve Tüketim", order: 4, isLocked: true },
    { id: "social-5", subjectId: "social", title: "Küresel Bağlantılar", order: 5, isLocked: true },
  ],
  english: [
    { id: "english-1", subjectId: "english", title: "Greetings", order: 1, isLocked: false },
    { id: "english-2", subjectId: "english", title: "Numbers", order: 2, isLocked: true },
    { id: "english-3", subjectId: "english", title: "Colors", order: 3, isLocked: true },
    { id: "english-4", subjectId: "english", title: "Family", order: 4, isLocked: true },
    { id: "english-5", subjectId: "english", title: "Animals", order: 5, isLocked: true },
  ],
  physics: [
    { id: "physics-1", subjectId: "physics", title: "Fizik Bilimine Giriş", order: 1, isLocked: false },
    { id: "physics-2", subjectId: "physics", title: "Madde ve Özellikleri", order: 2, isLocked: true },
    { id: "physics-3", subjectId: "physics", title: "Hareket ve Kuvvet", order: 3, isLocked: true },
    { id: "physics-4", subjectId: "physics", title: "Enerji", order: 4, isLocked: true },
    { id: "physics-5", subjectId: "physics", title: "Isı ve Sıcaklık", order: 5, isLocked: true },
  ],
  chemistry: [
    { id: "chemistry-1", subjectId: "chemistry", title: "Kimya Bilimi", order: 1, isLocked: false },
    { id: "chemistry-2", subjectId: "chemistry", title: "Atom ve Yapısı", order: 2, isLocked: true },
    { id: "chemistry-3", subjectId: "chemistry", title: "Periyodik Tablo", order: 3, isLocked: true },
    { id: "chemistry-4", subjectId: "chemistry", title: "Kimyasal Türler", order: 4, isLocked: true },
    { id: "chemistry-5", subjectId: "chemistry", title: "Mol Kavramı", order: 5, isLocked: true },
  ],
  biology: [
    { id: "biology-1", subjectId: "biology", title: "Yaşam Bilimi", order: 1, isLocked: false },
    { id: "biology-2", subjectId: "biology", title: "Hücre", order: 2, isLocked: true },
    { id: "biology-3", subjectId: "biology", title: "Canlıların Sınıflandırılması", order: 3, isLocked: true },
    { id: "biology-4", subjectId: "biology", title: "Ekosistem", order: 4, isLocked: true },
    { id: "biology-5", subjectId: "biology", title: "İnsan Vücudu", order: 5, isLocked: true },
  ],
  literature: [
    { id: "literature-1", subjectId: "literature", title: "Edebiyata Giriş", order: 1, isLocked: false },
    { id: "literature-2", subjectId: "literature", title: "Şiir Türleri", order: 2, isLocked: true },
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
      title: "Sayılar Nedir?",
      content: "Sayılar, miktar ve sırayı ifade etmek için kullandığımız sembollerdir. Günlük hayatımızda her yerde sayıları kullanırız: yaşımızı söylerken, para sayarken, telefon numarası verirken...",
      order: 1,
    },
    {
      id: "slide-2",
      unitId: "math-1",
      title: "Doğal Sayılar",
      content: "0, 1, 2, 3, 4, 5... şeklinde devam eden sayılara doğal sayılar denir. Saymaya 0'dan başlarız ve birer birer artar.",
      order: 2,
    },
    {
      id: "slide-3",
      unitId: "math-1",
      title: "Birler Basamağı",
      content: "Her sayının en sağındaki rakam birler basamağındadır. Örneğin 25 sayısında 5 birler basamağındadır.",
      order: 3,
    },
    {
      id: "slide-4",
      unitId: "math-1",
      title: "Onlar Basamağı",
      content: "İki basamaklı bir sayının solundaki rakam onlar basamağındadır. Örneğin 25 sayısında 2 onlar basamağındadır ve değeri 20'dir.",
      order: 4,
    },
    {
      id: "slide-5",
      unitId: "math-1",
      title: "Basamak Değeri",
      content: "Bir rakamın basamak değeri, o rakamın bulunduğu basamağa göre belirlenir. 35 sayısında: 3'ün değeri 30, 5'in değeri 5'tir. 30 + 5 = 35",
      order: 5,
    },
  ],
  "turkish-1": [
    {
      id: "turkish-slide-1",
      unitId: "turkish-1",
      title: "Sesli Harfler Nedir?",
      content: "Sesli harfler, ağzımızı açarak söylediğimiz harflerdir. Türkçe'de 8 tane sesli harf vardır.",
      order: 1,
    },
    {
      id: "turkish-slide-2",
      unitId: "turkish-1",
      title: "Kalın Sesli Harfler",
      content: "A, I, O, U harfleri kalın sesli harflerdir. Bu harfleri söylerken dilimiz ağzımızın gerisinde kalır.",
      order: 2,
    },
    {
      id: "turkish-slide-3",
      unitId: "turkish-1",
      title: "İnce Sesli Harfler",
      content: "E, İ, Ö, Ü harfleri ince sesli harflerdir. Bu harfleri söylerken dilimiz ağzımızın önüne gelir.",
      order: 3,
    },
    {
      id: "turkish-slide-4",
      unitId: "turkish-1",
      title: "Düz ve Yuvarlak Sesli Harfler",
      content: "A, E, I, İ düz sesli harflerdir. O, Ö, U, Ü ise yuvarlak sesli harflerdir. Dudaklarımızın şekline göre ayrılırlar.",
      order: 4,
    },
    {
      id: "turkish-slide-5",
      unitId: "turkish-1",
      title: "Sesli Harflerin Önemi",
      content: "Her hecede en az bir sesli harf bulunur. Sesli harfler kelimelerin okunuşunu belirler ve Türkçe'nin ses uyumunu sağlar.",
      order: 5,
    },
  ],
  "science-1": [
    {
      id: "science-slide-1",
      unitId: "science-1",
      title: "Canlılar Nedir?",
      content: "Canlılar, yaşam belirtileri gösteren varlıklardır. Beslenme, büyüme, solunum, hareket, uyarılara tepki ve üreme gibi özellikleri vardır.",
      order: 1,
    },
    {
      id: "science-slide-2",
      unitId: "science-1",
      title: "Bitkiler",
      content: "Bitkiler kendi besinlerini üretebilen canlılardır. Güneş ışığı, su ve karbondioksit kullanarak fotosentez yaparlar.",
      order: 2,
    },
    {
      id: "science-slide-3",
      unitId: "science-1",
      title: "Hayvanlar",
      content: "Hayvanlar besinlerini dışarıdan alan canlılardır. Otçullar bitki, etçiller et, hem etçil hem otçullar ise her ikisini de yer.",
      order: 3,
    },
    {
      id: "science-slide-4",
      unitId: "science-1",
      title: "İnsanlar",
      content: "İnsanlar da canlıdır. Diğer canlılardan farklı olarak düşünme, konuşma ve araç yapma yeteneklerine sahiptir.",
      order: 4,
    },
    {
      id: "science-slide-5",
      unitId: "science-1",
      title: "Canlı ve Cansız",
      content: "Taş, su, hava gibi varlıklar cansızdır. Yaşam belirtileri göstermezler ama canlıların yaşaması için gereklidirler.",
      order: 5,
    },
  ],
  "life-1": [
    {
      id: "life-slide-1",
      unitId: "life-1",
      title: "Okulumuz",
      content: "Okul, öğrendiğimiz ve arkadaşlarımızla vakit geçirdiğimiz özel bir yerdir. Burada okumayı, yazmayı ve birçok yeni şey öğreniriz.",
      order: 1,
    },
    {
      id: "life-slide-2",
      unitId: "life-1",
      title: "Sınıfımız",
      content: "Sınıfımızda sıralar, masa, tahta ve öğretmen masası bulunur. Her öğrencinin oturduğu bir yeri vardır.",
      order: 2,
    },
    {
      id: "life-slide-3",
      unitId: "life-1",
      title: "Öğretmenimiz",
      content: "Öğretmenimiz bize yeni şeyler öğretir, sorularımızı yanıtlar ve bize yol gösterir. Ona saygı duyarız.",
      order: 3,
    },
    {
      id: "life-slide-4",
      unitId: "life-1",
      title: "Arkadaşlarımız",
      content: "Okulda birçok arkadaşımız var. Birlikte oynar, öğrenir ve paylaşırız. İyi arkadaşlar birbirine yardım eder.",
      order: 4,
    },
    {
      id: "life-slide-5",
      unitId: "life-1",
      title: "Okul Kuralları",
      content: "Okulda kurallara uyarız: zamanında gelir, sessiz olur, sıramızı bekler ve eşyalarımıza dikkat ederiz.",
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
      question: "47 sayısında 4 rakamının basamak değeri kaçtır?",
      options: ["4", "7", "40", "47"],
      correctIndex: 2,
      explanation: "4 rakamı onlar basamağında olduğu için değeri 40'tır.",
    },
    {
      id: "q2",
      unitId: "math-1",
      question: "Hangi sayı 3 onluk ve 5 birlikten oluşur?",
      options: ["53", "35", "8", "305"],
      correctIndex: 1,
      explanation: "3 onluk = 30, 5 birlik = 5. Toplamı 35'tir.",
    },
    {
      id: "q3",
      unitId: "math-1",
      question: "89 sayısının birler basamağındaki rakam hangisidir?",
      options: ["8", "9", "89", "17"],
      correctIndex: 1,
      explanation: "Birler basamağı en sağdaki rakamdır, yani 9.",
    },
    {
      id: "q4",
      unitId: "math-1",
      question: "6 onluk kaç eder?",
      options: ["6", "16", "60", "66"],
      correctIndex: 2,
      explanation: "6 onluk = 6 × 10 = 60",
    },
    {
      id: "q5",
      unitId: "math-1",
      question: "72 sayısı kaç onluk ve kaç birlikten oluşur?",
      options: ["7 onluk 2 birlik", "2 onluk 7 birlik", "72 birlik", "27 onluk"],
      correctIndex: 0,
      explanation: "72 = 70 + 2 = 7 onluk + 2 birlik",
    },
    {
      id: "q6",
      unitId: "math-1",
      question: "Aşağıdakilerden hangisi doğal sayı değildir?",
      options: ["0", "5", "-3", "100"],
      correctIndex: 2,
      explanation: "Negatif sayılar doğal sayı değildir. Doğal sayılar 0'dan başlar.",
    },
    {
      id: "q7",
      unitId: "math-1",
      question: "56 sayısında 5 ile 6'nın basamak değerleri toplamı kaçtır?",
      options: ["11", "56", "65", "506"],
      correctIndex: 1,
      explanation: "5'in değeri 50, 6'nın değeri 6. Toplam = 50 + 6 = 56",
    },
    {
      id: "q8",
      unitId: "math-1",
      question: "En küçük iki basamaklı doğal sayı hangisidir?",
      options: ["0", "1", "10", "11"],
      correctIndex: 2,
      explanation: "En küçük iki basamaklı sayı 10'dur.",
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
      question: "99 sayısından sonra gelen sayı hangisidir?",
      options: ["98", "100", "999", "90"],
      correctIndex: 1,
      explanation: "99'dan sonra 100 gelir. Bu ilk üç basamaklı doğal sayıdır.",
    },
  ],
  "turkish-1": [
    {
      id: "turkish-q1",
      unitId: "turkish-1",
      question: "Aşağıdakilerden hangisi sesli harftir?",
      options: ["B", "K", "A", "M"],
      correctIndex: 2,
      explanation: "A sesli bir harftir. B, K, M sessiz harflerdir.",
    },
    {
      id: "turkish-q2",
      unitId: "turkish-1",
      question: "Türkçe'de kaç tane sesli harf vardır?",
      options: ["5", "8", "21", "29"],
      correctIndex: 1,
      explanation: "Türkçe'de 8 sesli harf vardır: A, E, I, İ, O, Ö, U, Ü",
    },
    {
      id: "turkish-q3",
      unitId: "turkish-1",
      question: "Hangisi kalın sesli harftir?",
      options: ["E", "İ", "O", "Ü"],
      correctIndex: 2,
      explanation: "O kalın sesli harftir. Kalın sesli harfler: A, I, O, U",
    },
    {
      id: "turkish-q4",
      unitId: "turkish-1",
      question: "Hangisi ince sesli harftir?",
      options: ["A", "I", "Ö", "U"],
      correctIndex: 2,
      explanation: "Ö ince sesli harftir. İnce sesli harfler: E, İ, Ö, Ü",
    },
    {
      id: "turkish-q5",
      unitId: "turkish-1",
      question: "'Kitap' kelimesinde kaç sesli harf var?",
      options: ["1", "2", "3", "4"],
      correctIndex: 1,
      explanation: "Kitap kelimesinde 'i' ve 'a' olmak üzere 2 sesli harf var.",
    },
    {
      id: "turkish-q6",
      unitId: "turkish-1",
      question: "Hangisi yuvarlak sesli harftir?",
      options: ["A", "E", "U", "İ"],
      correctIndex: 2,
      explanation: "U yuvarlak sesli harftir. Yuvarlak sesli harfler: O, Ö, U, Ü",
    },
    {
      id: "turkish-q7",
      unitId: "turkish-1",
      question: "Hangisi düz sesli harftir?",
      options: ["O", "Ö", "İ", "Ü"],
      correctIndex: 2,
      explanation: "İ düz sesli harftir. Düz sesli harfler: A, E, I, İ",
    },
    {
      id: "turkish-q8",
      unitId: "turkish-1",
      question: "'Okul' kelimesindeki sesli harfler hangileridir?",
      options: ["O ve K", "O ve U", "K ve L", "U ve L"],
      correctIndex: 1,
      explanation: "'Okul' kelimesinde O ve U sesli harflerdir.",
    },
    {
      id: "turkish-q9",
      unitId: "turkish-1",
      question: "Her hecede en az kaç sesli harf bulunur?",
      options: ["0", "1", "2", "3"],
      correctIndex: 1,
      explanation: "Her hecede mutlaka en az 1 sesli harf bulunur.",
    },
    {
      id: "turkish-q10",
      unitId: "turkish-1",
      question: "'Anne' kelimesinde hangi sesli harfler var?",
      options: ["A ve N", "A ve E", "N ve E", "Sadece A"],
      correctIndex: 1,
      explanation: "'Anne' kelimesinde A ve E sesli harflerdir.",
    },
  ],
  "science-1": [
    {
      id: "science-q1",
      unitId: "science-1",
      question: "Aşağıdakilerden hangisi canlıdır?",
      options: ["Taş", "Su", "Ağaç", "Hava"],
      correctIndex: 2,
      explanation: "Ağaç bir canlıdır. Büyür, beslenir ve ürer.",
    },
    {
      id: "science-q2",
      unitId: "science-1",
      question: "Bitkiler besinlerini nasıl üretir?",
      options: ["Yemek yiyerek", "Fotosentez yaparak", "Hayvan yiyerek", "Bekleyerek"],
      correctIndex: 1,
      explanation: "Bitkiler fotosentez yaparak kendi besinlerini üretir.",
    },
    {
      id: "science-q3",
      unitId: "science-1",
      question: "Hangisi canlıların ortak özelliği değildir?",
      options: ["Beslenmek", "Büyümek", "Uçmak", "Solunum yapmak"],
      correctIndex: 2,
      explanation: "Her canlı uçamaz. Ama her canlı beslenir, büyür ve solunum yapar.",
    },
    {
      id: "science-q4",
      unitId: "science-1",
      question: "Otçul hayvanlar ne yer?",
      options: ["Et", "Bitki", "Taş", "Su"],
      correctIndex: 1,
      explanation: "Otçul hayvanlar bitki yerler.",
    },
    {
      id: "science-q5",
      unitId: "science-1",
      question: "Hangisi cansız varlıktır?",
      options: ["Kuş", "Çiçek", "Balık", "Taş"],
      correctIndex: 3,
      explanation: "Taş cansız bir varlıktır. Yaşam belirtileri göstermez.",
    },
  ],
  "life-1": [
    {
      id: "life-q1",
      unitId: "life-1",
      question: "Okulda neler öğreniriz?",
      options: ["Sadece oyun", "Okuma ve yazma", "Sadece yemek", "Hiçbir şey"],
      correctIndex: 1,
      explanation: "Okulda okuma, yazma ve birçok yeni şey öğreniriz.",
    },
    {
      id: "life-q2",
      unitId: "life-1",
      question: "Sınıfta kimden öğreniriz?",
      options: ["Öğretmenden", "Masadan", "Tahtadan", "Pencereden"],
      correctIndex: 0,
      explanation: "Sınıfta öğretmenimizden öğreniriz.",
    },
    {
      id: "life-q3",
      unitId: "life-1",
      question: "İyi bir arkadaş ne yapar?",
      options: ["Kavga eder", "Yardım eder", "Eşyaları alır", "Bağırır"],
      correctIndex: 1,
      explanation: "İyi arkadaşlar birbirine yardım eder.",
    },
    {
      id: "life-q4",
      unitId: "life-1",
      question: "Okula nasıl gelmeliyiz?",
      options: ["Geç", "Zamanında", "Erken değil", "Akşam"],
      correctIndex: 1,
      explanation: "Okula zamanında gelmeliyiz.",
    },
    {
      id: "life-q5",
      unitId: "life-1",
      question: "Sınıfta ne yapmalıyız?",
      options: ["Bağırmalıyız", "Sessiz olmalıyız", "Koşmalıyız", "Uyumalıyız"],
      correctIndex: 1,
      explanation: "Sınıfta sessiz olmalı ve derse dikkat etmeliyiz.",
    },
  ],
};

export interface ArchiveEntry {
  id: string;
  title: string;
  year: number;
  dateDisplay: string;
  discoveryContext: string;
  technicalSpecs: string;
  scientificAnalysis: string;
  biblicalContradiction: string;
  academicSources: string[];
}

export const ARCHIVE_SVGS = {
  ebla: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%"><rect width="800" height="600" fill="%231a1a1a"/><path d="M200 150h400v300H200z" fill="%23333" rx="20"/><g fill="%23555"><rect x="250" y="200" width="30" height="10"/><rect x="290" y="200" width="40" height="10"/><rect x="340" y="200" width="20" height="10"/><rect x="250" y="230" width="50" height="10"/><rect x="310" y="230" width="30" height="10"/><rect x="350" y="230" width="40" height="10"/><rect x="250" y="260" width="20" height="10"/><rect x="280" y="260" width="60" height="10"/><rect x="350" y="260" width="30" height="10"/><rect x="250" y="290" width="40" height="10"/><rect x="300" y="290" width="20" height="10"/><rect x="330" y="290" width="50" height="10"/><rect x="250" y="320" width="30" height="10"/><rect x="290" y="320" width="40" height="10"/><rect x="340" y="320" width="20" height="10"/><rect x="250" y="350" width="50" height="10"/><rect x="310" y="350" width="30" height="10"/><rect x="350" y="350" width="40" height="10"/><rect x="450" y="200" width="30" height="10"/><rect x="490" y="200" width="40" height="10"/><rect x="540" y="200" width="20" height="10"/><rect x="450" y="230" width="50" height="10"/><rect x="510" y="230" width="30" height="10"/><rect x="550" y="230" width="40" height="10"/><rect x="450" y="260" width="20" height="10"/><rect x="480" y="260" width="60" height="10"/><rect x="550" y="260" width="30" height="10"/><rect x="450" y="290" width="40" height="10"/><rect x="500" y="290" width="20" height="10"/><rect x="530" y="290" width="50" height="10"/><rect x="450" y="320" width="30" height="10"/><rect x="490" y="320" width="40" height="10"/><rect x="540" y="320" width="20" height="10"/><rect x="450" y="350" width="50" height="10"/><rect x="510" y="350" width="30" height="10"/><rect x="550" y="350" width="40" height="10"/></g><text x="400" y="420" fill="%23888" font-family="sans-serif" font-size="24" text-anchor="middle" letter-spacing="2">EBLA TABLET RECONSTRUCTION</text><text x="400" y="450" fill="%23666" font-family="sans-serif" font-size="16" text-anchor="middle">Cuneiform Administrative Records (c. 2500 BCE)</text></svg>`,
  gilgamesh: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%"><rect width="800" height="600" fill="%231a1a1a"/><path d="M250 100h300v400H250z" fill="%233a3028" rx="10"/><path d="M250 100c20 10 50-5 80 10s40 20 70 10 50-15 80-5 40 20 70 10v400c-20-10-50 5-80-10s-40-20-70-10-50 15-80 5-40-20-70-10V100z" fill="%234a3d33"/><g fill="%232a221c" opacity="0.7"><path d="M280 150h240v10H280zM280 180h200v10H280zM280 210h220v10H280zM280 240h240v10H280zM280 270h190v10H280zM280 300h230v10H280zM280 330h210v10H280zM280 360h240v10H280zM280 390h200v10H280zM280 420h220v10H280zM280 450h180v10H280z"/></g><path d="M300 200l20-20 10 10-20 20zM350 250l20-20 10 10-20 20zM400 300l20-20 10 10-20 20zM450 350l20-20 10 10-20 20zM320 400l20-20 10 10-20 20zM420 150l20-20 10 10-20 20z" fill="%231a1511"/><text x="400" y="540" fill="%23888" font-family="sans-serif" font-size="24" text-anchor="middle" letter-spacing="2">GILGAMESH TABLET XI</text><text x="400" y="570" fill="%23666" font-family="sans-serif" font-size="16" text-anchor="middle">The Flood Narrative (c. 7th Century BCE)</text></svg>`,
  skl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%"><rect width="800" height="600" fill="%231a1a1a"/><path d="M350 100l50-20 50 20v400l-50 20-50-20V100z" fill="%23444"/><path d="M400 80l50 20v400l-50 20V80z" fill="%23333"/><g fill="%23222"><rect x="360" y="150" width="30" height="5"/><rect x="360" y="170" width="20" height="5"/><rect x="360" y="190" width="25" height="5"/><rect x="360" y="210" width="35" height="5"/><rect x="360" y="230" width="15" height="5"/><rect x="360" y="250" width="25" height="5"/><rect x="360" y="270" width="30" height="5"/><rect x="360" y="290" width="20" height="5"/><rect x="360" y="310" width="35" height="5"/><rect x="360" y="330" width="25" height="5"/><rect x="360" y="350" width="15" height="5"/><rect x="360" y="370" width="30" height="5"/><rect x="360" y="390" width="20" height="5"/><rect x="360" y="410" width="25" height="5"/><rect x="360" y="430" width="35" height="5"/><rect x="360" y="450" width="15" height="5"/><rect x="410" y="160" width="30" height="5"/><rect x="410" y="180" width="20" height="5"/><rect x="410" y="200" width="25" height="5"/><rect x="410" y="220" width="35" height="5"/><rect x="410" y="240" width="15" height="5"/><rect x="410" y="260" width="25" height="5"/><rect x="410" y="280" width="30" height="5"/><rect x="410" y="300" width="20" height="5"/><rect x="410" y="320" width="35" height="5"/><rect x="410" y="340" width="25" height="5"/><rect x="410" y="360" width="15" height="5"/><rect x="410" y="380" width="30" height="5"/><rect x="410" y="400" width="20" height="5"/><rect x="410" y="420" width="25" height="5"/><rect x="410" y="440" width="35" height="5"/><rect x="410" y="460" width="15" height="5"/></g><text x="400" y="550" fill="%23888" font-family="sans-serif" font-size="24" text-anchor="middle" letter-spacing="2">WELD-BLUNDELL PRISM</text><text x="400" y="580" fill="%23666" font-family="sans-serif" font-size="16" text-anchor="middle">Sumerian King List (c. 1800 BCE)</text></svg>`,
  palermo: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%"><rect width="800" height="600" fill="%231a1a1a"/><path d="M200 150c20-30 60-40 100-20s80 10 120-10 70-30 100-10 50 50 60 90-10 80-30 110-60 50-100 60-90 0-130-20-70-50-90-90-40-80-30-110z" fill="%232a2a2a"/><path d="M220 200h340M210 250h360M210 300h350M220 350h320" stroke="%23444" stroke-width="2" fill="none"/><g fill="%23555"><rect x="230" y="170" width="10" height="20"/><rect x="260" y="180" width="15" height="10"/><rect x="290" y="165" width="10" height="25"/><rect x="330" y="175" width="20" height="15"/><rect x="370" y="170" width="10" height="20"/><rect x="410" y="180" width="15" height="10"/><rect x="450" y="165" width="10" height="25"/><rect x="490" y="175" width="20" height="15"/><rect x="530" y="170" width="10" height="20"/><rect x="220" y="220" width="15" height="15"/><rect x="250" y="215" width="10" height="25"/><rect x="280" y="225" width="20" height="15"/><rect x="320" y="220" width="10" height="20"/><rect x="360" y="230" width="15" height="10"/><rect x="390" y="215" width="10" height="25"/><rect x="430" y="225" width="20" height="15"/><rect x="470" y="220" width="10" height="20"/><rect x="510" y="230" width="15" height="10"/><rect x="540" y="215" width="10" height="25"/><rect x="230" y="270" width="10" height="20"/><rect x="260" y="280" width="15" height="10"/><rect x="290" y="265" width="10" height="25"/><rect x="330" y="275" width="20" height="15"/><rect x="370" y="270" width="10" height="20"/><rect x="410" y="280" width="15" height="10"/><rect x="450" y="265" width="10" height="25"/><rect x="490" y="275" width="20" height="15"/><rect x="520" y="270" width="10" height="20"/><rect x="240" y="320" width="15" height="15"/><rect x="270" y="315" width="10" height="25"/><rect x="300" y="325" width="20" height="15"/><rect x="340" y="320" width="10" height="20"/><rect x="380" y="330" width="15" height="10"/><rect x="410" y="315" width="10" height="25"/><rect x="450" y="325" width="20" height="15"/><rect x="490" y="320" width="10" height="20"/></g><text x="400" y="480" fill="%23888" font-family="sans-serif" font-size="24" text-anchor="middle" letter-spacing="2">THE PALERMO STONE</text><text x="400" y="510" fill="%23666" font-family="sans-serif" font-size="16" text-anchor="middle">Royal Annals & Nile Records (c. 2400 BCE)</text></svg>`
};

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: "ebla",
    title: "אבלה (The Ebla Tablets)",
    year: -2500,
    dateDisplay: "2500-2250 לפנה\"ס",
    discoveryContext: "17,000 לוחות חמר מתל-מרדיך (סוריה).",
    technicalSpecs: "לוחות חמר בכתב יתדות, שפה אבלאית ושומרית.",
    scientificAnalysis: "הוכחת רצף תרבותי וכלכלי בין 2500-2250 לפנה\"ס. אין שום סימן למבול גלובלי ב-2348 לפנה\"ס; הממלכה המשיכה לתפקד כרגיל.",
    biblicalContradiction: "מפריך את טענת ההכחדה הגלובלית של המבול המקראי (2348 לפנה\"ס).",
    academicSources: [
      "Matthiae, P. (1981). Ebla: An Empire Rediscovered."
    ]
  },
  {
    id: "gilgamesh",
    title: "עלילות גילגמש - לוח 11 (Epic of Gilgamesh - Tablet XI)",
    year: -2100,
    dateDisplay: "2100 לפנה\"ס",
    discoveryContext: "סיפור אותנפישתים והמבול המסופוטמי (2100 לפנה\"ס).",
    technicalSpecs: "לוח חמר בכתב יתדות אכדי, נמצא בספריית אשורבניפל בנינוה.",
    scientificAnalysis: "הראיה הארכיאולוגית המכריעה: לוחות חמר המכילים את סיפור המבול המסופוטמי, המתוארכים למאות שנים לפני התגבשות הטקסט המקראי. התארוך הפיזי של הממצא מוכיח כי סיפור המבול היה נחלת הכלל במזרח הקדום הרבה לפני הופעת נח בתנ\"ך.",
    biblicalContradiction: "מפריך את מקוריות סיפור נח, ומדגים כיצד המקרא שאל ושכתב מיתוסים מסופוטמיים קדומים יותר.",
    academicSources: [
      "Pritchard, J. B. (ANET) - Ancient Near Eastern Texts."
    ]
  },
  {
    id: "sumerian-king-list",
    title: "רשימת המלכים השומרית (Sumerian King List)",
    year: -2000,
    dateDisplay: "2000 לפנה\"ס",
    discoveryContext: "לוח WB 444 המפרט מלכים שמלכו לפני ואחרי המבול.",
    technicalSpecs: "מנסרת חמר עם רשימה כרונולוגית של מלכי שומר.",
    scientificAnalysis: "השוואת הגילאים המופלגים של מלכי שומר לגילאי הדורות בבראשית (מתושלח וכו') כביטוי ספרותי-מיתולוגי למספרים טיפולוגיים.",
    biblicalContradiction: "מראה שתוחלת החיים המוגזמת בספר בראשית אינה עובדה ביולוגית, אלא מוסכמה ספרותית של המזרח הקדום לתיאור דמויות פרה-היסטוריות.",
    academicSources: [
      "Pritchard, J. B. (ANET) - Ancient Near Eastern Texts."
    ]
  },
  {
    id: "palermo-stone",
    title: "אבן פלרמו (The Palermo Stone)",
    year: -2400,
    dateDisplay: "2400 לפנה\"ס",
    discoveryContext: "רשומות רשמיות של שושלות מצרים המוקדמות.",
    technicalSpecs: "אבן בזלת שחורה חרוטה בהיירוגליפים.",
    scientificAnalysis: "תיעוד שנתי של גובה הנילוס המראה רציפות מוחלטת ללא עדות לאסון מים גלובלי בתקופת המבול המקראית.",
    biblicalContradiction: "היעדר כל אזכור למבול או להכחדה המונית במצרים בדיוק בשנים שבהן התנ\"ך טוען שהעולם כולו נמחה.",
    academicSources: [
      "Finkelstein, I. (2001). The Bible Unearthed."
    ]
  },
  {
    id: "enuma-elish",
    title: "אנומה אליש (Enuma Elish)",
    year: -1800,
    dateDisplay: "1800 לפנה\"ס",
    discoveryContext: "מיתוס הבריאה הבבלי.",
    technicalSpecs: "שבעה לוחות חמר בכתב אכדי.",
    scientificAnalysis: "הקשר הלשוני בין \"תיאמת\" ל-\"תהום\" והצגת בראשית א' כתגובה פולמוסית למיתוס המקורי.",
    biblicalContradiction: "מוכיח שסיפור הבריאה המקראי אינו התגלות מקורית, אלא עיבוד דה-מיתולוגי של אמונות מסופוטמיות קדומות.",
    academicSources: [
      "Pritchard, J. B. (ANET) - Ancient Near Eastern Texts."
    ]
  },
  {
    id: "atrahasis",
    title: "עטרחסיס (Atrahasis Epic)",
    year: -1700,
    dateDisplay: "1700 לפנה\"ס",
    discoveryContext: "המקור האכדי למבול.",
    technicalSpecs: "אפוס אכדי על לוחות חמר.",
    scientificAnalysis: "הצגת המניע המקורי למבול (רעש האנושות) מול השינוי המוסרי המקראי (חטא).",
    biblicalContradiction: "חושף את האבולוציה התיאולוגית של המיתוס: מבעיה פרקטית של האלים במקור האכדי, לבעיה מוסרית בגרסה המקראית המאוחרת.",
    academicSources: [
      "Pritchard, J. B. (ANET) - Ancient Near Eastern Texts."
    ]
  }
];

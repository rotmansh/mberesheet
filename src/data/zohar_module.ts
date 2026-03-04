export interface ForensicEvidence {
  id: string;
  title: string;
  scientificField: string;
  finding: string;
  forensicAnalysis: string;
  theSmokingGun: string;
  bibliography: string[];
}

export interface ZoharRebuttal {
  id: string;
  claim: string;
  pts: string[];
  fallacy: string;
}

export const ZOHAR_ENTRIES: ForensicEvidence[] = [
  {
    id: "Z1",
    title: "האקדח המעשן הבלשני (The 'Esnoga' Anachronism)",
    scientificField: "בלשנות היסטורית וביקורת הטקסט",
    finding: "שימוש במילה 'אסנוגה' (בית כנסת בספרדית/לדינו) בתוך טקסט ארמי המיוחס למאה ה-2.",
    forensicAnalysis: "השפה הארמית של הזוהר אינה הארמית הגלילית של המאה ה-2 (שפת התלמוד הירושלמי), אלא שפה מלאכותית שהומצאה בימי הביניים. המחבר עשה טעויות דקדוקיות רבות והשתמש בתחביר ספרדי. המילה 'אסנוגה' היא התפתחות מאוחרת של המילה הלטינית Synagoga אל תוך השפה הספרדית (לדינו), ולא הייתה קיימת בעת העתיקה.",
    theSmokingGun: "אנכרוניזם לשוני מובהק הממקם את כתיבת הטקסט בספרד של ימי הביניים. רשב\"י לא יכול היה לדבר בספרדית של המאה ה-13.",
    bibliography: [
      "[גרשם שלום, 'פרקי יסוד בהבנת הקבלה וסמליה'](https://he.wikipedia.org/wiki/%25D7%2592%25D7%25A8%25D7%25A9%25D7%259D_%25D7%25A9%25D7%259C%25D7%2595%25D7%259D)", 
      "[יהודה ליבס, 'כיצד נתחבר ספר הזוהר'](https://he.wikipedia.org/wiki/%25D7%2599%25D7%2594%25D7%2595%25D7%2593%25D7%2594_%25D7%259C%25D7%2599%25D7%2591%25D7%25A1)"
    ]
  },
  {
    id: "Z2",
    title: "גיאוגרפיה דמיונית (Topographical Errors)",
    scientificField: "גיאוגרפיה היסטורית",
    finding: "תיאורי נוף של הגליל הכוללים נהרות ענק שניתן לשוט בהם בספינות, והרים מושלגים הזרים לחלוטין לטופוגרפיה הישראלית.",
    forensicAnalysis: "המחבר מתאר את ארץ ישראל דרך עיניים של אדם שמעולם לא ביקר בה. הצלבת התיאורים הגיאוגרפיים והאקלימיים בזוהר תואמת באופן מושלם את נופי קסטיליה שבספרד (הרים גבוהים ומושלגים, נהרות רחבים). הזוהר מתאר את 'הבית' של המחבר בספרד תחת השם 'גליל'.",
    theSmokingGun: "חוסר היכרות מוחלט עם הגיאוגרפיה והאקלים של הארץ שבה המחבר כביכול חי.",
    bibliography: [
      "[פרופ' רונית מרוז, 'הביוגרפיה הרוחנית של רשב\"י'](https://he.wikipedia.org/wiki/%25D7%25A8%25D7%2595%25D7%25A0%25D7%2599%25D7%25AA_%25D7%259E%25D7%25A8%25D7%2595%25D7%2596)"
    ]
  },
  {
    id: "Z3",
    title: "תעלומת הניקוד (The Masoretic Anachronism)",
    scientificField: "פלאוגרפיה ותולדות הכתב",
    finding: "הזוהר מתאר את סימני הניקוד והטעמים (קמץ, פתח, סגול) כסודות עליונים ומיסטיים שנמסרו למשה בסיני.",
    forensicAnalysis: "המדע הפלאוגרפי וההיסטורי מוכיח מעל לכל ספק שסימני הניקוד הומצאו על ידי בעלי המסורה בטבריה רק במאות ה-8 וה-9 לספירה. טקסטים מהמאה ה-2 (תקופת רשב\"י) נכתבו ללא ניקוד כלל (כפי שספרי תורה נכתבים עד היום).",
    theSmokingGun: "התייחסות להמצאה טכנולוגית-לשונית מאוחרת (המאה ה-8) כאל מסורת עתיקה, המהווה אנכרוניזם היסטורי קלאסי שחושף את זיוף תאריך הכתיבה.",
    bibliography: [
      "[ישעיה תשבי, 'משנת הזוהר'](https://he.wikipedia.org/wiki/%25D7%2599%25D7%25A9%25D7%25A2%25D7%2599%25D7%2594_%25D7%25AA%25D7%25A9%25D7%2591%25D7%2599)"
    ]
  },
  {
    id: "Z4",
    title: "האסטרונומיה של ימי הביניים (The Spherical Earth Myth)",
    scientificField: "היסטוריה של המדע",
    finding: "הקטע המפורסם בזוהר (ויקרא י, א) המתאר את העולם ככדור עגול ואנשים החיים בחלקים שונים שלו, המשמש לעיתים קרובות כאפולוגטיקה ל'ידיעה מדעית מוקדמת'.",
    forensicAnalysis: "ידע זה לא היה סוד אלוהי. המודל הכדורי של כדור הארץ הוכח כבר ביוון העתיקה על ידי פיתגורס ואריסטו, והיקפו חושב על ידי ארטוסתנס במאה ה-3 לפנה\"ס. בימי הביניים, המודל הכדורי היה הסטנדרט המדעי המקובל באסטרונומיה הערבית והאירופאית (למשל ספרי תלמי). משה דה לאון פשוט שילב את המדע המקובל של זמנו (המאה ה-13) לתוך הטקסט.",
    theSmokingGun: "הטקסט משקף במדויק את הקוסמולוגיה של המאה ה-13, ואינו מכיל שום ידע מדעי שלא היה זמין למלומדים בספרד באותה תקופה.",
    bibliography: [
      "[יצחק בער, 'תולדות היהודים בספרד הנוצרית'](https://he.wikipedia.org/wiki/%25D7%2599%25D7%25A6%25D7%2597%25D7%25A7_%25D7%2591%25D7%25A2%25D7%25A8)"
    ]
  },
  {
    id: "Z5",
    title: "אנטומיה ורפואה (Anatomical Fallacies)",
    scientificField: "היסטוריה של הרפואה",
    finding: "תיאור תפקודי המוח, הלב והכבד בזוהר מבוסס לחלוטין על תיאוריית 'ארבע הליחות' (Humorism) של הרופא היווני גלינוס.",
    forensicAnalysis: "הזוהר מציג את הפיזיולוגיה הגלנית כחוכמה אלוהית. אולם, הרפואה המודרנית הפריכה לחלוטין את תיאוריית הליחות. הזוהר חוזר על טעויות אנטומיות שהיו מקובלות בימי הביניים אך ידועות כיום כשגויות לחלוטין (כמו תפקיד הכבד בייצור דם והמרה השחורה).",
    theSmokingGun: "אימוץ מוחלט של מודלים רפואיים יווניים-ערביים שגויים, המוכיח שמקור המידע הוא ספרי הרפואה של ימי הביניים ולא התגלות אלוהית.",
    bibliography: [
      "[גרשם שלום, 'הקבלה בספרד'](https://he.wikipedia.org/wiki/%25D7%2592%25D7%25A8%25D7%25A9%25D7%259D_%25D7%25A9%25D7%259C%25D7%2595%25D7%259D)"
    ]
  },
  {
    id: "Z6",
    title: "הפולמוס נגד הרמב\"ם (The Anti-Rationalist Response)",
    scientificField: "היסטוריה של הרעיונות",
    finding: "הזוהר משתמש בטרמינולוגיה פילוסופית ספציפית שהומצאה על ידי הרמב\"ם (שחי במאה ה-12) ומתפלמס עם רעיונותיו.",
    forensicAnalysis: "הזוהר נכתב בחלקו הגדול כתגובת נגד שמרנית-מיסטית לספרו הרציונליסטי של הרמב\"ם, 'מורה נבוכים'. המחבר משתמש במושגים פילוסופיים שכלל לא היו קיימים בשיח היהודי במאה ה-2.",
    theSmokingGun: "טקסט מהמאה ה-2 אינו יכול להתווכח עם ספר שנכתב במאה ה-12 תוך שימוש באוצר המילים שהומצא באותה מאה.",
    bibliography: [
      "[משה אידל, 'קבלה: היבטים חדשים'](https://he.wikipedia.org/wiki/%25D7%259E%25D7%25A9%25D7%2594_%25D7%2590%25D7%2599%25D7%2593%25D7%259C)"
    ]
  }
];

export const ZOHAR_REBUTTALS: ZoharRebuttal[] = [
  {
    id: "RZ1",
    claim: "משה דה לאון לא כתב את הזוהר, הוא רק מצא כתב יד עתיק של רשב\"י שהיה מוחבא במערה במשך 1000 שנים והעתיק אותו.",
    pts: [
      "השפה הארמית של הזוהר אינה הארמית של המאה ה-2. היא שפה מומצאת המשלבת תחביר ספרדי, מילים מספרדית (כמו 'אסנוגה'), וטעויות דקדוקיות שדובר ארמית אמיתי לא היה עושה.",
      "הזוהר מצטט ומתייחס לאירועים, ספרים ואישים שחיו מאות שנים אחרי רשב\"י (למשל, פיוטים של רבי אלעזר הקליר מהמאה ה-6, ומושגים של הרמב\"ם מהמאה ה-12).",
      "אשתו של משה דה לאון העידה לאחר מותו שהוא כתב את הספר בעצמו מתוך ראשו כדי למכור אותו ולהתפרנס, ולא היה שום כתב יד קדום."
    ],
    fallacy: "העברת נטל ההוכחה (Burden of Proof) והתעלמות מראיות פלאוגרפיות."
  },
  {
    id: "RZ2",
    claim: "בספר הזוהר כתוב שהעולם עגול ושאנשים חיים למטה ולמעלה ('כל ישובא מתגלגלא בעיגולא ככדור'). איך רשב\"י ידע זאת לפני המדע המודרני?",
    pts: [
      "הידיעה שכדור הארץ עגול לא הייתה סוד. פיתגורס ואריסטו הוכיחו זאת כבר במאה ה-5 וה-4 לפני הספירה.",
      "ארטוסתנס היווני חישב את היקף כדור הארץ בדיוק רב כבר במאה ה-3 לפני הספירה.",
      "בימי הביניים (תקופת כתיבת הזוהר), המודל הכדורי היה הסטנדרט המדעי המקובל באסטרונומיה הערבית והאירופאית. משה דה לאון פשוט ציטט את המדע שהיה נפוץ ומוכר לכל משכיל בספרד של המאה ה-13."
    ],
    fallacy: "קטיף דובדבנים (Cherry Picking) ובורות היסטורית."
  }
];

export const ZOHAR_SVGS = {
  mapComparison: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" dir="rtl"><rect width="800" height="400" fill="%23020206"/><text x="400" y="50" fill="%23ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle">השוואה טופוגרפית: הגליל מול קסטיליה</text><rect x="450" y="100" width="300" height="250" rx="10" fill="%231a1a24" stroke="%235ab4ff" stroke-width="2"/><text x="600" y="140" fill="%235ab4ff" font-family="Arial, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">הגליל האמיתי (ישראל)</text><text x="600" y="180" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">אקלים ים תיכוני חם</text><text x="600" y="220" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">נחלים אכזבים קטנים</text><text x="600" y="260" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">אין הרים מושלגים (למעט חרמון)</text><rect x="50" y="100" width="300" height="250" rx="10" fill="%23241a1a" stroke="%23ff5a5a" stroke-width="2"/><text x="200" y="140" fill="%23ff5a5a" font-family="Arial, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">"הגליל" של ספר הזוהר</text><text x="200" y="180" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">הרים גבוהים ושלג עמוק</text><text x="200" y="220" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">נהרות ענק שניתן לשוט בהם</text><text x="200" y="260" fill="%23ffaaaa" font-family="Arial, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">(תואם במדויק לקסטיליה, ספרד)</text></svg>`,
  linguisticTimeline: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" dir="rtl"><rect width="800" height="300" fill="%23020206"/><text x="400" y="50" fill="%23ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle">אבולוציה בלשנית: המילה "אסנוגה"</text><line x1="100" y1="150" x2="700" y2="150" stroke="%23ffffff" stroke-width="3"/><circle cx="700" cy="150" r="10" fill="%235ab4ff"/><text x="700" y="190" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">המאה ה-1</text><text x="700" y="120" fill="%235ab4ff" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Synagoga (לטינית)</text><circle cx="400" cy="150" r="10" fill="%235ab4ff"/><text x="400" y="190" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">המאה ה-13</text><text x="400" y="120" fill="%23ff5a5a" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Esnoga (לדינו/ספרדית)</text><circle cx="100" cy="150" r="10" fill="%23ff5a5a"/><text x="100" y="190" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">ספר הזוהר</text><text x="100" y="120" fill="%23ff5a5a" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">"אסנוגה" (בתוך ארמית)</text><rect x="150" y="230" width="500" height="40" rx="5" fill="%231a1a24"/><text x="400" y="255" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">הימצאות מילה ספרדית מהמאה ה-13 בטקסט שמתיימר להיות מהמאה ה-2</text></svg>`,
  sephirot: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" dir="rtl"><rect width="800" height="600" fill="%23020206"/><text x="400" y="50" fill="%23ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle">עשר הספירות והפילוסופיה הנאופלאטונית</text><circle cx="400" cy="150" r="40" fill="%231a1a24" stroke="%235ab4ff" stroke-width="3"/><text x="400" y="150" fill="%23ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">כתר</text><text x="400" y="170" fill="%235ab4ff" font-family="Arial, sans-serif" font-size="14" text-anchor="middle">האחד (פלוטינוס)</text><circle cx="250" cy="280" r="40" fill="%231a1a24" stroke="%235ab4ff" stroke-width="3"/><text x="250" y="285" fill="%23ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">בינה</text><circle cx="550" cy="280" r="40" fill="%231a1a24" stroke="%235ab4ff" stroke-width="3"/><text x="550" y="275" fill="%23ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">חכמה</text><text x="550" y="295" fill="%235ab4ff" font-family="Arial, sans-serif" font-size="14" text-anchor="middle">השכל האלוהי</text><circle cx="400" cy="410" r="40" fill="%231a1a24" stroke="%235ab4ff" stroke-width="3"/><text x="400" y="405" fill="%23ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">תפארת</text><text x="400" y="425" fill="%235ab4ff" font-family="Arial, sans-serif" font-size="14" text-anchor="middle">נפש העולם</text><line x1="375" y1="180" x2="275" y2="250" stroke="%23ffffff" stroke-width="2"/><line x1="425" y1="180" x2="525" y2="250" stroke="%23ffffff" stroke-width="2"/><line x1="275" y1="310" x2="375" y2="380" stroke="%23ffffff" stroke-width="2"/><line x1="525" y1="310" x2="425" y2="380" stroke="%23ffffff" stroke-width="2"/><rect x="100" y="500" width="600" height="60" rx="10" fill="%231a1a24"/><text x="400" y="525" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">ההקבלות המבניות מוכיחות אימוץ של תורת ההאצלה (Emanation) מהמאה ה-3</text><text x="400" y="545" fill="%23ffffff" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">לתוך המיסטיקה היהודית של המאה ה-13 בספרד.</text></svg>`
};

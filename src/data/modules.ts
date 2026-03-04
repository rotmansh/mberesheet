import { ARCHIVE_ENTRIES, ARCHIVE_SVGS } from './archive_module';
import { ZOHAR_ENTRIES, ZOHAR_SVGS, ZOHAR_REBUTTALS } from './zohar_module';

export interface Stat {
  n: string;
  l: string;
}

export interface Card {
  id: string;
  badge: string;
  bc: string;
  title: string;
  myth: string;
  reality: string;
  dd?: string;
  sources: string[];
  reflection: string;
}

export interface Rebuttal {
  id: string;
  claim: string;
  pts: string[];
  fallacy: string;
}

export interface GlossaryItem {
  term: string;
  sub: string;
  def: string;
  bl?: boolean;
}

export interface VerdictRow {
  claim: string;
  reality: string;
  diff: string;
  status: string;
}

export interface ForensicParallel {
  source: string;
  sourceDate?: string;
  biblical: string;
  biblicalDate?: string;
  sourceText: string;
  biblicalText: string;
}

export interface ForensicAnalysis {
  parallelism: ForensicParallel[];
  chronology: string;
  physicalEvidence: string;
  additionalSources: string[];
}

export interface TimelineEvent {
  year: number; // Negative for BCE
  dateDisplay: string;
  title: string;
  desc: string;
  type: 'biblical' | 'scientific';
  side: 'top' | 'bottom'; // top = biblical, bottom = scientific
}

export interface Artifact {
  id: string;
  name: string;
  image: string;
  dating: string;
  location: string;
  credit: string;
  desc: string;
  link?: string;
}

export interface Module {
  id: string;
  ac: 'em' | 'bl';
  badge: string;
  hero: {
    ey: string;
    title: string;
    desc: string;
    stats: Stat[];
  };
  cards: Card[];
  rebuttals: Rebuttal[];
  glossary: GlossaryItem[];
  verdict: {
    title: string;
    body: string;
    rows: VerdictRow[];
  };
  timeline?: TimelineEvent[];
  artifacts?: Artifact[];
  map?: boolean;
  he?: {
    badge: string;
    hero: {
      ey: string;
      title: string;
      desc: string;
      stats: Stat[];
    };
    cards: { id: string; title: string; myth: string; reality: string; dd?: string; reflection: string }[];
    rebuttals: { id: string; claim: string; pts: string[]; fallacy: string }[];
    glossary: { term: string; sub: string; def: string }[];
    verdict: { title: string; body: string; rows: VerdictRow[] };
    forensics?: ForensicAnalysis;
    timeline?: TimelineEvent[];
    artifacts?: Artifact[];
  };
  forensics?: ForensicAnalysis;
}

export const MODULES: Module[] = [
  {
    id: "m00",
    ac: "bl",
    badge: "MODULE 00 — THE EXTERNAL EVIDENCE ARCHIVE",
    hero: {
      ey: "// MODULE 00 — ARCHAEOLOGICAL ARCHIVE",
      title: "The External Evidence Archive",
      desc: "A definitive scientific counter-narrative to biblical accounts using primary archaeological findings from the Ancient Near East.",
      stats: [
        { n: "6", l: "Primary Sources" },
        { n: "100%", l: "Empirical" },
        { n: "ANE", l: "Context" },
        { n: "0", l: "Apologetics" }
      ]
    },
    cards: ARCHIVE_ENTRIES.map(e => ({
      id: `A-${e.id}`,
      badge: "Primary Archaeological Evidence",
      bc: "bg-blue-primary/10 text-blue-primary border-blue-primary/30",
      title: e.title.split(' (')[1]?.replace(')', '') || e.title,
      myth: e.biblicalContradiction,
      reality: `${e.discoveryContext} ${e.technicalSpecs} ${e.scientificAnalysis}`,
      sources: e.academicSources,
      reflection: "This primary source demonstrates the literary dependence and historical inaccuracies of the biblical narrative."
    })),
    rebuttals: [
      {
        id: "R-A1",
        claim: "The similarities between the Bible and Ancient Near Eastern myths prove these events (like the Flood) actually happened and were remembered by all cultures.",
        pts: [
          "If it were a global memory, the details wouldn't be specifically Mesopotamian (e.g., local geography, specific birds, using pitch for waterproofing).",
          "The theological evolution from Atrahasis (gods annoyed by human noise) to Genesis (gods punishing human sin) demonstrates literary adaptation and theological polemic, not independent historical recording.",
          "Continuous records in Egypt (Palermo Stone) and Syria (Ebla) prove no global flood occurred."
        ],
        fallacy: "Non Sequitur & Ignoring Contrary Evidence"
      },
      {
        id: "R-A2",
        claim: "Moses wrote the Torah through unique divine revelation at Mount Sinai, independent of surrounding pagan cultures.",
        pts: [
          "The structural and linguistic parallels (e.g., Enuma Elish vs Genesis 1, Gilgamesh vs Genesis 6-9) are too exact to be coincidental.",
          "The biblical texts show clear signs of being written and redacted much later, particularly during and after the Babylonian Exile (6th century BCE), when Judean elites were directly exposed to Babylonian literature."
        ],
        fallacy: "Special Pleading"
      }
    ],
    glossary: [
      { term: "Cuneiform", sub: "Writing System", def: "Wedge-shaped characters used in the ancient writing systems of Mesopotamia, surviving mainly impressed on clay tablets." },
      { term: "Akkadian", sub: "Language", def: "An extinct East Semitic language that was spoken in ancient Mesopotamia, the language of Gilgamesh and Enuma Elish." },
      { term: "Theological Polemic", sub: "Literary Device", def: "A text written specifically to attack or refute the religious beliefs of another culture (e.g., Genesis 1 refuting Enuma Elish)." },
      { term: "Typological Numbers", sub: "Literary Convention", def: "Numbers used for their symbolic meaning rather than their literal mathematical value, common in the Sumerian King List and Genesis genealogies." }
    ],
    verdict: {
      title: "The Archive Verdict",
      body: "The external archaeological evidence unequivocally demonstrates that the biblical narratives are late adaptations of older Ancient Near Eastern myths, not historical records of unique divine revelation. The timeline proves the biblical texts are the descendants, not the ancestors, of regional mythology.",
      rows: [
        { claim: "Original Divine Revelation", reality: "Adaptation of ANE Myths", diff: "Literary Dependence", status: "BORROWED" },
        { claim: "Global Flood (2348 BCE)", reality: "Ebla & Egypt continuous", diff: "Historical Continuity", status: "FALSIFIED" },
        { claim: "Extreme Lifespans", reality: "Sumerian King List typology", diff: "Literary Convention", status: "MYTHOLOGICAL" }
      ]
    },
    timeline: [
      ...ARCHIVE_ENTRIES.map(e => ({
        year: e.year,
        dateDisplay: e.dateDisplay.replace('לפנה"ס', 'BCE'),
        title: e.title.split(' (')[1]?.replace(')', '') || e.title,
        desc: e.scientificAnalysis,
        type: 'scientific' as const,
        side: 'bottom' as const
      })),
      { year: -4004, dateDisplay: "4004 BCE", title: "Biblical Creation", desc: "Traditional biblical date for the creation of the universe.", type: "biblical", side: "top" },
      { year: -2348, dateDisplay: "2348 BCE", title: "Biblical Global Flood", desc: "Traditional biblical date for the global flood, directly contradicted by continuous records in Ebla and Egypt.", type: "biblical", side: "top" },
      { year: -1446, dateDisplay: "1446 BCE", title: "Exodus & Sinai Revelation", desc: "Traditional date for Moses receiving the Torah, centuries after the Mesopotamian myths were already written.", type: "biblical", side: "top" },
      { year: -586, dateDisplay: "586 BCE", title: "Babylonian Exile", desc: "Judean elites exiled to Babylon, providing the historical context for the direct borrowing of Babylonian myths into the biblical text.", type: "biblical", side: "top" }
    ],
    artifacts: [
      {
        id: "art-ebla",
        name: "The Ebla Tablets",
        image: ARCHIVE_SVGS.ebla,
        dating: "2500–2250 BCE",
        location: "Idlib Museum, Syria",
        credit: "Public Domain / Wikimedia Commons",
        desc: "A collection of as many as 1,800 complete clay tablets, 4,700 fragments, and many thousands of minor chips found in the palace archives of the ancient city of Ebla. They provide definitive proof of continuous civilization during the time the Bible claims a global flood wiped out all life.",
        link: "https://en.wikipedia.org/wiki/Ebla_tablets"
      },
      {
        id: "art-gilgamesh",
        name: "Epic of Gilgamesh (Tablet XI)",
        image: ARCHIVE_SVGS.gilgamesh,
        dating: "c. 2100 BCE (Sumerian origins), 7th century BCE (this tablet)",
        location: "British Museum, London",
        credit: "Osama Shukir Muhammed Amin FRCP(Glasg), CC BY-SA 4.0",
        desc: "The Flood Tablet, relating part of the Epic of Gilgamesh. It contains the story of Utnapishtim, who was warned by the god Ea to build a boat to survive a great flood. The striking parallels to the Noah story (including the sending out of birds) demonstrate the biblical narrative's literary dependence on earlier Mesopotamian myths.",
        link: "https://www.britishmuseum.org/collection/object/W_K-3375"
      },
      {
        id: "art-skl",
        name: "Sumerian King List (Weld-Blundell Prism)",
        image: ARCHIVE_SVGS.skl,
        dating: "c. 1800 BCE",
        location: "Ashmolean Museum, Oxford",
        credit: "Fæ, CC BY-SA 3.0",
        desc: "A clay prism inscribed with the Sumerian King List. It lists kings who ruled before a great flood with impossibly long reigns (tens of thousands of years), and kings after the flood with gradually decreasing lifespans. This establishes the literary convention of using typological numbers for pre-historic figures, exactly as seen in the Genesis genealogies.",
        link: "https://collections.ashmolean.org/collection/search/per_page/25/offset/0/sort_by/relevance/object/46083"
      },
      {
        id: "art-palermo",
        name: "The Palermo Stone",
        image: ARCHIVE_SVGS.palermo,
        dating: "c. 2400 BCE (Old Kingdom)",
        location: "Regional Archeological Museum Antonio Salinas, Palermo",
        credit: "Bjs, CC BY-SA 4.0",
        desc: "A large fragment of a stele known as the Royal Annals of the Old Kingdom of Ancient Egypt. It records the annual height of the Nile flood. The continuous, uninterrupted records directly contradict the possibility of a global flood during this period.",
        link: "https://en.wikipedia.org/wiki/Palermo_Stone"
      }
    ],
    he: {
      badge: "מודול 00 — ארכיון הראיות החיצוניות",
      hero: {
        ey: "// מודול 00 — ארכיון ארכיאולוגי",
        title: "ארכיון הראיות החיצוניות",
        desc: "נרטיב-נגד מדעי מוחלט לתיאורים המקראיים, המבוסס על ממצאים ארכיאולוגיים ראשוניים מהמזרח הקרוב הקדום.",
        stats: [
          { n: "6", l: "מקורות ראשוניים" },
          { n: "100%", l: "אמפירי" },
          { n: "ANE", l: "הקשר" },
          { n: "0", l: "אפולוגטיקה" }
        ]
      },
      cards: ARCHIVE_ENTRIES.map(e => ({
        id: `A-${e.id}`,
        title: e.title,
        myth: e.biblicalContradiction,
        reality: `${e.discoveryContext} ${e.technicalSpecs} ${e.scientificAnalysis}`,
        reflection: "מקור ראשוני זה מדגים את התלות הספרותית ואת חוסר הדיוק ההיסטורי של הנרטיב המקראי."
      })),
      rebuttals: [
        {
          id: "R-A1",
          claim: "הדמיון בין המקרא למיתוסים של המזרח הקדום מוכיח שהאירועים (כמו המבול) אכן קרו ונזכרו על ידי כל התרבויות.",
          pts: [
            "אם זה היה זיכרון גלובלי, הפרטים לא היו ספציפיים למסופוטמיה (למשל, גיאוגרפיה מקומית, ציפורים ספציפיות, שימוש בזפת לאיטום).",
            "האבולוציה התיאולוגית מעטרחסיס (אלים שמוטרדים מרעש אנושי) לבראשית (אלים המענישים על חטא) מדגימה עיבוד ספרותי ופולמוס תיאולוגי, לא תיעוד היסטורי בלתי תלוי.",
            "רשומות רציפות במצרים (אבן פלרמו) ובסוריה (אבלה) מוכיחות שלא התרחש מבול גלובלי."
          ],
          fallacy: "נון סקוויטור (אי-נביעה) והתעלמות מראיות סותרות"
        },
        {
          id: "R-A2",
          claim: "משה כתב את התורה באמצעות התגלות אלוהית ייחודית בהר סיני, ללא תלות בתרבויות הפגאניות שסביבו.",
          pts: [
            "ההקבלות המבניות והלשוניות (למשל, אנומה אליש מול בראשית א', גלגמש מול בראשית ו'-ט') מדויקות מכדי להיות מקריות.",
            "הטקסטים המקראיים מראים סימנים ברורים לכך שנכתבו ונערכו מאוחר הרבה יותר, במיוחד במהלך ואחרי גלות בבל (המאה ה-6 לפנה\"ס), כאשר האליטות מיהודה נחשפו ישירות לספרות הבבלית."
          ],
          fallacy: "כשל הטיעון המיוחד (Special Pleading)"
        }
      ],
      glossary: [
        { term: "כתב יתדות", sub: "מערכת כתב", def: "סימנים בצורת טריז ששימשו במערכות הכתב העתיקות של מסופוטמיה, שרדו בעיקר כשהם מוטבעים על לוחות טיט." },
        { term: "אכדית", sub: "שפה", def: "שפה שמית מזרחית נכחדת שדוברה במסופוטמיה העתיקה, שפתם של עלילות גלגמש ואנומה אליש." },
        { term: "פולמוס תיאולוגי", sub: "אמצעי ספרותי", def: "טקסט שנכתב במיוחד כדי לתקוף או להפריך את האמונות הדתיות של תרבות אחרת (למשל, בראשית א' המפריך את אנומה אליש)." },
        { term: "מספרים טיפולוגיים", sub: "מוסכמה ספרותית", def: "מספרים המשמשים למשמעותם הסמלית ולא לערכם המתמטי המילולי, נפוצים ברשימת המלכים השומרית ובשושלות בראשית." }
      ],
      verdict: {
        title: "פסק הדין של הארכיון",
        body: "הראיות הארכיאולוגיות החיצוניות מוכיחות באופן חד-משמעי כי הנרטיבים המקראיים הם עיבודים מאוחרים של מיתוסים קדומים יותר מהמזרח הקרוב הקדום, ולא רשומות היסטוריות של התגלות אלוהית ייחודית. ציר הזמן מוכיח שהטקסטים המקראיים הם הצאצאים, ולא האבות, של המיתולוגיה האזורית.",
        rows: [
          { claim: "התגלות אלוהית מקורית", reality: "עיבוד של מיתוסי המזרח הקדום", diff: "תלות ספרותית", status: "מושאל" },
          { claim: "מבול גלובלי (2348 לפנה\"ס)", reality: "רציפות באבלה ומצרים", diff: "רציפות היסטורית", status: "הופרך" },
          { claim: "תוחלת חיים מופלגת", reality: "טיפולוגיה של רשימת המלכים השומרית", diff: "מוסכמה ספרותית", status: "מיתולוגי" }
        ]
      },
      timeline: [
        ...ARCHIVE_ENTRIES.map(e => ({
          year: e.year,
          dateDisplay: e.dateDisplay,
          title: e.title,
          desc: e.scientificAnalysis,
          type: 'scientific' as const,
          side: 'bottom' as const
        })),
        { year: -4004, dateDisplay: "4004 לפנה\"ס", title: "בריאת העולם המקראית", desc: "התאריך המקראי המסורתי לבריאת היקום (לפי חישובי אשר).", type: "biblical", side: "top" },
        { year: -2348, dateDisplay: "2348 לפנה\"ס", title: "המבול המקראי", desc: "התאריך המקראי המסורתי למבול גלובלי, הסותר ישירות את הרשומות הרציפות באבלה ובמצרים.", type: "biblical", side: "top" },
        { year: -1446, dateDisplay: "1446 לפנה\"ס", title: "יציאת מצרים ומתן תורה", desc: "התאריך המסורתי לקבלת התורה על ידי משה, מאות שנים לאחר שהמיתוסים המסופוטמיים כבר נכתבו.", type: "biblical", side: "top" },
        { year: -586, dateDisplay: "586 לפנה\"ס", title: "גלות בבל", desc: "האליטות של יהודה גולות לבבל, מה שמספק את ההקשר ההיסטורי לשאילה הישירה של מיתוסים בבליים לתוך הטקסט המקראי.", type: "biblical", side: "top" }
      ],
      artifacts: [
        {
          id: "art-ebla",
          name: "לוחות אבלה",
          image: ARCHIVE_SVGS.ebla,
          dating: "2500–2250 לפנה\"ס",
          location: "מוזיאון אידליב, סוריה",
          credit: "נחלת הכלל / ויקישיתוף",
          desc: "בתמונה רואים לוח חמר עתיק מתוך ארכיון שלם (כ-1,800 לוחות) שהתגלה בעיר העתיקה אבלה שבסוריה. הלוחות האלו מתעדים חיי מסחר, חקלאות וכלכלה שוקקים בדיוק בשנים שבהן התנ\"ך טוען שהיה מבול גלובלי שמחה את כל האנושות. העובדה שהעיר אבלה המשיכה להתקיים ולנהל רישומים ללא שום הפרעה, מוכיחה מעל לכל ספק שלא היה מבול עולמי.",
          link: "https://he.wikipedia.org/wiki/%D7%90%D7%91%D7%9C%D7%94"
        },
        {
          id: "art-gilgamesh",
          name: "עלילות גילגמש - לוח 11 (Epic of Gilgamesh - Tablet XI)",
          image: ARCHIVE_SVGS.gilgamesh,
          dating: "כ-2100 לפנה\"ס (מקור שומרי), המאה ה-7 לפנה\"ס (לוח זה)",
          location: "המוזיאון הבריטי, לונדון",
          credit: "Osama Shukir Muhammed Amin FRCP(Glasg), CC BY-SA 4.0",
          desc: "הראיה הארכיאולוגית המכריעה: לוחות חמר המכילים את סיפור המבול המסופוטמי, המתוארכים למאות שנים לפני התגבשות הטקסט המקראי. התארוך הפיזי של הממצא מוכיח כי סיפור המבול היה נחלת הכלל במזרח הקדום הרבה לפני הופעת נח בתנ\"ך.",
          link: "https://www.britishmuseum.org/collection/object/W_K-3375"
        },
        {
          id: "art-skl",
          name: "רשימת המלכים השומרית (מנסרת וולד-בלונדל)",
          image: ARCHIVE_SVGS.skl,
          dating: "כ-1800 לפנה\"ס",
          location: "מוזיאון אשמוליאן, אוקספורד",
          credit: "Fæ, CC BY-SA 3.0",
          desc: "זוהי מנסרת חמר שעליה חרוטה רשימת מלכים משומר העתיקה. הרשימה מחולקת לשניים: מלכים שמלכו 'לפני המבול' (עם תוחלת חיים דמיונית של עשרות אלפי שנים), ומלכים 'אחרי המבול' (שתוחלת החיים שלהם הולכת ויורדת בהדרגה). התבנית הזו זהה לחלוטין לרשימות היוחסין בספר בראשית (למשל מתושלח שחי 969 שנים). זה מוכיח שהגילאים המוגזמים בתנ\"ך אינם היסטוריה אמיתית, אלא סגנון כתיבה ספרותי שהיה מקובל במזרח הקדום כדי לפאר דמויות קדומות.",
          link: "https://collections.ashmolean.org/collection/search/per_page/25/offset/0/sort_by/relevance/object/46083"
        },
        {
          id: "art-palermo",
          name: "אבן פלרמו",
          image: ARCHIVE_SVGS.palermo,
          dating: "כ-2400 לפנה\"ס (הממלכה הקדומה)",
          location: "המוזיאון הארכיאולוגי האזורי אנטוניו סלינס, פלרמו",
          credit: "Bjs, CC BY-SA 4.0",
          desc: "זהו שבר של אבן שחורה גדולה ממצרים העתיקה, שעליה חרוטים אירועים היסטוריים חשובים. בין היתר, האבן מתעדת במדויק את גובה ההצפה השנתית של נהר הנילוס שנה אחר שנה. הרישומים הרציפים האלו, שנופלים בדיוק על התקופה שבה כביכול התרחש המבול של נח, סותרים לחלוטין את האפשרות שהעולם הוצף. המצרים המשיכו למדוד את הנילוס כרגיל, ללא שום זכר לאסון עולמי.",
          link: "https://he.wikipedia.org/wiki/%D7%90%D7%91%D7%9F_%D7%A4%D7%9C%D7%A8%D7%9E%D7%95"
        }
      ]
    }
  },
  {
    id: "m01",
    ac: "em",
    badge: "MODULE 01 — THE CREATION NARRATIVE",
    hero: {
      ey: "// MODULE 01 — FORENSIC SCIENTIFIC ANALYSIS",
      title: "The Creation Myth",
      desc: "A forensic dissection of Genesis 1–2 against the verified findings of cosmology, physics, geology, evolutionary biology, and molecular genetics. Every claim sourced. No apologetics survive.",
      stats: [
        { n: "7", l: "Evidence Cards" },
        { n: "4", l: "Rebuttals" },
        { n: "13.8 Gyr", l: "of Evidence" },
        { n: "×2.3M", l: "Age Discrepancy" }
      ]
    },
    cards: [
      {
        id: "C-01",
        badge: "Chronological Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Cosmic Timeline: 13.8 Billion Years vs. 6,000 Years",
        myth: "Genesis presents the entire cosmos as created across six literal days, each marked by 'evening and morning.' Archbishop Ussher (1654), using the genealogies of Genesis 5 and 11, calculated creation at **4004 BCE** — giving a universe roughly **6,000 years old**.",
        reality: "The **Cosmic Microwave Background (CMB)** is the thermal afterglow of the Big Bang — photons released ~380,000 years after the initial singularity. The Planck satellite (2018) measured this spectrum to yield an age of <span class=\"val\">13.787 ± 0.020 billion years</span>. **Stellar Nucleosynthesis** confirms this: the ratio of hydrogen to helium in the oldest stars matches Big Bang predictions exactly. **Baryon Acoustic Oscillations (BAO)** provide a 'standard ruler' that confirms the same expansion history.",
        dd: "The temperature fluctuations in the CMB (ΔT/T ~ 10⁻⁵) are acoustic oscillations in the primordial plasma. Changing the age to 6,000 years would require rewriting the physics of baryon-photon coupling, nucleosynthesis, and gravitational dynamics. The numeric gap: <span class=\"val\">13,800,000,000 ÷ 6,000 = ×2,300,000</span>. This isn't a minor discrepancy; it's a categorical failure of magnitude.",
        sources: [
          "[Planck Collaboration (2020). Planck 2018 results. VI. Cosmological parameters. Astronomy & Astrophysics, 641, A6.](https://doi.org/10.1051/0004-6361/201833910)",
          "[Bennett, C. L., et al. (2013). Nine-year WMAP observations. ApJS, 208(2), 20.](https://doi.org/10.1088/0067-0049/208/2/20)",
          "[Riess, A. G., et al. (1998). Observational evidence from supernovae for an accelerating universe. AJ, 116(3), 1009.](https://doi.org/10.1086/300499)",
          "[Bond, J. R., et al. (2013). The Atacama Cosmology Telescope. ApJ, 765(1), 55.](https://doi.org/10.1088/0004-637X/765/1/55)"
        ],
        reflection: "Four entirely independent branches of physics converge on 13.8 billion years. If the correct age were 6,000 years, what single mechanism caused all four independent physical processes to produce the same wrong answer consistently?"
      },
      {
        id: "C-02",
        badge: "Physical Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Starlight Problem: Galaxy GN-z11 and the Physics of Light Travel Time",
        myth: "A 6,000-year-old universe requires that every observable astronomical object lies within a sphere of radius 6,000 light-years. The Milky Way alone spans ~100,000 light-years.",
        reality: "Galaxy **GN-z11** has a measured redshift of <span class=\"val\">z = 11.09</span>, corresponding to a **light-travel time of 13.4 billion years**. We are observing that galaxy as it existed when the universe was approximately 400 million years old. Supernova **SN 1987A** provides additional proof: the neutrino burst arrived 3 hours before the optical brightening, exactly as predicted by core-collapse physics.",
        dd: "As the universe expands, photon wavelengths stretch proportionally. A redshift of z = 11.09 means the universe has expanded by a factor of 12.09 since that light was emitted. The Omphalos response ('God created the light in transit') means GN-z11 never existed; an entire galaxy was fabricated as a prop.",
        sources: [
          "[Oesch, P. A., et al. (2016). A remarkably luminous galaxy at z=11.1 measured with Hubble Space Telescope. ApJ, 819(2), 129.](https://doi.org/10.3847/0004-637X/819/2/129)",
          "[NIST CODATA (2018). Fundamental Physical Constants.](https://physics.nist.gov/cuu/Constants/)",
          "[Hirata, K., et al. (1987). Observation of a neutrino burst from the supernova SN1987A. PRL, 58(14), 1490.](https://doi.org/10.1103/PhysRevLett.58.1490)",
          "[Bunker, A. J., et al. (2023). JADES: NIRSpec spectroscopy of luminous galaxies. A&A, 677, A88.](https://doi.org/10.1051/0004-6361/202346159)"
        ],
        reflection: "The light from GN-z11 has been traveling for 13.4 billion years. Which physical law governing electromagnetism permits that photon to have traveled for only 6,000 years?"
      },
      {
        id: "C-03",
        badge: "Physical Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Light Before Luminaries: Day 1 vs. Day 4 — A Mechanistic Failure",
        myth: "Genesis 1:3 — 'Let there be light' — occurs on Day One. The Sun, Moon, and stars are not created until Day Four. Three full cycles of 'evening and morning' are recorded before any astronomical body exists.",
        reality: "Visible light is electromagnetic radiation produced by energetic processes like stellar nuclear fusion. There is no physical mechanism that generates coherent, directional, cyclically-alternating visible light capable of sustaining a day/night cycle without a stellar radiation source.",
        dd: "The 'primordial-light' apologetic proposes a special non-solar light. From a physics standpoint, this would need a defined energy source and a spatial configuration that produces alternating illumination. In reality, the first photons were the CMB photons released ~380,000 years after the Big Bang — diffuse microwave radiation, not day-illuminating light.",
        sources: [
          "[Griffiths, D. J. (2017). Introduction to Electrodynamics (4th ed.). Cambridge University Press.](https://www.cambridge.org/highereducation/books/introduction-to-electrodynamics/9718F33544747A9502844116A8C11776)",
          "[Bahcall, J. N., et al. (2001). Solar Models: Current Epoch and Time Dependences. ApJ, 555(2), 990.](https://doi.org/10.1086/321493)",
          "[Fixsen, D. J. (2009). The Temperature of the Cosmic Microwave Background. ApJ, 707(2), 916.](https://doi.org/10.1088/0004-637X/707/2/916)"
        ],
        reflection: "The evening-morning formula defines a solar day. On Days 1-3, no stellar light source exists. Which physical configuration produces a cyclically-alternating day/night cycle on a planetary surface with no star present?"
      },
      {
        id: "C-04",
        badge: "Biological Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Plants Before the Sun: Thermal Collapse and Photosynthetic Necessity",
        myth: "On Day Three, God creates mature, fruit-bearing trees. The Sun is not created until Day Four. The gap is explicitly one full calendar day.",
        reality: "Fruit trees are obligate photoautotrophs. Without solar photons, the light-dependent reactions cannot proceed, and the organism exhausts its carbohydrate reserves. More critically, without solar irradiance, Earth's surface temperature would collapse to approximately <span class=\"val\">−18°C</span> globally within days.",
        dd: "Earth's average surface temperature without the Sun can be calculated from the Stefan-Boltzmann law. The equilibrium temperature drops to ~2.7 K. Even granting a miraculous reprieve, no fruit tree completes its development cycle in 24 hours. The claim is impossible on both metabolic and thermal grounds.",
        sources: [
          "[Blankenship, R. E. (2014). Molecular Mechanisms of Photosynthesis (2nd ed.). John Wiley & Sons.](https://www.wiley.com/en-us/Molecular+Mechanisms+of+Photosynthesis%2C+2nd+Edition-p-9781405189750)",
          "[Nobel, P. S. (2009). Physicochemical and Environmental Plant Physiology (4th ed.). Academic Press.](https://www.sciencedirect.com/book/9780123741431/physicochemical-and-environmental-plant-physiology)",
          "[Kasting, J. F., & Catling, D. (2003). Evolution of a Habitable Planet. ARA&A, 41(1), 429-463.](https://doi.org/10.1146/annurev.astro.41.071601.170049)"
        ],
        reflection: "By what biological mechanism does a mature fruit tree survive one day at −18°C with no photosynthesis — and by what mechanism does it develop to maturity in zero photosynthetic time?"
      },
      {
        id: "C-05",
        badge: "Cosmological Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Rakia (Firmament): Solid-Dome Cosmology vs. Physical Reality",
        myth: "God creates the Rakia (רָקִיעַ) to separate 'waters above' from 'waters below.' Sun, Moon, and stars are placed within it. **Genesis 7:11** states the 'windows of heaven' (אֲרֻבּוֹת הַשָּׁמַיִם) opened to release the Flood. **Job 37:18** describes the sky as 'hard as a molten mirror.'",
        reality: "The Hebrew root **ר.ק.ע (raqa)** means to hammer a thin metal plate flat. The Rakia is understood as a solid, hemispherical dome supported by 'pillars of the earth' (**Job 9:6**). This is the standard Bronze Age Near Eastern cosmological architecture (Babylonian Enuma Elish, Egyptian Nut). Physical reality: Earth's atmosphere is a gaseous envelope; above it lies a vacuum. There is no solid structure, no windows, and no 'waters above' the stars.",
        dd: "The Rakia is structural to the creation sequence. Its exact parallel in Enuma Elish (where Marduk splits Tiamat's body to create the sky) is direct evidence that Genesis was borrowed from the shared intellectual culture of Iron Age Near Eastern civilizations. A document of divine revelation would not describe a fictitious solid dome using Babylonian construction vocabulary.",
        sources: [
          "[Walton, J. H. (2001). Genesis (The NIV Application Commentary). Zondervan.](https://zondervanacademic.com/products/genesis-1)",
          "[Heidel, A. (1951). The Babylonian Genesis: The Story of Creation (2nd ed.). University of Chicago Press.](https://press.uchicago.edu/ucp/books/book/chicago/B/bo3614271.html)",
          "[NOAA/NASA (1976). U.S. Standard Atmosphere, 1976.](https://ntrs.nasa.gov/citations/19770009539)"
        ],
        reflection: "If Genesis were a document of unique supernatural revelation, why does it describe the same fictitious solid dome using the same construction vocabulary as its Babylonian neighbors?"
      },
      {
        id: "C-06",
        badge: "Definitive Genomic Refutation",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Chromosome 2 Fusion: The Molecular Scar of Common Ancestry",
        myth: "Humans were created as an entirely distinct species. Under independent special creation, the human genome should carry no structural evidence of chromosomal derivation from ape ancestry.",
        reality: "Great apes have 48 chromosomes; humans have 46. Evolutionary theory predicts two ancestral ape chromosomes fused. Human chromosome 2 contains a cluster of **internal telomeric repeats** at 2q13 and a **vestigial centromere** at 2q21 — exactly where predicted.",
        dd: "The fusion site sequence (chr2:114,142,980–114,143,180) shows head-to-head joining of two ancestral telomeric arrays. This is a directly readable molecular scar in every human genome. It has only one coherent explanation: chromosome fusion in an ancestor shared with the great apes.",
        sources: [
          "[Ijdo, J. W., et al. (1991). Origin of human chromosome 2: an ancestral telomere-telomere fusion. PNAS, 88(20), 9051-9055.](https://doi.org/10.1073/pnas.88.20.9051)",
          "[Fan, Y., et al. (2002). Genomic Structure and Evolution of the Ancestral Chromosome Fusion Site in 2q13-2q14.1. Genomics, 79(1), 134-142.](https://doi.org/10.1006/geno.2001.6675)",
          "[Hillier, L. W., et al. (2005). Generation and annotation of the DNA sequences of human chromosomes 2 and 4. Nature, 434(7034), 724-731.](https://doi.org/10.1038/nature03466)"
        ],
        reflection: "If humans were independently created, why does every human being carry this precise chromosomal scar at this exact genomic address?"
      },
      {
        id: "C-07",
        badge: "Definitive Genomic Refutation",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Endogenous Retroviruses: 200,000+ Shared Viral Scars",
        myth: "Humans and chimpanzees were independently created. Genomic similarity is explained by 'common design' rather than common descent.",
        reality: "**Endogenous Retroviruses (ERVs)** are remnants of ancient viral infections in germ cells. Humans and chimpanzees share over **200,000 ERV insertion sites at identical genomic loci**. The probability of this occurring independently is approximately <span class=\"val\">(1/3×10⁹)^200,000</span>.",
        dd: "ERVs are degenerated viral remnants in non-coding regions with no design rationale. Their nested hierarchical distribution across primates mirrors the evolutionary tree. They are fossils in DNA, telling the same story as the bone fossils in the ground.",
        sources: [
          "[Levin, H. L., & Moran, J. V. (2011). Dynamic interactions between transposable elements and their hosts. Nature Reviews Genetics, 12(9), 615-627.](https://doi.org/10.1038/nrg3030)",
          "[Villarreal, L. P. (2004). Can viruses make us human? Proceedings of the American Philosophical Society, 148(3), 296-323.](https://www.jstor.org/stable/1558158)",
          "[HERVd: Human Endogenous Retrovirus Database.](https://herv.imp.ac.at/)"
        ],
        reflection: "What was the design rationale for inserting 200,000 identical, non-functional retroviral remnants at identical positions in both human and chimp genomes?"
      }
    ],
    rebuttals: [
      {
        id: "R-01",
        claim: "The Day-Age Theory: 'A day equals 1,000 years' (Psalm 90:4)",
        pts: [
          "**Arithmetic failure:** 6,000 years is still not 13.8 billion years. It closes only 0.00004% of the gap.",
          "**Genre error:** Psalm 90:4 is poetry using a simile ('like a day'), not a lexical definition for narrative prose.",
          "**Syntactic constraint:** In Hebrew, 'yom' with an ordinal number invariably denotes a 24-hour day.",
          "**Internal self-defeat:** Extending the timescale makes the sequencing problem (plants before sun) even worse."
        ],
        fallacy: "Equivocation"
      },
      {
        id: "R-02",
        claim: "The Omphalos Hypothesis: 'God created the universe appearing old'",
        pts: [
          "**Unfalsifiability:** A claim immune to all possible refutation is not a scientific hypothesis.",
          "**The SN 1987A argument:** Under Omphalos, God fabricated an actively unfolding physical event (supernova) with causally consistent neutrino signatures — an ongoing deception.",
          "**Epistemological self-destruction:** If God fabricates evidence, we cannot establish any fact, including the authenticity of the Bible itself."
        ],
        fallacy: "Ad hoc reasoning + Unfalsifiable hypothesis"
      },
      {
        id: "R-03",
        claim: "'Science is just a theory and changes all the time'",
        pts: [
          "**Definitional equivocation:** In science, a 'theory' is a robust explanatory framework, not a guess.",
          "**Self-correction is a virtue:** A system that revises conclusions based on evidence is more reliable than dogma.",
          "**Selective skepticism:** Those who invoke this against evolution still rely on antibiotics and GPS based on the same epistemic foundations."
        ],
        fallacy: "Equivocation on 'theory' + Special Pleading"
      },
      {
        id: "R-04",
        claim: "'Genesis is poetry/theology, not a science textbook'",
        pts: [
          "**Concession of the debate:** If Genesis makes no factual claims, it cannot be used to support creationism.",
          "**Genre evidence:** Genesis 1 is written in wayyiqtol — sequential historical narrative prose, not allegory.",
          "**Historical anachronism:** This 'framework interpretation' is a post-Darwinian accommodation, not an ancient tradition."
        ],
        fallacy: "Retroactive Reframing"
      }
    ],
    glossary: [
      {
        term: "Rakia (רָקִיעַ)",
        sub: "Biblical Hebrew | Root: ר.ק.ע — to beat flat",
        def: "The technical term in Genesis 1 for the solid overhead dome. The root raqa means to hammer metal flat — a metallurgical construction term, not a poetic image."
      },
      {
        term: "Wayyiqtol (וַיִּקְטֹל)",
        sub: "Biblical Hebrew grammar",
        def: "The standard narrative past tense in Biblical Hebrew. Its systematic use in Genesis 1 signals that the author was narrating a sequence of events that occurred."
      },
      {
        term: "U-Pb Concordia Dating",
        sub: "Geochronology | Precision ±0.2%",
        def: "Radiometric dating using two simultaneous decay chains in zircon crystals. Jack Hills zircons: 4.404 ± 0.008 Gyr."
      },
      {
        term: "ERV — Endogenous Retrovirus",
        sub: "Molecular genetics",
        def: "A retrovirus that integrated its DNA into a host germ cell. Humans and chimps share 200,000+ identical loci."
      },
      {
        term: "Chromosome 2 Fusion",
        sub: "Human cytogenetics",
        def: "The molecular scar at 2q13–14.1 proving humans share a common ancestor with great apes."
      },
      {
        term: "CMB — Cosmic Microwave Background",
        sub: "Cosmology",
        def: "The thermal afterglow of the Big Bang, yielding an age of 13.787 ± 0.020 Gyr."
      }
    ],
    verdict: {
      title: "Bronze Age Cosmology vs. 21st-Century Reality",
      body: "Genesis 1–2 is a document produced by Iron Age authors. It fails at every measurable point of contact with physical reality. The universe is not 6,000 years old. There was no solid dome. Humans carry a chromosomal fusion scar at chr2:114,142,980. The apologetic defenses are strategies for protecting a prior commitment, not conclusions derived from evidence.",
      rows: [
        { claim: "Universe ~6,000 years old", reality: "13.8 billion years", diff: "×2,300,000", status: "FALSIFIED" },
        { claim: "Earth ~6,000 years old", reality: "4.54 billion years", diff: "×750,000", status: "FALSIFIED" },
        { claim: "Light before stars", reality: "No physical mechanism", diff: "Categorical", status: "IMPOSSIBLE" },
        { claim: "Plants before Sun", reality: "Thermal collapse to −18°C", diff: "Categorical", status: "IMPOSSIBLE" },
        { claim: "Solid sky-dome", reality: "Gaseous atmosphere", diff: "Categorical", status: "NON-EXISTENT" },
        { claim: "Independent human creation", reality: "Chromosome 2 fusion scar", diff: "Direct genomic", status: "FALSIFIED" }
      ]
    },
    he: {
      badge: "מודול 01 — נרטיב הבריאה",
      hero: {
        ey: "// מודול 01 — ניתוח מדעי פורנזי",
        title: "מיתוס הבריאה",
        desc: "ניתוח פורנזי של בראשית א'-ב' אל מול הממצאים המאומתים של קוסמולוגיה, פיזיקה, גיאולוגיה, ביולוגיה אבולוציונית וגנטיקה מולקולרית. כל טענה מגובה במקורות. שום אפולוגטיקה לא שורדת.",
        stats: [
          { n: "7", l: "כרטיסי ראיות" },
          { n: "4", l: "הפרכות" },
          { n: "13.8 מיליארד", l: "שנות ראיות" },
          { n: "פי 2.3 מיליון", l: "פער גילאים" }
        ]
      },
      cards: [
        {
          id: "C-01",
          title: "ציר הזמן הקוסמי: 13.8 מיליארד שנה מול 6,000 שנה",
          myth: "ספר בראשית מציג את היקום כולו כנברא בשישה ימים ליטרליים. הארכיבישוף אשר (1654) חישב את הבריאה לשנת **4004 לפנה\"ס** — מה שנותן יקום בן כ-**6,000 שנה**.",
          reality: "**קרינת הרקע הקוסמית (CMB)** היא ה'זוהר' התרמי של המפץ הגדול. לוויין פלאנק (2018) מדד גיל של <span class=\"val\">13.787 ± 0.020 מיליארד שנה</span>. **נוקלאוסינתזה כוכבית** מאששת זאת: היחס בין מימן להליום בכוכבים העתיקים ביותר תואם בדיוק את תחזיות המפץ הגדול. **תנודות אקוסטיות באריוניות (BAO)** מספקות 'סרגל סטנדרטי' המאשר את אותה היסטוריית התפשטות.",
          dd: "שינוי הגיל ל-6,000 שנה ידרוש כתיבה מחדש של כל הפיזיקה המוכרת, כולל דינמיקה גרביטציונית ופיזיקה גרעינית. הפער המספרי: <span class=\"val\">13,800,000,000 ÷ 6,000 = פי 2,300,000</span>. זהו כשל קטגורי של סדרי גודל.",
          reflection: "ארבעה ענפי פיזיקה עצמאיים לחלוטין מתכנסים ל-13.8 מיליארד שנה. אם הגיל היה 6,000 שנה, כיצד כולם הגיעו לאותה טעות בדיוק?"
        },
        {
          id: "C-02",
          title: "בעיית אור הכוכבים: גלקסיית GN-z11 ומהירות האור",
          myth: "יקום בן 6,000 שנה מחייב שכל עצם אסטרונומי נמצא בטווח של 6,000 שנות אור. שביל החלב לבדו רחב פי 16 מזה.",
          reality: "גלקסיית **GN-z11** נמצאת במרחק של **13.4 מיליארד שנות אור**. אנו צופים בה כפי שהייתה כשהיקום היה בן 400 מיליון שנה בלבד. סופרנובה **SN 1987A** מספקת הוכחה נוספת.",
          dd: "התשובה האפולוגטית ('אלוהים ברא את האור בדרכו') משמעותה שגלקסיית GN-z11 מעולם לא הייתה קיימת; גלקסיה שלמה פוברקה כתפאורה.",
          reflection: "האור מ-GN-z11 נוסע במשך 13.4 מיליארד שנה. איזה חוק פיזיקלי מאפשר לפוטון הזה לעבור את המרחק ב-6,000 שנה בלבד?"
        },
        {
          id: "C-03",
          title: "אור לפני המאורות: יום 1 מול יום 4 — כשל מכני",
          myth: "בראשית א':3 — 'יהי אור' — מתרחש ביום הראשון. השמש, הירח והכוכבים נבראים רק ביום הרביעי.",
          reality: "אור נראה הוא קרינה אלקטרומגנטית המיוצרת בתהליכים כמו היתוך גרעיני כוכבי. אין מנגנון פיזיקלי המייצר מחזור יום/לילה ללא מקור קרינה כוכבי.",
          dd: "האפולוגטיקה של 'אור קדמוני' חסרת בסיס פיזיקלי. במציאות, הפוטונים הראשונים היו קרינת מיקרוגל מפוזרת, לא אור המאיר יום.",
          reflection: "נוסחת 'ערב ובוקר' מגדירה יום שמשי. בימים 1-3 אין מקור אור כוכבי. איזה מנגנון מייצר מחזור יום/לילה ללא כוכב?"
        },
        {
          id: "C-04",
          title: "צמחים לפני השמש: קריסה תרמית והכרח פוטוסינתטי",
          myth: "ביום השלישי נבראים עצי פרי. השמש נבראת רק ביום הרביעי. הפער הוא יום קלנדרי מלא.",
          reality: "עצי פרי זקוקים לפוטוסינתזה. ללא קרינת שמש, הטמפרטורה על פני כדור הארץ הייתה צונחת ל-**18°C-** תוך ימים ספורים.",
          dd: "שום עץ פרי לא משלים מחזור התפתחות ב-24 שעות. הטענה בלתי אפשרית הן מבחינה מטבולית והן מבחינה תרמית.",
          reflection: "באיזה מנגנון ביולוגי שורד עץ פרי בטמפרטורה של 18°C- ללא פוטוסינתזה — וכיצד הוא מגיע לבשלות תוך אפס זמן?"
        },
        {
          id: "C-05",
          title: "הרקיע: קוסמולוגיית כיפה מוצקה מול מציאות פיזיקלית",
          myth: "אלוהים בורא את הרקיע להפריד בין 'מים מעל' ל'מים מתחת'. השמש והכוכבים מוצבים בתוכו. **בראשית ז':11** מציין כי 'ארובות השמיים' נפתחו לשחרור המבול. **איוב ל\"ז:18** מתאר את השחקים כ'חזקים כראי מוצק'.",
          reality: "השורש **ר.ק.ע** משמעותו ריקוע מתכת דקה. הרקיע נתפס ככיפה מוצקה הנתמכת על ידי 'עמודי ארץ' (**איוב ט':6**). זוהי ארכיטקטורה סטנדרטית של תקופת הברונזה (אנומה אליש). במציאות: האטמוספירה היא מעטפת גזית; מעליה שורר ריק. אין מבנה מוצק, אין חלונות ואין 'מים מעל' לכוכבים.",
          dd: "ההקבלה המדויקת לאנומה אליש (שם מרדוך חוצה את גופת תיאמת ליצירת השמיים) היא ראיה ישירה לכך שבראשית הושאל מהתרבות המשותפת של המזרח הקרוב. מסמך של התגלות אלוהית לא היה מתאר כיפה מוצקה פיקטיבית במונחי בנייה בבליים.",
          reflection: "אם בראשית הוא התגלות ייחודית, מדוע הוא מתאר את אותה כיפה מוצקה פיקטיבית באותם מונחים של שכניו הבבלים?"
        },
        {
          id: "C-06",
          title: "איחוי כרומוזום 2: הצלקת המולקולרית של מוצא משותף",
          myth: "בני האדם נבראו כמין נפרד לחלוטין. הגנום האנושי לא אמור לשאת עדות למקור מקופי אדם.",
          reality: "לקופי אדם יש 48 כרומוזומים; לבני אדם 46. כרומוזום 2 האנושי מכיל **שאריות טלומרים פנימיות** ו**צנטרומר מנוון** — בדיוק היכן שנחזה איחוי.",
          dd: "זוהי צלקת מולקולרית הניתנת לקריאה בכל גנום אנושי. יש לה רק הסבר עקבי אחד: איחוי כרומוזומים באב קדמון משותף עם קופי האדם הגדולים.",
          reflection: "אם בני האדם נבראו בנפרד, מדוע כל אדם נושא את הצלקת הכרומוזומלית המדויקת הזו בכתובת הגנטית הזו?"
        },
        {
          id: "C-07",
          title: "רטרו-וירוסים אנדוגניים: 200,000+ צלקות ויראליות משותפות",
          myth: "בני אדם ושימפנזים נבראו בנפרד. דמיון גנטי מוסבר על ידי 'תכנון משותף' ולא מוצא משותף.",
          reality: "**ERVs** הם שאריות של זיהומים ויראליים עתיקים. בני אדם ושימפנזים חולקים מעל **200,000 אתרי החדרת ERV במיקומים זהים**. ההסתברות שזה יקרה בנפרד היא אפסית.",
          dd: "ERVs הם מאובנים ב-DNA, המספרים את אותו סיפור כמו מאובני העצמות באדמה. הפריסה שלהם על פני הפרימטים משקפת בדיוק את העץ האבולוציוני.",
          reflection: "מה היה ההיגיון התכנוני בהחדרת 200,000 שאריות ויראליות לא תפקודיות במיקומים זהים בדיוק בגנום האנושי ובגנום השימפנזה?"
        }
      ],
      rebuttals: [
        {
          id: "R-01",
          claim: "תיאוריית יום-עידן: 'יום שווה 1,000 שנה' (תהילים צ':4)",
          pts: [
            "**כשל אריתמטי:** 6,000 שנה הם עדיין לא 13.8 מיליארד שנה. זה סוגר רק 0.00004% מהפער.",
            "**טעות בז'אנר:** תהילים צ':4 הוא שירה המשתמשת בדימוי, לא הגדרה מילונית לפרוזה נרטיבית.",
            "**אילוץ תחבירי:** בעברית מקראית, 'יום' עם מספר סידורי מציין תמיד יום של 24 שעות.",
            "**כשל פנימי:** הארכת ציר הזמן מחמירה את בעיית הרצף (צמחים לפני שמש)."
          ],
          fallacy: "אקוויווקציה (כפל משמעות)"
        },
        {
          id: "R-02",
          claim: "היפותזת אומפלוס: 'אלוהים ברא את היקום כשהוא נראה עתיק'",
          pts: [
            "**חוסר יכולת הפרכה:** טענה החסינה מכל הפרכה אינה היפותזה מדעית.",
            "**טיעון הסופרנובה:** לפי גישה זו, אלוהים פברק אירוע פיזיקלי שלם (סופרנובה) — הונאה מתמשכת.",
            "**הרס אפיסטמולוגי:** אם אלוהים מפברק ראיות, איננו יכולים לבסס שום עובדה, כולל אמיתות המקרא עצמו."
          ],
          fallacy: "טיעון אד-הוק"
        },
        {
          id: "R-03",
          claim: "תיאוריית הפער: 'יש פער זמן בין בראשית א':1 ל-א':2'",
          pts: [
            "**דקדוק:** בראשית א':1 הוא פסוקית זמן תלויה ('בראשית ברוא...'), לא משפט עצמאי המאפשר פער.",
            "**הקשר:** הטקסט מתאר את המצב ההתחלתי כ'תוהו ובוהו', לא כבריאה קודמת שנהרסה.",
            "**אין ראיות:** אין שום עדות גיאולוגית ל'מבול של לוציפר' או לשכבת הרס קדם-אדמית."
          ],
          fallacy: "אייזגזה (קריאה לתוך הטקסט)"
        },
        {
          id: "R-04",
          claim: "'המדע משתנה כל הזמן, אך דבר אלוהים נצחי'",
          pts: [
            "**התכנסות:** הדיסציפלינות המדעיות מתכנסות לאותו ציר זמן (13.8 מיליארד שנה), לא מתבדרות.",
            "**מיתוס סטטי:** הקוסמולוגיה המקראית (כיפה מוצקה, יסודות ארץ שטוחה) נותרה סטטית מאז תקופת הברונזה והופרכה.",
            "**תיקון עצמי:** המדע מתקן את עצמו; האפולוגטיקה מפרשת מחדש את הטקסט ללא הרף כדי להתאים לעובדות חדשות."
          ],
          fallacy: "תחנונים מיוחדים (Special Pleading)"
        }
      ],
      glossary: [
        {
          term: "רקיע",
          sub: "עברית מקראית | שורש: ר.ק.ע",
          def: "המונח הטכני בבראשית א' לכיפה המוצקה מעל הראש. השורש ר.ק.ע משמעותו ריקוע מתכת — מונח מתחום המטלורגיה."
        },
        {
          term: "Wayyiqtol (וַיִּקְטֹל)",
          sub: "דקדוק עברית מקראית",
          def: "זמן העבר הנרטיבי הסטנדרטי. השימוש השיטתי בו בבראשית א' מעיד על כוונת המחבר לתאר רצף אירועים שהתרחשו."
        },
        {
          term: "CMB",
          sub: "קוסמולוגיה",
          def: "קרינת הרקע הקוסמית, ה'זוהר' התרמי של המפץ הגדול, המעידה על גיל של 13.8 מיליארד שנה."
        },
        {
          term: "אנומה אליש",
          sub: "אפוס בבלי",
          def: "מיתוס בריאה שבו מרדוך חוצה את תיאמת ליצירת השמיים, מקביל ל'תהום' ולרקיע בבראשית."
        },
        {
          term: "קונקורדיזם",
          sub: "אפולוגטיקה",
          def: "הניסיון לאלץ טקסטים מקראיים להתיישר עם המדע המודרני, לרוב על ידי הגדרה מחדש של מילים (למשל, 'יום' = 'עידן')."
        }
      ],
      verdict: {
        title: "קוסמולוגיה של תקופת הברונזה מול מציאות המאה ה-21",
        body: "בראשית א'-ב' הוא מסמך שנכתב על ידי מחברים מתקופת הברזל. הוא נכשל בכל נקודת מגע עם המציאות הפיזיקלית. היקום אינו בן 6,000 שנה. לא הייתה כיפה מוצקה. בני האדם נושאים צלקת של איחוי כרומוזומלי. ההגנות האפולוגטיות הן אסטרטגיות להגנה על מחויבות מוקדמת, לא מסקנות הנובעות מהראיות.",
        rows: [
          { claim: "יקום בן ~6,000 שנה", reality: "13.8 מיליארד שנה", diff: "פי 2,300,000", status: "הופרך" },
          { claim: "כדור הארץ בן ~6,000 שנה", reality: "4.54 מיליארד שנה", diff: "פי 750,000", status: "הופרך" },
          { claim: "אור לפני כוכבים", reality: "אין מנגנון פיזיקלי", diff: "קטגורי", status: "בלתי אפשרי" },
          { claim: "צמחים לפני שמש", reality: "קריסה תרמית ל-18°C-", diff: "קטגורי", status: "בלתי אפשרי" },
          { claim: "כיפת שמיים מוצקה", reality: "אטמוספירה גזית", diff: "קטגורי", status: "לא קיים" },
          { claim: "בריאה אנושית נפרדת", reality: "צלקת איחוי כרומוזום 2", diff: "גנטי ישיר", status: "הופרך" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "אנומה אליש (לוח IV)",
            sourceDate: "המאה ה-18 לפנה\"ס",
            biblical: "בראשית א':6-7",
            biblicalDate: "המאה ה-6 לפנה\"ס",
            sourceText: "הוא <mark>חצה אותה לשניים</mark> כצדף: חציה האחד כונן <mark>כרקיע השמיים</mark>. הוא מתח את עורה והציב שומרים, וציווה עליהם לבל יניחו <mark>למימיה לחמוק</mark>.",
            biblicalText: "וַיֹּאמֶר אֱלֹהִים יְהִי <mark>רָקִיעַ בְּתוֹךְ הַמָּיִם</mark> וִיהִי <mark>מַבְדִּיל בֵּין מַיִם לָמָיִם</mark>. וַיַּעַשׂ אֱלֹהִים אֶת הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין <mark>הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ</mark>."
          }
        ],
        chronology: "המקור הכוהני (P), המכיל את בראשית א', מציג תלות לשונית ותמטית ברורה בקוסמוגוניה הבבלית. הוא חובר ככל הנראה במהלך או אחרי גלות בבל (המאה ה-6 לפנה\"ס), מאות שנים אחרי המקורות המסופוטמיים.",
        physicalEvidence: "לוחות החרס של אנומה אליש מספקים את התבנית הפיזית לרקיע המקראי. בנוסף, **קרינת הרקע הקוסמית (CMB)** ו**זמן נסיעת האור** מגלקסיות רחוקות (כמו אנדרומדה, 2.5 מיליון שנות אור) מהווים עדות פיזיקלית חותכת ליקום בן 13.8 מיליארד שנה, בניגוד מוחלט ללוח הזמנים המקראי.",
        additionalSources: [
          "[Enns, P. (2012). The Evolution of Adam. Brazos Press.](https://www.google.com/search?q=Enns+The+Evolution+of+Adam)",
          "[Friedman, R. E. (2003). The Bible with Sources Revealed. HarperOne.](https://www.google.com/search?q=Friedman+The+Bible+with+Sources+Revealed)",
          "[Dalley, S. (2000). Myths from Mesopotamia. Oxford University Press.](https://global.oup.com/academic/product/myths-from-mesopotamia-9780199538362)"
        ]
      }
    },
    forensics: {
      parallelism: [
        {
          source: "Enuma Elish (Tablet IV)",
          sourceDate: "18th Century BCE",
          biblical: "Genesis 1:6-7",
          biblicalDate: "6th Century BCE",
          sourceText: "He <mark>split her like a shellfish into two parts</mark>: Half of her he set up and made as a <mark>covering, heaven</mark>. He stretched out the hide and assigned watchmen, and ordered them not to let <mark>her waters escape</mark>.",
          biblicalText: "And God said, 'Let there be a <mark>vault between the waters</mark> to <mark>separate water from water</mark>.' So God made the vault and separated the water under the vault from the <mark>water above it</mark>."
        }
      ],
      chronology: "The Priestly source (P), which contains Genesis 1, shows clear linguistic and thematic dependency on Babylonian cosmogony, likely composed during or after the Babylonian Exile (6th century BCE), centuries after the Mesopotamian originals.",
      physicalEvidence: "The Enuma Elish clay tablets provide the physical template for the biblical firmament. Additionally, the **Cosmic Microwave Background (CMB)** radiation and **starlight travel time** from distant galaxies (e.g., Andromeda, 2.5 million light-years away) provide conclusive physical evidence for a 13.8 billion-year-old universe, directly refuting the biblical chronology.",
      additionalSources: [
        "[Enns, P. (2012). The Evolution of Adam. Brazos Press.](https://www.google.com/search?q=Enns+The+Evolution+of+Adam)",
        "[Friedman, R. E. (2003). The Bible with Sources Revealed. HarperOne.](https://www.google.com/search?q=Friedman+The+Bible+with+Sources+Revealed)",
        "[Dalley, S. (2000). Myths from Mesopotamia. Oxford University Press.](https://global.oup.com/academic/product/myths-from-mesopotamia-9780199538362)"
      ]
    }
  },
  {
    id: "m02",
    ac: "bl",
    badge: "MODULE 02 — THE GLOBAL FLOOD",
    hero: {
      ey: "// MODULE 02 — FORENSIC SCIENTIFIC ANALYSIS",
      title: "Noah's Flood",
      desc: "A forensic dissection of Genesis 6–9 against naval engineering physics, biogeography, population genetics, and comparative mythology.",
      stats: [
        { n: "5", l: "Evidence Cards" },
        { n: "4", l: "Rebuttals" },
        { n: "2348 BCE", l: "No Genomic Bottleneck" },
        { n: "1,200+", l: "Years Before Genesis" }
      ]
    },
    cards: [
      {
        id: "F-01",
        badge: "Engineering Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Engineering Limits of Wood: Hogging, Sagging, and Structural Collapse",
        myth: "Genesis 6:15 specifies the Ark's dimensions: 300 cubits (~137m). It survived a year-long global storm with waves capable of covering mountains.",
        reality: "The **USS Wyoming (100m)** was the largest wooden vessel ever built; it required continuous steam pumping and eventually sank because wood lacks the stiffness to maintain structural integrity at that scale. The Ark's **bending moment** (the force trying to snap the hull in half) scales as the square of ship length. At 137m, the Ark would experience **hogging and sagging** stresses <span class=\"val-bl\">1.9× greater</span> than the Wyoming.",
        dd: "Wooden hulls are held together by friction and joinery. In heavy seas, the planks 'work' (slide against each other), causing catastrophic leaks. Noah's four-man Bronze Age crew had no iron reinforcement, diagonal bracing, or industrial joinery. The Ark as specified is an engineering impossibility.",
        sources: [
          "[Benford, H., & Ardell, J. (2006). The structural limits of wooden ships. Naval Engineers Journal.](https://www.google.com/search?q=Benford+Ardell+structural+limits+wooden+ships)",
          "[Chapelle, H. I. (1994). The History of the American Sailing Navy. W. W. Norton & Company.](https://www.google.com/search?q=Chapelle+History+of+the+American+Sailing+Navy)",
          "[Bass, G. F. (2004). A History of Seafaring Based on Underwater Archaeology. Walker & Company.](https://www.google.com/search?q=Bass+History+of+Seafaring+Based+on+Underwater+Archaeology)"
        ],
        reflection: "The USS Wyoming sank at 100m. The Ark is 137m. Which engineering principle allows a Bronze Age wooden hull to outperform 20th-century industrial shipbuilding?"
      },
      {
        id: "F-02",
        badge: "Logistical Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Biogeography & Logistics: The Marsupial Fossil Gap",
        myth: "All animal life was collected by Noah and released to repopulate the globe from Mount Ararat.",
        reality: "Accommodating 8.7 million species would require a vessel <span class=\"val-bl\">1,000 times the volume</span> of the Ark. **Marsupials** (kangaroos, koalas) are endemic only to Australia. Under the Ark model, they migrated 14,000 km from Ararat to Australia without leaving a single fossil trace in Asia or Indonesia, and without a single non-marsupial predator following them.",
        dd: "Marsupials are isolated in Australia due to 50 million years of continental drift. If they migrated from Ararat 4,373 years ago, we should find thousands of 'roadkill' fossils along the route. We find zero. The biogeographic distribution of life is a direct refutation of a single-point dispersal event.",
        sources: [
          "[Mora, C., et al. (2011). How Many Species Are There on Earth and in the Ocean? PLoS Biology, 9(8), e1001127.](https://doi.org/10.1371/journal.pbio.1001127)",
          "[Wilson, E. O. (2001). The Diversity of Life. W. W. Norton & Company.](https://www.google.com/search?q=Wilson+The+Diversity+of+Life)",
          "[Flannery, T. F. (1994). The Future Eaters: An Ecological History of the Australasian Lands and People. Reed Books.](https://www.google.com/search?q=Flannery+The+Future+Eaters)"
        ],
        reflection: "How do you explain the total absence of marsupial remains across 14,000 km of migration route in the post-Flood fossil record?"
      },
      {
        id: "F-03",
        badge: "Genomic Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Genomic Bottleneck: PSMC Analysis Refutes 8 Survivors",
        myth: "The entire human race descended from eight survivors in 2348 BCE.",
        reality: "**PSMC analysis** of human genomes shows the population never dropped below <span class=\"val-bl\">10,000 individuals</span> in the last 200,000 years. A bottleneck to 8 would leave an unmistakable signature of extreme loss of heterozygosity. No such signature exists.",
        dd: "Inbreeding depression from 8 founders would devastate the population within 5 generations. The global human population's robust genetic diversity is incompatible with an 8-individual founding event 4,373 years ago.",
        sources: [
          "[Li, H., & Durbin, R. (2011). Inference of human population history from individual whole-genome sequences. Nature, 475(7357), 493-496.](https://doi.org/10.1038/nature10231)",
          "[Hammer, M. F., et al. (2011). Genetic evidence for archaic admixture in Africa. PNAS, 108(37), 15123-15128.](https://doi.org/10.1073/pnas.1109300108)",
          "[Keinan, A., & Clark, A. G. (2012). Recent explosive human population growth has resulted in an excess of rare genetic variants. Science, 336(6082), 740-743.](https://doi.org/10.1126/science.1217283)"
        ],
        reflection: "PSMC analysis shows Ne > 10,000 throughout the past 200,000 years. What specific genomic evidence do you cite for an 8-individual bottleneck in 2348 BCE?"
      },
      {
        id: "F-04",
        badge: "Geological & Historical Failure",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "No Global Sediment Layer, Continuous Civilizations",
        myth: "A global flood in 2348 BCE would deposit a massive, synchronous sedimentary layer across the entire planet.",
        reality: "There is **no such layer**. Antarctic ice cores show uninterrupted annual layers through 2348 BCE. **Egypt and Mesopotamia** show continuous historical records through this period with no flood interruption.",
        dd: "Dendrochronology (tree-rings) provides an absolute timeline to 14,000+ years. At 2348 BCE, the record shows no global catastrophic die-off. The year 2348 BCE is unremarkable in all geological archives.",
        sources: [
          "[Baillie, M. G. L. (1995). A Slice Through Time: Dendrochronology and Precision Dating. Routledge.](https://www.google.com/search?q=Baillie+A+Slice+Through+Time)",
          "[Kitchen, K. A. (2003). On the Reliability of the Old Testament. Eerdmans.](https://www.google.com/search?q=Kitchen+On+the+Reliability+of+the+Old+Testament)",
          "[EPICA Community Members (2004). Eight glacial cycles from an Antarctic ice core. Nature, 429(6992), 623-628.](https://doi.org/10.1038/nature02599)"
        ],
        reflection: "If a global flood covered all mountains in 2348 BCE, by what physical mechanism did the Egyptian scribes keep writing and the bristlecone pines keep growing?"
      },
      {
        id: "F-05",
        badge: "Mythological Borrowing",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Literary Origins: The Epic of Gilgamesh Tablet XI",
        myth: "The Noah narrative is a unique divine report preserved through oral tradition.",
        reality: "The **Epic of Gilgamesh (Tablet XI)**, dating to ~2100 BCE, tells the story of Utnapishtim: divine warning, pitch-sealed boat, mountain landing, and the **raven-then-dove sequence**. The Babylonian version predates Genesis by 1,200+ years.",
        dd: "The Atrahasis Epic (~1700 BCE) provides an even earlier version. The direction of borrowing is from Mesopotamia to Israel; the Israelite authors retheologized the story for monotheism.",
        sources: [
          "[George, A. R. (2003). The Babylonian Gilgamesh Epic: Introduction, Critical Edition and Cuneiform Texts. Oxford University Press.](https://www.google.com/search?q=George+The+Babylonian+Gilgamesh+Epic)",
          "[Lambert, W. G., & Millard, A. R. (1969). Atra-hasis: The Babylonian Story of the Flood. Oxford University Press.](https://www.google.com/search?q=Lambert+Millard+Atra-hasis)",
          "[Wenham, G. J. (1987). Genesis 1-15 (Word Biblical Commentary). Word Books.](https://www.google.com/search?q=Wenham+Genesis+1-15)"
        ],
        reflection: "Gilgamesh XI records the same specific raven-dove sequence 1,200 years before Genesis. What is the non-borrowing explanation for this coincidence?"
      }
    ],
    rebuttals: [
      {
        id: "R-F01",
        claim: "'The Flood was local, not global'",
        pts: [
          "**Textual impossibility:** Genesis 7:19-20 uses universal quantification ('all high mountains under the entire heavens').",
          "**Ark is superfluous:** If the flood was regional, Noah could have simply walked away.",
          "**Post-hoc rescue:** This interpretation was developed only after geology refuted the global flood."
        ],
        fallacy: "Ad hoc reasoning"
      },
      {
        id: "R-F02",
        claim: "'The Ark held kinds (baramin), not species'",
        pts: [
          "**Taxonomic condensation fails:** Even ~700 'kinds' produce ~16,000 animals, still exceeding Ark capacity.",
          "**Hyper-evolution required:** Speciation of 5,500 mammals from a few kinds in 4,000 years is biologically impossible.",
          "**Marsupial problem remains:** 'Marsupial kind' still has to travel 14,000 km without leaving fossils."
        ],
        fallacy: "Special Pleading"
      },
      {
        id: "R-F03",
        claim: "'Marine fossils on mountains prove the Flood'",
        pts: [
          "**Plate Tectonics:** Mountains are formed by the collision of tectonic plates, pushing ancient seabeds upward over millions of years.",
          "**Stratigraphy:** The fossils are found *inside* the rock layers, not scattered on the surface as debris from a recent flood.",
          "**Index Fossils:** We find specific marine ecosystems in specific layers, not a chaotic jumble of all marine life mixed together."
        ],
        fallacy: "Misinterpretation of Evidence"
      },
      {
        id: "R-F04",
        claim: "'Polystrate fossils prove rapid deposition'",
        pts: [
          "**Local events:** Trees buried upright are found in specific contexts like volcanic ash (Yellowstone) or river deltas.",
          "**Not global:** They do not penetrate layers spanning millions of years, but rather single geological units formed rapidly (which geology accepts).",
          "**Root systems:** Many 'polystrate' trees have intact root systems growing into the soil, proving they grew there and were not transported by a flood."
        ],
        fallacy: "Straw Man (Geology accepts rapid local deposition)"
      }
    ],
    glossary: [
      {
        term: "Epic of Gilgamesh — Tablet XI",
        sub: "~2100 BCE tradition",
        def: "The Babylonian flood narrative containing the raven-dove sequence 1,200 years before Genesis."
      },
      {
        term: "PSMC Analysis",
        sub: "Population genetics",
        def: "Method for reconstructing historical population size. Refutes the 8-survivor hypothesis."
      },
      {
        term: "Dendrochronology",
        sub: "Tree-ring dating",
        def: "Absolute timeline to 14,000+ years. Shows no global flood at 2348 BCE."
      },
      {
        term: "Biogeography",
        sub: "Biology",
        def: "The study of species distribution. The isolation of marsupials in Australia refutes a single dispersal point from Turkey 4,000 years ago."
      },
      {
        term: "Varves",
        sub: "Geology",
        def: "Annual sediment layers in lakes (e.g., Lake Suigetsu, 50,000 layers) that show no disturbance by a global flood."
      }
    ],
    verdict: {
      title: "The Ark That Never Floated",
      body: "The Noah's Ark narrative fails five independent forensic tests. A 137m wooden vessel is physically impossible. PSMC analysis refutes an 8-person bottleneck. The year 2348 BCE is geologically unremarkable. The narrative is a theological adaptation of older Mesopotamian myths.",
      rows: [
        { claim: "137-m wooden ark", reality: "USS Wyoming (100m) sank", diff: "Structural limit", status: "IMPOSSIBLE" },
        { claim: "8 human survivors", reality: "PSMC: Ne > 10,000 throughout", diff: "Genomic refutation", status: "FALSIFIED" },
        { claim: "Global flood", reality: "No global sediment layer", diff: "Geological absence", status: "FALSIFIED" }
      ]
    },
    timeline: [
      { year: -2560, dateDisplay: "2560 BCE", title: "Great Pyramid of Giza Completed", desc: "Egypt's 4th Dynasty flourishes. Massive construction projects require a stable, large population.", type: "scientific", side: "bottom" },
      { year: -2400, dateDisplay: "2400 BCE", title: "Kingdom of Ebla Flourishes", desc: "Major civilization in Syria with extensive written records.", type: "scientific", side: "bottom" },
      { year: -2348, dateDisplay: "2348 BCE", title: "The Global Flood", desc: "Biblical date for the total destruction of all human and animal life on Earth.", type: "biblical", side: "top" },
      { year: -2334, dateDisplay: "2334 BCE", title: "Sargon of Akkad", desc: "Establishes the Akkadian Empire, the first ancient empire of Mesopotamia.", type: "scientific", side: "bottom" },
      { year: -2300, dateDisplay: "2300 BCE", title: "Indus Valley Civilization", desc: "Mature Harappan phase. Advanced urban planning and trade.", type: "scientific", side: "bottom" },
      { year: -2200, dateDisplay: "2200 BCE", title: "Egyptian 6th Dynasty", desc: "Continuous historical records show no interruption by a global flood.", type: "scientific", side: "bottom" }
    ],
    he: {
      badge: "מודול 02 — המבול העולמי",
      hero: {
        ey: "// מודול 02 — ניתוח מדעי פורנזי",
        title: "המבול של נח",
        desc: "ניתוח פורנזי של בראשית ו'-ט' אל מול פיזיקת הנדסה ימית, ביוגיאוגרפיה, גנטיקה של אוכלוסיות ומיתולוגיה השוואתית.",
        stats: [
          { n: "5", l: "כרטיסי ראיות" },
          { n: "4", l: "הפרכות" },
          { n: "2348 לפנה\"ס", l: "אין צוואר בקבוק גנטי" },
          { n: "1,200+", l: "שנה לפני בראשית" }
        ]
      },
      cards: [
        {
          id: "F-01",
          title: "מגבלות הנדסיות של עץ: קריסה מבנית, 'הוגינג' ו'סאגינג'",
          myth: "בראשית ו':15 מציין את מידות התיבה: 300 אמה (~137 מטר). היא שרדה סערה עולמית שנמשכה שנה עם גלים המסוגלים לכסות הרים.",
          reality: "ה-**USS Wyoming (100 מטר)** הייתה כלי השיט מעץ הגדול ביותר שנבנה אי פעם; היא נזקקה לשאיבה מתמדת ובסופו של דבר טבעה כי עץ חסר את הקשיחות לשמור על שלמות מבנית בקנה מידה כזה. **מומנט הכפיפה** (הכוח המנסה לשבור את הגוף לשניים) גדל בריבוע לאורך הספינה. ב-137 מטר, התיבה הייתה חווה מאמצי 'הוגינג' ו'סאגינג' (קימור וקיעור) גדולים פי <span class=\"val-bl\">1.9</span> מהוויומינג.",
          dd: "גופי עץ מוחזקים על ידי חיכוך ונגרות. בים סוער, הלוחות 'עובדים' (מחליקים זה על זה), מה שגורם לדליפות קטסטרופליות. לצוות של נח לא היו חיזוקי ברזל או נגרות תעשייתית. התיבה היא בלתי אפשרית הנדסית.",
          reflection: "ה-USS Wyoming טבעה ב-100 מטר. התיבה היא 137 מטר. איזה עיקרון הנדסי מאפשר לגוף עץ מתקופת הברונזה לעלות בביצועיו על בניית ספינות תעשייתית מהמאה ה-20?"
        },
        {
          id: "F-02",
          title: "ביוגיאוגרפיה ולוגיסטיקה: פער המאובנים של חיות הכיס",
          myth: "כל חיי החיות נאספו על ידי נח ושוחררו לאכלס מחדש את העולם מהר אררט.",
          reality: "אכלוס 8.7 מיליון מינים ידרוש כלי שיט בנפח **פי 1,000** מהתיבה. **חיות כיס** (קנגורו, קואלה) קיימות רק באוסטרליה; לפי מודל התיבה, הן נדדו 14,000 ק\"מ מאררט לאוסטרליה מבלי להשאיר עקבת מאובנים אחת באסיה או אינדונזיה, ומבלי שאף טורף שאינו חיית כיס יעקוב אחריהן.",
          dd: "חיות כיס מבודדות באוסטרליה בשל 50 מיליון שנות נדידת יבשות. אם הן נדדו מאררט לפני 4,373 שנה, היינו אמורים למצוא אלפי מאובנים לאורך המסלול. אנו מוצאים אפס. ההפצה הביוגיאוגרפית של החיים מפריכה ישירות אירוע הפצה מנקודה אחת.",
          reflection: "כיצד תסבירו את ההיעדר המוחלט של שרידי חיות כיס לאורך 14,000 ק\"מ של מסלול נדידה ברשומות המאובנים שלאחר המבול?"
        },
        {
          id: "F-03",
          title: "צוואר בקבוק גנטי: ניתוח PSMC מפריך 8 שורדים",
          myth: "כל המין האנושי צאצא של שמונה שורדים בשנת 2348 לפנה\"ס.",
          reality: "**ניתוח PSMC** של גנומים אנושיים מראה שהאוכלוסייה מעולם לא ירדה מתחת ל-**10,000 פרטים** ב-200,000 השנים האחרונות. צוואר בקבוק ל-8 היה משאיר חתימה ברורה של אובדן הטרוזיגוטיות קיצוני.",
          dd: "המגוון הגנטי החסון של האוכלוסייה האנושית העולמית אינו תואם אירוע ייסוד של 8 פרטים לפני 4,373 שנה.",
          reflection: "ניתוח PSMC מראה אוכלוסייה של מעל 10,000 לאורך 200,000 שנה. אילו ראיות גנומיות ספציפיות יש לצוואר בקבוק של 8 פרטים ב-2348 לפנה\"ס?"
        },
        {
          id: "F-04",
          title: "אין שכבת משקעים עולמית, ציוויליזציות רציפות",
          myth: "מבול עולמי בשנת 2348 לפנה\"ס היה משקיע שכבת משקעים מאסיבית וסינכרונית בכל כדור הארץ.",
          reality: "אין שכבה כזו. ליבות קרח מאנטארקטיקה מראות שכבות שנתיות ללא הפרעה דרך 2348 לפנה\"ס. **מצרים ומסופוטמיה** מראות רשומות היסטוריות רציפות ללא הפרעת מבול.",
          dd: "דנדרוכרונולוגיה (טבעות עצים) מספקת ציר זמן מוחלט ל-14,000+ שנה. שנת 2348 לפנה\"ס אינה מיוחדת בשום ארכיון גיאולוגי.",
          reflection: "אם מבול עולמי כיסה את כל ההרים ב-2348 לפנה\"ס, באיזה מנגנון פיזיקלי המשיכו הסופרים המצרים לכתוב ועצי האורן להמשיך לצמוח?"
        },
        {
          id: "F-05",
          title: "מקורות ספרותיים: עלילות גלגמש לוח XI",
          myth: "נרטיב נח הוא דיווח אלוהי ייחודי שנשמר במסורת בעל פה.",
          reality: "**עלילות גלגמש (לוח XI)**, המתוארך לכ-2100 לפנה\"ס, מספר את סיפורו של אותנפישתים: אזהרה אלוהית, סירה חתומה בזפת, נחיתה על הר, ו**רצף העורב והיונה**. הגרסה הבבלית קודמת לבראשית ב-1,200+ שנה.",
          dd: "עלילות אטרחסיס (~1700 לפנה\"ס) מספקות גרסה מוקדמת עוד יותר. כיוון השאילה הוא ממסופוטמיה לישראל.",
          reflection: "לוח XI של גלגמש מתעד את אותו רצף עורב-יונה ספציפי 1,200 שנה לפני בראשית. מהו ההסבר שאינו שאילה למקריות הזו?"
        }
      ],
      rebuttals: [
        {
          id: "R-F01",
          claim: "'המבול היה מקומי, לא עולמי'",
          pts: [
            "**חוסר אפשרות טקסטואלית:** בראשית ז':19-20 משתמש בכימות אוניברסלי ('כל ההרים הגבוהים תחת כל השמיים').",
            "**התיבה מיותרת:** אם המבול היה אזורי, נח היה יכול פשוט ללכת משם.",
            "**הצלה בדיעבד:** פרשנות זו פותחה רק לאחר שהגיאולוגיה הפריכה את המבול העולמי."
          ],
          fallacy: "טיעון אד-הוק"
        },
        {
          id: "R-F02",
          claim: "'התיבה הכילה מינים (Kinds), לא זנים'",
          pts: [
            "**דחיסה טקסונומית נכשלת:** אפילו ~700 'מינים' מייצרים ~16,000 חיות, עדיין מעבר לקיבולת התיבה.",
            "**נדרשת היפר-אבולוציה:** התמיינות של 5,500 יונקים מכמה 'מינים' תוך 4,000 שנה היא בלתי אפשרית ביולוגית.",
            "**בעיית חיות הכיס נשארת:** 'מין חיית כיס' עדיין צריך לנדוד 14,000 ק\"מ ללא מאובנים."
          ],
          fallacy: "תחנונים מיוחדים (Special Pleading)"
        },
        {
          id: "R-F03",
          claim: "'מאובנים ימיים על הרים מוכיחים את המבול'",
          pts: [
            "**טקטוניקת הלוחות:** הרים נוצרים מהתנגשות לוחות טקטוניים, הדוחפים קרקעית ים עתיקה כלפי מעלה במשך מיליוני שנים.",
            "**סטרטיגרפיה:** המאובנים נמצאים *בתוך* שכבות הסלע, לא מפוזרים על פני השטח כפסולת ממבול אחרון.",
            "**מאובנים מנחים:** אנו מוצאים מערכות אקולוגיות ימיות ספציפיות בשכבות ספציפיות, לא ערבוב כאוטי של כל החיים הימיים יחד."
          ],
          fallacy: "פרשנות שגויה של ראיות"
        },
        {
          id: "R-F04",
          claim: "'מאובנים פוליסטראטיים מוכיחים השקעה מהירה'",
          pts: [
            "**אירועים מקומיים:** עצים קבורים זקופים נמצאים בהקשרים ספציפיים כמו אפר געשי (יילדסטון) או דלתות נהרות.",
            "**לא גלובלי:** הם אינם חוצים שכבות המשתרעות על פני מיליוני שנים, אלא יחידות גיאולוגיות בודדות שנוצרו במהירות (דבר שהגיאולוגיה מקבלת).",
            "**מערכות שורשים:** לעצים 'פוליסטראטיים' רבים יש מערכות שורשים שלמות הגדלות לתוך האדמה, מה שמוכיח שהם גדלו שם ולא הובלו על ידי מבול."
          ],
          fallacy: "איש קש (הגיאולוגיה מקבלת השקעה מקומית מהירה)"
        }
      ],
      glossary: [
        {
          term: "עלילות גלגמש — לוח XI",
          sub: "מסורת מכ-2100 לפנה\"ס",
          def: "נרטיב המבול הבבלי המכיל את רצף העורב והיונה 1,200 שנה לפני בראשית."
        },
        {
          term: "ניתוח PSMC",
          sub: "גנטיקה של אוכלוסיות",
          def: "שיטה לשחזור גודל אוכלוסייה היסטורי. מפריכה את היפותזת 8 השורדים."
        },
        {
          term: "דנדרוכרונולוגיה",
          sub: "תיארוך טבעות עצים",
          def: "ציר זמן מוחלט ל-14,000+ שנה. לא מראה מבול עולמי ב-2348 לפנה\"ס."
        },
        {
          term: "ביוגיאוגרפיה",
          sub: "ביולוגיה",
          def: "חקר תפוצת המינים. בידוד חיות הכיס באוסטרליה מפריך נקודת הפצה יחידה מטורקיה לפני 4,000 שנה."
        },
        {
          term: "Varves (רבדים)",
          sub: "גיאולוגיה",
          def: "שכבות משקעים שנתיות באגמים (למשל, אגם סויגטסו, 50,000 שכבות) המראות שום הפרעה על ידי מבול עולמי."
        }
      ],
      verdict: {
        title: "התיבה שמעולם לא צפה",
        body: "נרטיב תיבת נח נכשל בחמישה מבחנים פורנזיים עצמאיים. כלי שיט מעץ באורך 137 מטר הוא בלתי אפשרי פיזיקלית. ניתוח PSMC מפריך צוואר בקבוק של 8 אנשים. שנת 2348 לפנה\"ס אינה מיוחדת גיאולוגית. הנרטיב הוא עיבוד תיאולוגי של מיתוסים מסופוטמיים קדומים יותר.",
        rows: [
          { claim: "תיבת עץ באורך 137 מטר", reality: "USS Wyoming (100 מטר) טבעה", diff: "מגבלה מבנית", status: "בלתי אפשרי" },
          { claim: "8 שורדים אנושיים", reality: "PSMC: מעל 10,000 לאורך כל הדרך", diff: "הפרכה גנומית", status: "הופרך" },
          { claim: "מבול עולמי", reality: "אין שכבת משקעים עולמית", diff: "היעדר גיאולוגי", status: "הופרך" }
        ]
      },
      timeline: [
        { year: -2560, dateDisplay: "2560 לפנה\"ס", title: "הושלמה הפירמידה הגדולה", desc: "השושלת ה-4 במצרים משגשגת. פרויקטי בנייה אדירים הדורשים אוכלוסייה יציבה וגדולה.", type: "scientific", side: "bottom" },
        { year: -2400, dateDisplay: "2400 לפנה\"ס", title: "ממלכת אבלה משגשגת", desc: "ציוויליזציה מרכזית בסוריה עם ארכיונים כתובים נרחבים.", type: "scientific", side: "bottom" },
        { year: -2348, dateDisplay: "2348 לפנה\"ס", title: "המבול הגלובלי", desc: "התאריך המקראי להשמדה הטוטאלית של כל החיים על פני כדור הארץ.", type: "biblical", side: "top" },
        { year: -2334, dateDisplay: "2334 לפנה\"ס", title: "סרגון מאכד", desc: "מייסד את האימפריה האכדית, האימפריה הראשונה במסופוטמיה.", type: "scientific", side: "bottom" },
        { year: -2300, dateDisplay: "2300 לפנה\"ס", title: "תרבות עמק האינדוס", desc: "שלב הראפה הבוגר. תכנון עירוני מתקדם ומסחר.", type: "scientific", side: "bottom" },
        { year: -2200, dateDisplay: "2200 לפנה\"ס", title: "השושלת ה-6 במצרים", desc: "רשומות היסטוריות רציפות אינן מראות שום הפרעה של מבול עולמי.", type: "scientific", side: "bottom" }
      ],
      forensics: {
        parallelism: [
          {
            source: "עלילות גלגמש (לוח XI)",
            sourceDate: "המאה ה-21 לפנה\"ס",
            biblical: "בראשית ח':6-12",
            biblicalDate: "המאה ה-6 לפנה\"ס",
            sourceText: "<mark>שילחתי יונה</mark> והלכה לה. הלכה היונה אך <mark>לא מצאה מנוח</mark> ושבה אליי... שילחתי סנונית והלכה לה... <mark>שילחתי עורב</mark> והלך לו. הלך העורב וראה כי <mark>המים יבשו</mark>.",
            biblicalText: "<mark>וַיְשַׁלַּח אֶת הָעֹרֵב</mark> וַיֵּצֵא יָצוֹא וָשׁוֹב עַד <mark>יְבֹשֶׁת הַמַּיִם</mark> מֵעַל הָאָרֶץ. <mark>וַיְשַׁלַּח אֶת הַיּוֹנָה</mark> מֵאִתּוֹ... <mark>וְלֹא מָצְאָה הַיּוֹנָה מָנוֹחַ</mark> לְכַף רַגְלָהּ... וַיָּחֶל עוֹד שִׁבְעַת יָמִים אֲחֵרִים וַיֹּסֶף שַׁלַּח אֶת הַיּוֹנָה."
          }
        ],
        chronology: "מסורות המבול המסופוטמיות (אטרחסיס, גלגמש) מתוארכות לראשית האלף השני לפנה\"ס, בעוד הגרסה המקראית קובצה באמצע האלף הראשון לפנה\"ס. הדמיון המילולי ברצף הציפורים מוכיח תלות ספרותית ישירה של הטקסט העברי במקור הבבלי.",
        physicalEvidence: "לוח XI של עלילות גלגמש מספק את ההוכחה הפיזית לנרטיב מבול קדם-מקראי. נתונים מדעיים מ**ליבות קרח באנטארקטיקה (Vostok/EPICA)** ו**דנדרוכרונולוגיה** (למשל, עץ 'מתושלח', אורן בן 4,855 שנה) מספקים תיעוד רציף ובלתי מופרע דרך שנת 2348 לפנה\"ס ללא עדות להצפה עולמית.",
        additionalSources: [
          "[Finkel, I. (2014). The Ark Before Noah. Hodder & Stoughton.](https://www.google.com/search?q=Finkel+The+Ark+Before+Noah)",
          "[Smith, G. (1872). The Chaldean Account of the Deluge.](https://en.wikipedia.org/wiki/The_Chaldean_Account_of_Genesis)",
          "[Dalley, S. (2000). Myths from Mesopotamia. Oxford University Press.](https://global.oup.com/academic/product/myths-from-mesopotamia-9780199538362)"
        ]
      }
    },
    forensics: {
      parallelism: [
        {
          source: "Epic of Gilgamesh (Tablet XI)",
          sourceDate: "21st Century BCE",
          biblical: "Genesis 8:6-12",
          biblicalDate: "6th Century BCE",
          sourceText: "<mark>I released a dove</mark> and let it go. The dove went off, but <mark>found no settling place</mark> and it returned to me... I released a swallow and let it go... <mark>I released a raven</mark> and let it go. The raven went off and saw the <mark>waters had receded</mark>.",
          biblicalText: "Then <mark>he sent out a raven</mark>, and it kept flying back and forth until the <mark>water had dried up</mark> from the earth. Then <mark>he sent out a dove</mark>... But the dove could <mark>find nowhere to perch</mark>... He waited seven more days and again sent out the dove."
        }
      ],
      chronology: "The Mesopotamian flood traditions (Atrahasis, Gilgamesh) are dated to the early 2nd millennium BCE, while the biblical version was compiled in the mid-1st millennium BCE. The verbatim similarity in the bird sequence proves direct literary dependency of the Hebrew text on the Babylonian original.",
      physicalEvidence: "Tablet XI of the Gilgamesh Epic provides the physical proof of a pre-biblical flood narrative. Scientific data from **Antarctic ice cores (EPICA/Vostok)** and **dendrochronology** (e.g., Methuselah, a 4,855-year-old Bristlecone pine) provide a continuous, undisturbed record through 2348 BCE with no evidence of a global inundation or mass extinction event.",
      additionalSources: [
        "[Finkel, I. (2014). The Ark Before Noah. Hodder & Stoughton.](https://www.google.com/search?q=Finkel+The+Ark+Before+Noah)",
        "[Smith, G. (1872). The Chaldean Account of the Deluge.](https://en.wikipedia.org/wiki/The_Chaldean_Account_of_Genesis)",
        "[Dalley, S. (2000). Myths from Mesopotamia. Oxford University Press.](https://global.oup.com/academic/product/myths-from-mesopotamia-9780199538362)"
      ]
    }
  },
  {
    id: "m03",
    ac: "em",
    badge: "MODULE 03 — EVOLUTION & INTELLIGENT DESIGN",
    hero: {
      ey: "// MODULE 03 — FORENSIC SCIENTIFIC ANALYSIS",
      title: "Evolution vs. Intelligent Design",
      desc: "A forensic dissection of Special Creation against the converging evidence of paleontology, genomics, and observed evolution.",
      stats: [
        { n: "3.8 Gyr", l: "Age of First Life" },
        { n: "98.7%", l: "Human–Chimp Identity" },
        { n: "73,500+", l: "LTEE Generations" }
      ]
    },
    cards: [
      {
        id: "E-01",
        badge: "Paleontological Refutation",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Transitional Forms: The Fossil Sequence of Cetaceans and Tetrapods",
        myth: "The fossil record shows 'sudden appearance' with no ancestral transitions. 'Where are the half-fish, half-land animals?'",
        reality: "**Tiktaalik roseae (375 Ma)** was discovered in the Canadian Arctic exactly where predicted; it possesses gills, scales, and a neck, with wrist bones in its fins. Whale evolution is even more complete: **Pakicetus** (land-dweller) → **Ambulocetus** (walking whale) → **Basilosaurus** (vestigial hind limbs) → modern whales. The transition is documented by dozens of intermediate skeletons.",
        dd: "Evolutionary theory predicts the stratigraphic position and anatomical traits of transitions. Tiktaalik was a successful 'blind' prediction. Creationism has generated zero confirmed fossil predictions. The transition from dinosaur to bird is similarly documented by **Archaeopteryx** and feathered theropods like **Microraptor**.",
        sources: [
          "[Daeschler, E. B., et al. (2006). A Devonian tetrapod-like fish and the evolution of the tetrapod body plan. Nature, 440(7085), 757-763.](https://doi.org/10.1038/nature04639)",
          "[Wellnhofer, P. (2009). Archaeopteryx: The Icon of Evolution. Verlag Dr. Friedrich Pfeil.](https://www.google.com/search?q=Wellnhofer+Archaeopteryx)",
          "[Gingerich, P. D., et al. (2001). Origin of whales from early artiodactyls. Science, 293(5538), 2239-2242.](https://doi.org/10.1126/science.1063902)"
        ],
        reflection: "Evolutionary theory told scientists exactly where to look for Tiktaalik. Does Intelligent Design have any predictive power?"
      },
      {
        id: "E-02",
        badge: "Design Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Suboptimal Anatomy: The Recurrent Laryngeal Nerve & The Blind Spot",
        myth: "Biological organisms exhibit 'specified complexity' consistent with an optimising designer. Every organ is perfectly tuned for its function.",
        reality: "The **Recurrent Laryngeal Nerve** in a giraffe travels 5 metres to connect structures separated by centimetres. This is a routing error explained by fish ancestry (where the nerve looped under the aorta). Similarly, the **mammalian retina** is 'inverted' — photoreceptors sit behind nerve fibres, creating a **blind spot**. Cephalopods (octopuses) have a 'correctly' wired retina with no blind spot.",
        dd: "In engineering, the shortest path and unobstructed sensors are defaults. The vertebrate eye and the giraffe's nerve are demonstrations that evolution 'kludges' together existing structures. It optimises locally and historically, not globally. A designer choosing the mammalian eye over the cephalopod eye would be choosing a flawed blueprint with a built-in blind spot.",
        sources: [
          "[Dawkins, R., & Hoogland, J. L. (2009). The Greatest Show on Earth: The Evidence for Evolution. Free Press.](https://en.wikipedia.org/wiki/The_Greatest_Show_on_Earth:_The_Evidence_for_Evolution)",
          "[Dines, J. P., et al. (2014). Sexual selection targets cetacean pelvic bones. Evolution, 68(11), 3296-3306.](https://doi.org/10.1111/evo.12516)"
        ],
        reflection: "An engineer would identify the giraffe's nerve routing as a critical error. What was the design rationale for a 5-metre detour?"
      },
      {
        id: "E-03",
        badge: "Anatomical Catalogue",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Embryology & Vestigial Structures: Atavisms and Ghost Organs",
        myth: "The human body was purpose-engineered de novo; every structure has a current function and no ancestral baggage.",
        reality: "Human embryos develop **pharyngeal arches** (gill homologues) and a **tail** of 10-12 vertebrae. Adults retain vestigial ear muscles (Auriculares), the coccyx, and the **palmaris longus** tendon (missing in 14% of humans). Occasionally, humans are born with **atavisms**: true tails containing bone and muscle, or extra nipples along the mammalian 'milk line'.",
        dd: "The jaw-to-ear transition is documented by fossils like Morganucodon. Atavisms prove ancestral genetic programs (like 'build a tail') still exist but are normally suppressed. Their occasional expression is a 'glitch' in the suppression system, revealing our evolutionary history as mammals and vertebrates.",
        sources: [
          "[Noden, D. M., & Trainor, P. A. (2005). Relations and interactions between cranial mesoderm and neural crest populations. Journal of Anatomy, 207(5), 575-601.](https://doi.org/10.1111/j.1469-7580.2005.00473.x)",
          "[Luo, Z. X., et al. (2001). Dual origin of tribosphenic mammals. Nature, 409(6816), 53-57.](https://doi.org/10.1038/35051023)",
          "[Thompson, D. W. (1985). On Growth and Form. Cambridge University Press.](https://en.wikipedia.org/wiki/On_Growth_and_Form)"
        ],
        reflection: "Why does the human embryo build gill arches and a tail, then destroy them? Why retain muscles that cannot perform their function?"
      },
      {
        id: "E-04",
        badge: "Molecular Mathematical Proof",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Molecular Clock & Cytochrome C: The Mathematical Proof of Descent",
        myth: "Molecular similarity reflects 'common design' with no prediction about hierarchical distribution.",
        reality: "**Cytochrome C** pairwise differences across species form a nested hierarchy perfectly mirroring the taxonomic tree. Human-chimp: 0 differences. Human-yeast: 44. Probability of independent creation producing this pattern: <span class=\"val\">≈10⁻³⁹</span>. This matches the **Molecular Clock** estimate for the human-chimp split (5-7 Ma).",
        dd: "The molecular clock estimate matches the fossil record. Two independent methodologies (genetics and paleontology) produce convergent answers. If life was created 'by kind', there is no reason for the molecular differences to align so perfectly with the geological age of the fossils.",
        sources: [
          "[Dickerson, R. E. (1972). The structure and history of an ancient protein. Scientific American, 226(4), 58-73.](https://www.jstor.org/stable/24927318)",
          "[Kumar, S., & Hedges, S. B. (1998). A molecular timescale for vertebrate evolution. Nature, 392(6679), 917-920.](https://doi.org/10.1038/31927)",
          "[Woese, C. R., et al. (1990). Towards a natural system of organisms: proposal for the domains Archaea, Bacteria, and Eucarya. PNAS, 87(11), 4576-4579.](https://doi.org/10.1073/pnas.87.11.4576)"
        ],
        reflection: "Under Common Design, why would a designer constrain molecular similarity to map identically to geological succession?"
      },
      {
        id: "E-05",
        badge: "Directly Observed Evolution",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Real-Time Evolution: The Lenski LTEE and Antibiotic Resistance",
        myth: "Macroevolution has never been observed; random mutation cannot generate novel functions.",
        reality: "Lenski's **LTEE** has tracked 73,500+ generations of E. coli. At generation 31,500, one population evolved **aerobic citrate metabolism** (Cit+), a novel biochemical function. Similarly, the evolution of **antibiotic resistance** (e.g., MRSA) and the **Nylon-eating bacteria** (*Arthrobacter*) demonstrate novel enzyme production in decades.",
        dd: "The Cit+ event directly refutes Behe's claim that multi-step innovations are inaccessible. The mechanism was a gene duplication and promoter capture event. These are not 'loss of information' but the acquisition of novel metabolic pathways through natural selection acting on random mutations.",
        sources: [
          "[Lenski, R. E., et al. (1991). Long-term experimental evolution in Escherichia coli. The American Naturalist, 138(6), 1315-1341.](https://doi.org/10.1086/285289)",
          "[Blount, Z. D., et al. (2012). Genomic analysis of a key innovation in an experimental Escherichia coli population. Nature, 489(7417), 513-518.](https://doi.org/10.1038/nature11514)",
          "[Good, B. H., et al. (2017). The dynamics of molecular evolution over 60,000 generations. Nature, 551(7678), 45-50.](https://doi.org/10.1038/nature24287)"
        ],
        reflection: "Lenski documented a novel function arising through a multi-step pathway. What specific experimental result would change your position?"
      }
    ],
    rebuttals: [
      {
        id: "R-E01",
        claim: '"Irreducible Complexity / The Watchmaker Argument"',
        pts: [
          "**Category error:** Watches are known products of design; biology is the pattern we are trying to explain.",
          "**Flagellum falsified:** Flagellar components are homologous to the T3SS secretion system.",
          "**Exaptation:** Evolution repurposes pre-existing structures for new functions."
        ],
        fallacy: "Argument from Ignorance"
      },
      {
        id: "R-E02",
        claim: '"Micro-evolution is true, but Macro-evolution is impossible"',
        pts: [
          "**Accumulation:** Macro-evolution is simply micro-evolution + time. There is no biological barrier preventing small changes from accumulating.",
          "**Observed Speciation:** We have observed speciation in real-time (e.g., London Underground Mosquito, Ensatina salamanders).",
          "**Fossil Transitions:** The fossil record (whales, horses, hominids) documents macro-evolutionary changes over millions of years."
        ],
        fallacy: "Moving the Goalposts"
      },
      {
        id: "R-E03",
        claim: '"Mutations cannot create new information"',
        pts: [
          "**Gene Duplication:** A gene is duplicated, and the copy is free to mutate and acquire new functions (e.g., trichromatic vision in primates).",
          "**Novel Function:** Nylonase bacteria evolved a completely new enzyme to digest nylon by-products—information that did not exist before 1935.",
          "**Information Theory:** In biology, 'information' is functional specificity. Natural selection increases this specificity over time."
        ],
        fallacy: "Equivocation on 'Information'"
      },
      {
        id: "R-E04",
        claim: '"Evolution violates the Second Law of Thermodynamics"',
        pts: [
          "**Open System:** The Earth is not a closed system; it receives massive energy input from the Sun.",
          "**Local Order:** Entropy can decrease locally if energy is applied (e.g., a growing tree, a forming snowflake).",
          "**Misunderstanding:** The law applies to the total entropy of the universe, not to local pockets of order."
        ],
        fallacy: "Misapplication of Physics"
      }
    ],
    glossary: [
      {
        term: "Vestigial Structure",
        sub: "Evolutionary biology",
        def: "Reduced or functionless ancestral trait, like the human coccyx or ear muscles."
      },
      {
        term: "Exaptation",
        sub: "Evolutionary biology",
        def: "Co-option of a structure for a novel function, e.g., feathers for flight."
      },
      {
        term: "Homology",
        sub: "Comparative Anatomy",
        def: "Similarity in structure due to common ancestry (e.g., the pentadactyl limb in humans, bats, and whales), distinct from analogy."
      },
      {
        term: "Pseudogene",
        sub: "Genetics",
        def: "A non-functional gene sequence that resembles a functional gene (e.g., GULO in humans), serving as a genomic fossil."
      },
      {
        term: "Transitional Form",
        sub: "Paleontology",
        def: "A fossil organism that exhibits traits common to both an ancestral group and its derived descendant group (e.g., Tiktaalik)."
      }
    ],
    verdict: {
      title: "The Anatomy of a Proven Theory",
      body: "Evolution is the organising framework of modern biology. The fossil record, comparative anatomy, and molecular phylogenetics provide a mutually reinforcing consilience of evidence. Intelligent Design has produced zero confirmed predictions.",
      rows: [
        { claim: "No transitional forms", reality: "Tiktaalik, Archaeopteryx found", diff: "Predicted found", status: "FALSIFIED" },
        { claim: "Perfect design", reality: "Giraffe RLN = 5m detour", diff: "Suboptimal anatomy", status: "FALSIFIED" }
      ]
    },
    he: {
      badge: "מודול 03 — אבולוציה ותכנון תבוני",
      hero: {
        ey: "// מודול 03 — ניתוח מדעי פורנזי",
        title: "אבולוציה מול תכנון תבוני",
        desc: "ניתוח פורנזי של 'בריאה מיוחדת' אל מול הראיות המתכנסות של פליאונטולוגיה, גנומיקה ואבולוציה שנצפתה בפועל.",
        stats: [
          { n: "3.8 מיליארד", l: "גיל החיים הראשונים" },
          { n: "98.7%", l: "זהות אדם-שימפנזה" },
          { n: "73,500+", l: "דורות בניסוי LTEE" }
        ]
      },
      cards: [
        {
          id: "E-01",
          title: "צורות מעבר: הרצף המאובני של לווייתנים וטטראפודים",
          myth: "רשומות המאובנים מראות 'הופעה פתאומית' ללא שלבי מעבר. 'איפה החצי-דג חצי-חיה?'",
          reality: "**טיקטאליק (375 מיליון שנה)** התגלה בדיוק היכן שנחזה; יש לו זימים, קשקשים וצוואר, עם עצמות שורש כף יד בסנפירים. אבולוציית הלווייתנים שלמה אף יותר: מ-**Pakicetus** (שוכן יבשה) דרך **Ambulocetus** (לווייתן הולך) ועד ללווייתנים מודרניים.",
          dd: "התיאוריה האבולוציונית חוזה את המיקום הסטרטיגרפי והתכונות האנטומיות של המעברים. טיקטאליק היה תחזית 'עיוורת' מוצלחת. המעבר מדינוזאורים לציפורים מתועד באופן דומה על ידי **ארכיאופטריקס** ותרופודים מנוצים.",
          reflection: "התיאוריה האבולוציונית אמרה למדענים בדיוק איפה לחפש את טיקטאליק. האם לתכנון תבוני יש כוח ניבוי כלשהו?"
        },
        {
          id: "E-02",
          title: "אנטומיה תת-אופטימלית: העצב הגרוני החוזר והכתם העיוור",
          myth: "אורגניזמים ביולוגיים מציגים 'מורכבות מוגדרת' התואמת מתכנן אופטימלי. כל איבר מכויל בצורה מושלמת.",
          reality: "**העצב הגרוני החוזר** בג'ירפה עובר מסלול של 5 מטרים כדי לחבר מבנים המרוחקים סנטימטרים ספורים זה מזה. זוהי טעות ניתוב המוסברת על ידי מוצא מדגים (שם העצב עבר מתחת לאבי העורקים). בדומה לכך, **הרשתית האנושית** 'הפוכה' — הפוטורצפטורים נמצאים מאחורי סיבי העצב, מה שיוצר **כתם עיוור**.",
          dd: "בהנדסה, המסלול הקצר ביותר הוא ברירת המחדל. העצב של הג'ירפה והעין האנושית הם הדגמות לכך שהאבולוציה מבצעת אופטימיזציה מקומית והיסטורית, לא גלובלית. מתכנן שהיה בוחר בעין היונקים על פני עין הסילוניות (תמנונים - ללא כתם עיוור) היה בוחר בתוכנית פגומה.",
          reflection: "מהנדס היה מזהה את ניתוב העצב של הג'ירפה כשגיאה קריטית. מה היה ההיגיון התכנוני בעיקוף של 5 מטרים?"
        },
        {
          id: "E-03",
          title: "אמבריולוגיה ומבנים וסטיגיאליים: אטביזמים ואיברי רפאים",
          myth: "גוף האדם תוכנן מחדש למטרה מסוימת; לכל מבנה יש תפקוד נוכחי ללא 'מטען' של אבות קדמונים.",
          reality: "עוברים אנושיים מפתחים **קשתות לוע** (הומולוגיות לזימים) ו**זנב** של 10-12 חוליות. מבוגרים שומרים על שרידי שרירי אוזניים, את עצם הזנב וגיד ה-palmaris longus (חסר אצל 14% מהאוכלוסייה). לעיתים בני אדם נולדים עם **אטביזמים**: זנבות אמיתיים הכוללים עצם ושריר.",
          dd: "אטביזמים מוכיחים שתוכניות גנטיות של אבות קדמונים (כמו 'בנה זנב') עדיין קיימות בגנום האנושי אך מושתקות בדרך כלל. הביטוי המקרי שלהן הוא 'באג' במערכת ההשתקה החושף את ההיסטוריה האבולוציונית שלנו כיונקים ובעלי חוליות.",
          reflection: "מדוע העובר האנושי בונה קשתות זימים וזנב, ואז הורס אותם? מדוע לשמור על שרירים שאינם יכולים לבצע את תפקידם?"
        },
        {
          id: "E-04",
          title: "שעון מולקולרי וציטוכרום C: ההוכחה המתמטית למוצא משותף",
          myth: "דמיון מולקולרי משקף 'תכנון משותף' ללא תחזית לגבי התפלגות היררכית.",
          reality: "ההבדלים ב**ציטוכרום C** בין מינים יוצרים היררכיה התואמת בדיוק את העץ הטקסונומי. אדם-שימפנזה: 0 הבדלים. אדם-שמרים: 44. ההסתברות שבריאה נפרדת תייצר דפוס זה: <span class=\"val\">≈10⁻³⁹</span>. נתון זה תואם את הערכת ה**שעון המולקולרי** לפיצול אדם-שימפנזה.",
          dd: "הערכת השעון המולקולרי תואמת את רשומות המאובנים. שתי מתודולוגיות עצמאיות (גנטיקה ופליאונטולוגיה) מייצרות תשובות מתכנסות. אם החיים נבראו 'לפי מינם', אין סיבה שההבדלים המולקולריים יתיישבו בצורה כה מושלמת עם הגיל הגיאולוגי של המאובנים.",
          reflection: "תחת 'תכנון משותף', מדוע שמתכנן יגביל דמיון מולקולרי כך שימפה בדיוק את הרצף הגיאולוגי?"
        },
        {
          id: "E-05",
          title: "אבולוציה בזמן אמת: ניסוי LTEE ועמידות לאנטיביוטיקה",
          myth: "מאקרו-אבולוציה מעולם לא נצפתה; מוטציה אקראית לא יכולה לייצר פונקציות חדשות.",
          reality: "ניסוי ה-**LTEE** עקב אחרי 73,500+ דורות של חיידקי אי-קולי. בדור 31,500, אוכלוסייה אחת פיתחה **מטבוליזם אירובי של ציטראט** (Cit+). בדומה לכך, התפתחות **עמידות לאנטיביוטיקה** וחיידקים 'אוכלי ניילון' מדגימים יצירת אנזימים חדשים תוך עשורים.",
          dd: "אירוע ה-Cit+ מפריך ישירות את הטענה שחידושים רב-שלביים אינם נגישים. המנגנון היה הכפלת גן ותפיסת פרומוטור. אלו אינם 'אובדן מידע' אלא רכישת מסלולים מטבוליים חדשים דרך ברירה טבעית הפועלת על מוטציות אקראיות.",
          reflection: "לנסקי תיעד פונקציה חדשה הנוצרת דרך מסלול רב-שלבי. איזו תוצאה ניסויית ספציפית הייתה משנה את עמדתך?"
        }
      ],
      rebuttals: [
        {
          id: "R-E01",
          claim: '"מורכבות שאינה ניתנת לצמצום / טיעון השען"',
          pts: [
            "**טעות בקטגוריה:** שעונים הם תוצרים ידועים של עיצוב; ביולוגיה היא הדפוס שאנו מנסים להסביר.",
            "**הפרכת השוטון:** רכיבי השוטון הומולוגיים למערכת ההפרשה T3SS.",
            "**אקספטציה (Exaptation):** האבולוציה עושה שימוש חוזר במבנים קיימים עבור פונקציות חדשות."
          ],
          fallacy: "טיעון מתוך בורות"
        },
        {
          id: "R-E02",
          claim: '"מיקרו-אבולוציה נכונה, אך מאקרו-אבולוציה בלתי אפשרית"',
          pts: [
            "**הצטברות:** מאקרו-אבולוציה היא פשוט מיקרו-אבולוציה + זמן. אין מחסום ביולוגי המונע הצטברות של שינויים קטנים.",
            "**התמיינות נצפית:** צפינו בהיווצרות מינים חדשים בזמן אמת (למשל, יתוש הרכבת התחתית של לונדון, סלמנדרות Ensatina).",
            "**מעברים במאובנים:** רשומות המאובנים (לווייתנים, סוסים, הומינידים) מתעדות שינויים מאקרו-אבולוציוניים לאורך מיליוני שנים."
          ],
          fallacy: "הזזת עמודי השער"
        },
        {
          id: "R-E03",
          claim: '"מוטציות אינן יכולות ליצור מידע חדש"',
          pts: [
            "**הכפלת גנים:** גן מוכפל, והעותק חופשי לעבור מוטציה ולרכוש פונקציות חדשות (למשל, ראייה טריכרומטית בפרימטים).",
            "**פונקציה חדשה:** חיידקי הניילונאז פיתחו אנזים חדש לחלוטין לעיכול תוצרי לוואי של ניילון — מידע שלא היה קיים לפני 1935.",
            "**תורת המידע:** בביולוגיה, 'מידע' הוא ספציפיות תפקודית. הברירה הטבעית מגדילה ספציפיות זו לאורך זמן."
          ],
          fallacy: "אקוויווקציה על המילה 'מידע'"
        },
        {
          id: "R-E04",
          claim: '"האבולוציה מפרה את החוק השני של התרמודינמיקה"',
          pts: [
            "**מערכת פתוחה:** כדור הארץ אינו מערכת סגורה; הוא מקבל קלט אנרגיה עצום מהשמש.",
            "**סדר מקומי:** אנטרופיה יכולה לקטון מקומית אם מושקעת אנרגיה (למשל, עץ גדל, פתית שלג נוצר).",
            "**אי-הבנה:** החוק חל על האנטרופיה הכוללת של היקום, לא על כיסים מקומיים של סדר."
          ],
          fallacy: "יישום שגוי של פיזיקה"
        }
      ],
      glossary: [
        {
          term: "מבנה וסטיגיאלי (שרידי)",
          sub: "ביולוגיה אבולוציונית",
          def: "תכונה של אב קדמון שהצטמצמה או איבדה את תפקודה, כמו עצם הזנב האנושית."
        },
        {
          term: "אקספטציה (Exaptation)",
          sub: "ביולוגיה אבולוציונית",
          def: "אימוץ של מבנה עבור פונקציה חדשה, למשל נוצות לתעופה."
        },
        {
          term: "הומולוגיה",
          sub: "אנטומיה השוואתית",
          def: "דמיון במבנה הנובע ממוצא משותף (למשל, הגפה המחומשת בבני אדם, עטלפים ולווייתנים), להבדיל מאנלוגיה."
        },
        {
          term: "פסאודו-גן",
          sub: "גנטיקה",
          def: "רצף גנטי לא תפקודי הדומה לגן תפקודי (למשל, GULO בבני אדם), המשמש כמאובן גנומי."
        },
        {
          term: "צורת מעבר",
          sub: "פליאונטולוגיה",
          def: "מאובן המציג תכונות משותפות הן לקבוצת האב והן לקבוצת הצאצאים הנגזרת (למשל, טיקטאליק)."
        }
      ],
      verdict: {
        title: "אנטומיה של תיאוריה מוכחת",
        body: "אבולוציה היא המסגרת המארגנת של הביולוגיה המודרנית. רשומות המאובנים, אנטומיה השוואתית ופילוגנטיקה מולקולרית מספקות ראיות המחזקות זו את זו. תכנון תבוני הניב אפס תחזיות מאומתות.",
        rows: [
          { claim: "אין צורות מעבר", reality: "טיקטאליק וארכיאופטריקס נמצאו", diff: "נחזה ונמצא", status: "הופרך" },
          { claim: "תכנון מושלם", reality: "עצב גרוני בג'ירפה = עיקוף של 5 מ'", diff: "אנטומיה תת-אופטימלית", status: "הופרך" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "עלילות אטרחסיס (לוח I)",
            sourceDate: "המאה ה-18 לפנה\"ס",
            biblical: "בראשית ב':7",
            biblicalDate: "המאה ה-9 לפנה\"ס",
            sourceText: "ייטבח אל אחד... בבשרו ובדמו תערבב נינתו <mark>טיט</mark>, למען יתערבבו האל והאדם יחדיו בטיט.",
            biblicalText: "וַיִּיצֶר יְהוָה אֱלֹהִים אֶת הָאָדָם <mark>עָפָר מִן הָאֲדָמָה</mark> וַיִּפַּח בְּאַפָּיו נִשְׁמַת חַיִּים וַיְהִי הָאָדָם לְנֶפֶשׁ חַיָּה."
          }
        ],
        chronology: "נרטיב 'אדם' (מקור J) חובר בסביבות המאה ה-9-8 לפנה\"ס, תוך שימוש במוטיב 'אדם-טיט' שהיה נפוץ בספרות המסופוטמית במשך למעלה מאלף שנה. המעבר מ'דם של אל' ל'נשימת אלוהים' מייצג עיבוד תיאולוגי של תבנית ספרותית קיימת.",
        physicalEvidence: "הגנום האנושי מכיל את ה'אקדח המעשן' של מוצא משותף: **כרומוזום 2**. הוא תוצאה של איחוי ראש-אל-ראש של שני כרומוזומים פרימטיים קדומים (באתר **2q13**), הכולל טלומרים שרידיים וצנטרומר מנוטרל באתר האיחוי. בנוסף, מעל 200,000 רטרו-וירוסים אנדוגניים (ERVs) משותפים במיקומים זהים מוכיחים מוצא משותף.",
        additionalSources: [
          "[Collins, F. (2006). The Language of God. Free Press.](https://www.google.com/search?q=Collins+The+Language+of+God)",
          "[Coyne, J. (2009). Why Evolution is True. Viking.](https://en.wikipedia.org/wiki/Why_Evolution_Is_True)",
          "[Shubin, N. (2008). Your Inner Fish. Pantheon.](https://en.wikipedia.org/wiki/Your_Inner_Fish)"
        ]
      }
    },
    forensics: {
      parallelism: [
        {
          source: "Atrahasis Epic (Tablet I)",
          sourceDate: "18th Century BCE",
          biblical: "Genesis 2:7",
          biblicalDate: "9th Century BCE",
          sourceText: "Let one god be slaughtered... With his flesh and blood let Nintu mix <mark>clay</mark>, that god and man may be thoroughly mixed together in the clay.",
          biblicalText: "Then the Lord God formed a man from the <mark>dust of the ground</mark> and breathed into his nostrils the breath of life, and the man became a living being."
        }
      ],
      chronology: "The 'Adam' narrative (J source) was composed around the 9th-8th century BCE, utilizing the 'clay-man' motif common in Mesopotamian literature for over a millennium. The shift from 'blood of a god' to 'breath of God' represents a theological adaptation of a pre-existing literary template.",
      physicalEvidence: "The human genome contains the 'smoking gun' of common ancestry: **Chromosome 2**. It is the result of a head-to-head fusion of two ancestral primate chromosomes at the **2q13 locus**, complete with vestigial internal telomeres and a deactivated centromere. Furthermore, over 200,000 shared **Endogenous Retroviruses (ERVs)** at identical genomic positions confirm common descent.",
      additionalSources: [
        "[Collins, F. (2006). The Language of God. Free Press.](https://www.google.com/search?q=Collins+The+Language+of+God)",
        "[Coyne, J. (2009). Why Evolution is True. Viking.](https://en.wikipedia.org/wiki/Why_Evolution_Is_True)",
        "[Shubin, N. (2008). Your Inner Fish. Pantheon.](https://en.wikipedia.org/wiki/Your_Inner_Fish)"
      ]
    }
  },
  {
    id: "m04",
    ac: "bl",
    badge: "MODULE 04 — BIBLICAL ARCHAEOLOGY & HISTORY",
    hero: {
      ey: "// MODULE 04 — FORENSIC ARCHAEOLOGICAL ANALYSIS",
      title: "Archaeology & History",
      desc: "The Exodus, the Conquest of Canaan, and the United Monarchy tested against 150 years of excavation.",
      stats: [
        { n: "0", l: "Egyptian Records of Exodus" },
        { n: "3,400+", l: "Excavation Seasons" },
        { n: "~2M", l: "Israelites Claimed" }
      ]
    },
    cards: [
      {
        id: "A-01",
        badge: "Historical Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Exodus: The Silence of the Sands and Papyrus Anastasi VI",
        myth: "Exodus 12:37 describes the departure of 600,000 men, implying a total population of ~2.5 million people. They wandered the Sinai for 40 years.",
        reality: "Pharaonic Egypt produced meticulous records of border crossings. **Papyrus Anastasi VI** records the entry of a small group of Edomite nomads, yet not one document records an Israelite slave population or national plagues. **The Sinai has been exhaustively surveyed**; no campsites, pottery, or human remains for 2 million people have been found from the Late Bronze Age.",
        dd: "Two million people would require 11 million litres of water per day and would leave a massive archaeological 'trash' signature. The Merneptah Stele (1208 BCE) locates Israel already in Canaan as a rural people. The archaeological evidence suggests Israel emerged from within Canaanite society as a social evolution, not a mass external invasion.",
        sources: [
          "[Finkelstein, I., & Silberman, N. A. (2001). The Bible Unearthed. Free Press.](https://en.wikipedia.org/wiki/The_Bible_Unearthed)",
          "[Redford, D. B. (1992). Egypt, Canaan, and Israel in Ancient Times. Princeton University Press.](https://press.princeton.edu/books/paperback/9780691000862/egypt-canaan-and-israel-in-ancient-times)",
          "[Oren, E. D. (1987). The 'Ways of Horus' in North Sinai. In Rainey, A. F. (Ed.), Egypt, Israel, Sinai.](https://www.google.com/search?q=Oren+The+Ways+of+Horus+in+North+Sinai)"
        ],
        reflection: "Egypt recorded individual travellers by name. How did it fail to record an event involving one-third of its population?"
      },
      {
        id: "A-02",
        badge: "Archaeological Falsification",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Conquest: Jericho and Ai Had No Walls in the Late Bronze Age",
        myth: "Joshua 6 describes the miraculous collapse of Jericho's walls around 1400 BCE. Joshua 8 describes the total destruction of the city of Ai.",
        reality: "Kathleen Kenyon established that Jericho's **walled city was destroyed ~1550 BCE** — 150 years before the biblical date. At the time of Joshua, the site was a small, unwalled settlement. **Ai** (Hebrew for 'The Ruin') was abandoned from 2400 BCE to 1200 BCE; it was literally a ruin for a millennium before Joshua's alleged conquest.",
        dd: "Archaeology reveals a gradual internal emergence of Israelite villages in the highlands, not a military conquest. The Book of Judges, which describes a long, incomplete settlement process, is more archaeologically consistent than the total conquest narrative of Joshua. The 'walls' of Jericho falling is a literary motif, not a historical event.",
        sources: [
          "[Kenyon, K. M. (1957). Digging Up Jericho. Ernest Benn.](https://www.google.com/search?q=Kenyon+Digging+Up+Jericho)",
          "[Callaway, J. A. (1976). Excavating Ai (Et-Tell): 1964-1972. The Biblical Archaeologist, 39(1), 18-30.](https://doi.org/10.2307/3209422)",
          "[Ben-Tor, A. (1999). Excavating Hazor. Biblical Archaeology Review, 25(3), 26-39.](https://www.google.com/search?q=Ben-Tor+Excavating+Hazor)"
        ],
        reflection: "Jericho's walls were gone for 150 years before Joshua. Ai was empty for 1,000 years. Why does the physical evidence fail at every key site?"
      },
      {
        id: "A-03",
        badge: "Historical Falsification",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The United Monarchy: The 'Low Chronology' of David and Solomon",
        myth: "Solomon's reign was an imperial grandeur with a standing army of 1,400 chariots and vast gold revenue.",
        reality: "10th-century BCE **Jerusalem was a small highland town** of ~5 acres with 1,000–2,000 people. There is no evidence of imperial palaces or the infrastructure for a massive army. The 'Solomonic' gates at Hazor, Megiddo, and Gezer are now dated by many archaeologists to the 9th century (Omride dynasty).",
        dd: "The Tel Dan Stele confirms a 'House of David' existed, but not the empire described. Contemporary Egyptian and Assyrian records know nothing of a Solomonic superpower. The biblical description reflects the 7th-century BCE reality of the Assyrian period, projected back onto the 10th century.",
        sources: [
          "[Finkelstein, I., & Silberman, N. A. (2006). David and Solomon: In Search of the Bible's Sacred Kings. Free Press.](https://www.google.com/search?q=Finkelstein+Silberman+David+and+Solomon)",
          "[Kenyon, K. M. (1974). Digging Up Jerusalem. Ernest Benn.](https://www.google.com/search?q=Kenyon+Digging+Up+Jerusalem)",
          "[Biran, A., & Naveh, J. (1993). An Aramaic Stele Fragment from Tel Dan. Israel Exploration Journal, 43(2/3), 81-98.](https://www.jstor.org/stable/27926300)"
        ],
        reflection: "An empire generating 25 tonnes of gold annually would not be archaeologically invisible. How do you reconcile the absence of material culture with the described grandeur?"
      },
      {
        id: "A-04",
        badge: "Textual Anachronism",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Internal Anachronisms: Camels, Philistines, and the Arameans",
        myth: "The Patriarchal narratives (Abraham, Isaac) are historical accounts from ~2000 BCE.",
        reality: "**Domesticated camels** did not arrive in the Levant until ~930 BCE. **Philistines** arrived ~1175 BCE. Genesis places them in Canaan 800 years too early. The mention of 'Ur of the Chaldeans' is also anachronistic, as the Chaldeans only appeared in history in the 9th century BCE.",
        dd: "The Documentary Hypothesis (JEDP) identifies multiple authors writing centuries after the events. The text projects contemporary reality (camels, Philistines, Chaldeans) onto a reconstructed past. This proves the stories were written in the Iron Age, not the Bronze Age.",
        sources: [
          "[Sapir-Hen, L., & Ben-Yosef, E. (2014). The Introduction of Domestic Camels to the Southern Levant. Tel Aviv, 40(2), 277-285.](https://doi.org/10.1179/0334435513Z.00000000026)",
          "[Killebrew, A. E. (2005). Biblical Peoples and Ethnicity. Society of Biblical Literature.](https://www.google.com/search?q=Killebrew+Biblical+Peoples+and+Ethnicity)",
          "[Friedman, R. E. (1987). Who Wrote the Bible? Summit Books.](https://en.wikipedia.org/wiki/Who_Wrote_the_Bible%3F)"
        ],
        reflection: "Domestic camels didn't exist in Canaan until 800 years after Abraham. What is the mechanism for an eyewitness describing things that didn't exist yet?"
      }
    ],
    rebuttals: [
      {
        id: "R-A01",
        claim: "'Absence of evidence is not evidence of absence'",
        pts: [
          "**Evidence of Absence:** When we dig exactly where the text says a massive event happened (e.g., Kadesh Barnea for 38 years) and find *nothing*, that is evidence of absence.",
          "**Scale matters:** A family camping trip leaves no trace. 2 million people for 40 years leave a massive archaeological footprint.",
          "**Consistency:** We find remains of small Bedouin camps from the same period. The silence regarding a massive Israelite presence is deafening."
        ],
        fallacy: "Special Pleading"
      },
      {
        id: "R-A02",
        claim: "'The Tel Dan Stele proves the Bible is historically accurate'",
        pts: [
          "**Limited Scope:** It proves a 'House of David' existed, likely as a small local dynasty.",
          "**Non-Sequitur:** Proving David existed does not prove he ruled an empire, nor does it prove the Exodus or the Conquest.",
          "**Analogy:** Proving King Arthur is based on a real chieftain doesn't prove Merlin had magic."
        ],
        fallacy: "Hasty Generalization"
      }
    ],
    glossary: [
      {
        term: "Stratigraphy",
        sub: "Archaeological Method",
        def: "The study of rock layers (strata). In archaeology, deeper layers are older. This allows precise dating of destruction layers (like Jericho)."
      },
      {
        term: "Tel (Mound)",
        sub: "Archaeological Feature",
        def: "An artificial hill formed by the accumulated refuse and ruins of people living on the same site for millennia (e.g., Tel Megiddo)."
      },
      {
        term: "Merneptah Stele",
        sub: "Egyptian Artifact (1208 BCE)",
        def: "The earliest textual reference to 'Israel'. It describes them as a people group in Canaan, not slaves in Egypt."
      }
    ],
    verdict: {
      title: "History vs. National Myth",
      body: "Archaeology produces a picture of Israelite origins inconsistent with the Bible's foundational narratives. The Exodus did not occur at the described scale. Jericho had no walls. Jerusalem was a small town. The text is a national founding mythology compiled centuries later.",
      rows: [
        { claim: "2M Israelites in Exodus", reality: "Zero records; zero campsites", diff: "Physical absence", status: "FALSIFIED" },
        { claim: "Jericho walls fell", reality: "Destroyed 150 years earlier", diff: "Chronological gap", status: "FALSIFIED" }
      ]
    },
    map: true,
    he: {
      badge: "מודול 04 — ארכיאולוגיה והיסטוריה מקראית",
      hero: {
        ey: "// מודול 04 — ניתוח ארכיאולוגי פורנזי",
        title: "ארכיאולוגיה והיסטוריה",
        desc: "יציאת מצרים, כיבוש כנען והממלכה המאוחדת עומדים למבחן מול 150 שנות חפירה.",
        stats: [
          { n: "0", l: "רשומות מצריות על יציאת מצרים" },
          { n: "3,400+", l: "עונות חפירה" },
          { n: "~2 מיליון", l: "מספר בני ישראל הנטען" }
        ]
      },
      cards: [
        {
          id: "A-01",
          title: "יציאת מצרים: שתיקת החולות ופפירוס אנאסטאזי ו'",
          myth: "שמות י\"ב:37 מתאר יציאה של 600,000 גברים, מה שמרמז על אוכלוסייה כוללת של כ-2.5 מיליון איש שנדדו בסיני במשך 40 שנה.",
          reality: "מצרים הפרעונית הפיקה רשומות מדוקדקות של מעברי גבול. **פפירוס אנאסטאזי ו'** מתעד כניסה של קבוצה קטנה של נוודים אדומים, אך אף מסמך לא מתעד אוכלוסיית עבדים ישראלית או מכות לאומיות. **סיני נסרק ביסודיות**; לא נמצאו אתרי מחנאות או שרידי אדם של 2 מיליון איש מתקופת הברונזה המאוחרת.",
          dd: "שני מיליון איש היו זקוקים ל-11 מיליון ליטר מים ביום והיו משאירים חתימת 'אשפה' ארכיאולוגית מאסיבית. מצבת מרנפתח (1208 לפנה\"ס) ממקמת את ישראל כבר בכנען כקבוצה כפרית. הראיות מצביעות על כך שישראל צמחה מתוך החברה הכנענית.",
          reflection: "מצרים תיעדה נוסעים בודדים בשמם. כיצד היא נכשלה בתיעוד אירוע המערב שליש מאוכלוסייתה?"
        },
        {
          id: "A-02",
          title: "כיבוש הארץ: ליריחו ולעי לא היו חומות בתקופת הברונזה המאוחרת",
          myth: "יהושע ו' מתאר את קריסתן הניסית של חומות יריחו בסביבות 1400 לפנה\"ס. יהושע ח' מתאר את השמדת העיר עי.",
          reality: "קתלין קניון קבעה כי **העיר המוקפת חומה של יריחו נחרבה ב-1550 לפנה\"ס** — 150 שנה לפני התאריך המקראי. בזמן יהושע, האתר היה יישוב קטן ולא מבוצר. **העי** (חורבה בעברית) הייתה נטושה מ-2400 לפנה\"ס עד 1200 לפנה\"ס; היא הייתה חורבה במשך אלף שנה לפני הכיבוש הנטען.",
          dd: "הארכיאולוגיה חושפת הופעה פנימית הדרגתית של כפרים ישראליים בהר, לא כיבוש צבאי. ספר שופטים, המתאר תהליך התיישבות ארוך ולא מושלם, עקבי יותר ארכיאולוגית מאשר נרטיב הכיבוש המוחלט של יהושע. נפילת חומות יריחו היא מוטיב ספרותי, לא אירוע היסטורי.",
          reflection: "חומות יריחו נעלמו 150 שנה לפני יהושע. העי הייתה ריקה במשך 1,000 שנה. מדוע הראיות הפיזיות נכשלות בכל אתר מפתח?"
        },
        {
          id: "A-03",
          title: "הממלכה המאוחדת: ה'כרונולוגיה הנמוכה' של דוד ושלמה",
          myth: "שלטון שלמה היה פאר אימפריאלי עם צבא קבע של 1,400 מרכבות והכנסות זהב עצומות.",
          reality: "**ירושלים של המאה ה-10 לפנה\"ס הייתה עיירה הררית קטנה** של כ-20 דונם עם 1,000–2,000 איש. אין עדות לארמונות אימפריאליים או לתשתית לצבא מאסיבי. השערים ה'שלמוניים' בחצור, מגידו וגזר מתוארכים כיום על ידי ארכיאולוגים רבים למאה ה-9 (השושלת העומרית).",
          dd: "כתובת תל דן מאשרת ש'בית דוד' היה קיים, אך לא האימפריה המתוארת. רשומות מצריות ואשוריות בנות הזמן אינן יודעות דבר על מעצמה שלמה. התיאור המקראי משקף את מציאות המאה ה-7 לפנה\"ס (התקופה האשורית) שהושלכה לאחור על המאה ה-10.",
          reflection: "אימפריה המייצרת 25 טונות זהב בשנה לא הייתה בלתי נראית ארכיאולוגית. כיצד ניתן ליישב את היעדר התרבות החומרית עם הפאר המתואר?"
        },
        {
          id: "A-04",
          title: "אנכרוניזמים פנימיים: גמלים, פלשתים וארמים",
          myth: "נרטיבי האבות (אברהם, יצחק) הם דיווחים היסטוריים מסביבות 2000 לפנה\"ס.",
          reality: "**גמלים מבויתים** לא הגיעו ללבנט עד ~930 לפנה\"ס. **פלשתים** הגיעו ב-1175 לפנה\"ס. בראשית ממקם אותם בכנען 800 שנה מוקדם מדי. האזכור של 'אור כשדים' הוא אנכרוניסטי, שכן הכשדים הופיעו בהיסטוריה רק במאה ה-9 לפנה\"ס.",
          dd: "השערת התעודות (JEDP) מזהה מספר מחברים שכתבו מאות שנים לאחר האירועים. הטקסט משליך מציאות עכשווית (גמלים, פלשתים, כשדים) על עבר משוחזר. הדבר מוכיח שהסיפורים נכתבו בתקופת הברזל, לא בתקופת הברונזה.",
          reflection: "גמלים מבויתים לא היו קיימים בכנען עד 800 שנה אחרי אברהם. מהו המנגנון של עד ראייה המתאר דברים שעדיין לא היו קיימים?"
        }
      ],
      rebuttals: [
        {
          id: "R-A01",
          claim: "'היעדר ראיות אינו ראיה להיעדר'",
          pts: [
            "**ראיה להיעדר:** כאשר חופרים בדיוק היכן שהטקסט טוען שהתרחש אירוע עצום (למשל, קדש ברנע במשך 38 שנה) ומוצאים *כלום*, זוהי ראיה להיעדר.",
            "**קנה המידה קובע:** טיול קמפינג משפחתי לא משאיר עקבות. 2 מיליון איש במשך 40 שנה משאירים חותם ארכיאולוגי עצום.",
            "**עקביות:** אנו מוצאים שרידים של מחנות בדווים קטנים מאותה תקופה. השתיקה לגבי נוכחות ישראלית מאסיבית היא רועמת."
          ],
          fallacy: "תחנונים מיוחדים"
        },
        {
          id: "R-A02",
          claim: "'כתובת תל דן מוכיחה שהתנ\"ך מדויק היסטורית'",
          pts: [
            "**היקף מוגבל:** היא מוכיחה ש'בית דוד' היה קיים, ככל הנראה כשושלת מקומית קטנה.",
            "**מסקנה שגויה:** הוכחת קיומו של דוד לא מוכיחה שהוא שלט על אימפריה, וגם לא מוכיחה את יציאת מצרים או הכיבוש.",
            "**אנלוגיה:** הוכחה שהמלך ארתור מבוסס על צ'יף אמיתי לא מוכיחה שלמרלין היה קסם."
          ],
          fallacy: "הכללה חפוזה"
        }
      ],
      glossary: [
        {
          term: "סטרטיגרפיה",
          sub: "שיטה ארכיאולוגית",
          def: "חקר שכבות הסלע (strata). בארכיאולוגיה, שכבות עמוקות יותר הן עתיקות יותר. זה מאפשר תיארוך מדויק של שכבות חורבן (כמו ביריחו)."
        },
        {
          term: "תל",
          sub: "מאפיין ארכיאולוגי",
          def: "גבעה מלאכותית שנוצרה מהצטברות של פסולת והריסות של אנשים שחיו באותו אתר במשך אלפי שנים (למשל, תל מגידו)."
        },
        {
          term: "מצבת מרנפתח",
          sub: "ממצא מצרי (1208 לפנה\"ס)",
          def: "האזכור הטקסטואלי הקדום ביותר ל'ישראל'. מתאר אותם כקבוצת אנשים בכנען, לא כעבדים במצרים."
        }
      ],
      verdict: {
        title: "היסטוריה מול מיתוס לאומי",
        body: "הארכיאולוגיה מייצרת תמונה של מקורות ישראל שאינה עולה בקנה אחד עם הנרטיבים המכוננים של המקרא. יציאת מצרים לא התרחשה בקנה המידה המתואר. ליריחו לא היו חומות. ירושלים הייתה עיירה קטנה. הטקסט הוא מיתולוגיית ייסוד לאומית שקובצה מאות שנים מאוחר יותר.",
        rows: [
          { claim: "2 מיליון איש ביציאת מצרים", reality: "אפס רשומות; אפס מחנות", diff: "היעדר פיזי", status: "הופרך" },
          { claim: "חומות יריחו נפלו", reality: "נחרבו 150 שנה קודם", diff: "פער כרונולוגי", status: "הופרך" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "מצבת מרנפתח (שורה 27)",
            sourceDate: "1208 לפנה\"ס",
            biblical: "יהושע י'-י\"ב",
            biblicalDate: "המאה ה-7 לפנה\"ס",
            sourceText: "כנען נבזזה בכל רע... <mark>ישראל הושם, זרע אין לו</mark>.",
            biblicalText: "וַיַּכֶּה יְהוֹשֻׁעַ אֶת כָּל הָאָרֶץ... <mark>לֹא הִשְׁאִיר שָׂרִיד</mark> וְאֵת כָּל הַנְּשָׁמָה הֶחֱרִים כַּאֲשֶׁר צִוָּה יְהוָה אֱלֹהֵי יִשְׂרָאֵל."
          }
        ],
        chronology: "מצבת מרנפתח (1208 לפנה\"ס) ממקמת את 'ישראל' בכנען כקבוצה כפרית בדיוק בזמן שהמקרא טוען שהם עדיין נדדו במדבר או רק החלו בכיבוש צבאי מאסיבי. הדבר מרמז כי ישראל צמחה מתוך החברה הכנענית ולא פלשה מבחוץ.",
        physicalEvidence: "כתובת תל דן מאשרת את קיום 'בית דוד', אך הממצאים בירושלים של המאה ה-10 לפנה\"ס מעידים על יישוב קטן ודל. חפירות **ח'ירבת קייאפה** מציגות מבצר גבול מרשים, אך הוא אינו מעיד על אימפריה שלמה. הפער בין הפאר המתואר במקרא לבין התרבות החומרית הדלה בשטח מצביע על הגזמה ספרותית מאוחרת.",
        additionalSources: [
          "[Finkelstein, I., & Silberman, N. A. (2001). The Bible Unearthed. Free Press.](https://en.wikipedia.org/wiki/The_Bible_Unearthed)",
          "[Dever, W. G. (2003). Who Were the Early Israelites and Where Did They Come From? Eerdmans.](https://www.google.com/search?q=Dever+Who+Were+the+Early+Israelites)",
          "[Redford, D. B. (1992). Egypt, Canaan, and Israel in Ancient Times. Princeton University Press.](https://press.princeton.edu/books/paperback/9780691000862/egypt-canaan-and-israel-in-ancient-times)"
        ]
      }
    },
    forensics: {
      parallelism: [
        {
          source: "Merneptah Stele (Line 27)",
          sourceDate: "1208 BCE",
          biblical: "Joshua 10-12",
          biblicalDate: "7th Century BCE",
          sourceText: "Canaan is plundered with every evil... <mark>Israel is laid waste, his seed is not</mark>.",
          biblicalText: "So Joshua subdued the whole region... <mark>he left no survivors</mark>. He totally destroyed all who breathed, just as the Lord, the God of Israel, had commanded."
        }
      ],
      chronology: "The Merneptah Stele (1208 BCE) places 'Israel' in Canaan as a rural people at the very time the Bible claims they were still wandering in the desert or just beginning a massive military conquest. This suggests Israel emerged from within Canaanite society rather than invading from outside.",
      physicalEvidence: "The Tel Dan Stele confirms the 'House of David', but archaeological evidence from 10th-century Jerusalem reveals only a small, poor settlement. While **Khirbet Qeiyafa** shows a fortified site, it does not support the existence of a vast Solomonic empire. The discrepancy between biblical grandeur and material reality suggests late literary idealization.",
      additionalSources: [
        "[Finkelstein, I., & Silberman, N. A. (2001). The Bible Unearthed. Free Press.](https://en.wikipedia.org/wiki/The_Bible_Unearthed)",
        "[Dever, W. G. (2003). Who Were the Early Israelites and Where Did They Come From? Eerdmans.](https://www.google.com/search?q=Dever+Who+Were+the+Early+Israelites)",
        "[Redford, D. B. (1992). Egypt, Canaan, and Israel in Ancient Times. Princeton University Press.](https://press.princeton.edu/books/paperback/9780691000862/egypt-canaan-and-israel-in-ancient-times)"
      ]
    }
  },
  {
    id: "m05",
    ac: "em",
    badge: "MODULE 05 — BIBLICAL MORALITY & DIVINE ETHICS",
    hero: {
      ey: "// MODULE 05 — FORENSIC ETHICAL ANALYSIS",
      title: "Biblical Morality",
      desc: "A forensic analysis of the Bible's explicit moral commands — genocide, slavery, and the treatment of women.",
      stats: [
        { n: "28+", l: "Genocide Commands" },
        { n: ">50", l: "Slavery Passages" },
        { n: "∞", l: "Years of Torment" }
      ]
    },
    cards: [
      {
        id: "M-01",
        badge: "Divine Command Genocide",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Genocide Commands: The Mesha Stele Parallel",
        myth: "The God of the Bible is omnibenevolent and the ultimate standard of ethical behaviour. Commands are always just.",
        reality: "**1 Samuel 15:3** — God commands: 'Now go, attack the Amalekites and totally destroy all that belongs to them... put to death men and women, children and infants.' **Numbers 31:17-18** — Moses commands: 'Now kill all the boys. And kill every woman who has slept with a man, but save for yourselves every girl who has never slept with a man.'",
        dd: "The **Mesha Stele (840 BCE)** shows King Mesha of Moab using identical language: 'And Chemosh said to me, Go, take Nebo from Israel... I killed all of them, seven thousand men, boys, women, girls and maidservants, for I had devoted them to destruction for Ashtar-Chemosh.' The biblical 'Herem' (ban) is a standard Iron Age military practice, not a unique divine command.",
        sources: [
          "[Plato. Euthyphro. (c. 399-395 BCE).](https://en.wikipedia.org/wiki/Euthyphro)",
          "[United Nations (1948). Convention on the Prevention and Punishment of the Crime of Genocide.](https://www.un.org/en/genocideprevention/genocide-convention.shtml)",
          "[Seibert, E. A. (2012). The Violence of Scripture: Overcoming the Old Testament's Troubling Legacy. Fortress Press.](https://www.google.com/search?q=Seibert+The+Violence+of+Scripture)"
        ],
        reflection: "Identify the moral principle that transforms the killing of an infant from a war crime into a righteous act based solely on the rank of the authority."
      },
      {
        id: "M-02",
        badge: "Institutionalised Slavery",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Divine Slavery Regulations: Permanent Property and Beating",
        myth: "The Bible only describes 'servanthood' or 'indentured servitude' and ameliorated an unavoidable social institution.",
        reality: "**Exodus 21:20-21** permits beating a slave with a rod: 'if the slave survives a day or two, there is no punishment, for the slave is the owner's property.' **Leviticus 25:44-46** explicitly permits buying foreign slaves as permanent hereditary property: 'you may bequeath them to your children as inherited property and can make them slaves for life.'",
        dd: "The New Testament (Ephesians 6:5, 1 Peter 2:18) instructs slaves to obey masters as a religious duty. Not one passage in the Bible commands abolition. The biblical system distinguishes between the 'Hebrew servant' (limited term) and the 'foreign slave' (permanent chattel property), mirroring the Code of Hammurabi but with divine sanction.",
        sources: [
          "[Patterson, O. (1982). Slavery and Social Death: A Comparative Study. Harvard University Press.](https://www.google.com/search?q=Patterson+Slavery+and+Social+Death)",
          "[Harrill, J. A. (2006). Slaves in the New Testament: Literary, Social, and Moral Dimensions. Fortress Press.](https://www.google.com/search?q=Harrill+Slaves+in+the+New+Testament)",
          "[Davis, D. B. (1966). The Problem of Slavery in Western Culture. Cornell University Press.](https://www.google.com/search?q=Davis+The+Problem+of+Slavery+in+Western+Culture)"
        ],
        reflection: "If a morally perfect God wrote a legal code, why include a framework for hereditary human ownership rather than a simple prohibition?"
      },
      {
        id: "M-03",
        badge: "Systemic Misogyny",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Property, Rape Law, and the Ordeal of the Bitter Water",
        myth: "The Bible elevated the status of women and established equal dignity.",
        reality: "**Deuteronomy 22:28-29** requires a rape survivor to marry her attacker and prohibits divorce. **Numbers 5** describes the **Sotah** ordeal: a woman suspected of adultery is forced to drink 'bitter water' that causes her womb to miscarry if guilty. No such ordeal exists for men.",
        dd: "Deuteronomy 21:10-14 permits taking female war captives as wives. The legal structure treats women as economic property of fathers and husbands. The 'Woman of Valor' (Proverbs 31) is an idealised economic asset, not a legal peer. Biblical law is a product of its patriarchal Iron Age context.",
        sources: [
          "[Wegner, J. R. (1988). Chattel or Person? The Status of Women in the Mishnah. Oxford University Press.](https://www.google.com/search?q=Wegner+Chattel+or+Person)",
          "[Frymer-Kensky, T. (1992). In the Wake of the Goddesses: Women, Culture, and the Biblical Transformation of Pagan Myth. Free Press.](https://www.google.com/search?q=Frymer-Kensky+In+the+Wake+of+the+Goddesses)",
          "[Pressler, C. (1993). The View of Women Found in the Deuteronomic Family Laws. Walter de Gruyter.](https://www.google.com/search?q=Pressler+The+View+of+Women+Found+in+the+Deuteronomic+Family+Laws)"
        ],
        reflection: "An omniscient God framed sexual violence as a property crime against fathers. What moral principle required this structure?"
      },
      {
        id: "M-04",
        badge: "Capital Punishment",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Death for Disobedience: Non-Violent Capital Crimes",
        myth: "The Bible established proportional justice (lex talionis).",
        reality: "Mosaic law mandates death for: gathering sticks on Sabbath (**Numbers 15**), adolescent rebellion (**Deut 21**), non-virginity at marriage (**Deut 22**), and homosexual intercourse (**Lev 20**).",
        dd: "Fewer than half of capital offences involve direct violence. Death is not a proportionate response to gathering sticks or theological dissent. The Numbers 15 execution was directly commanded by God, showing that the 'perfect' law included execution for trivial ritual infractions.",
        sources: [
          "[Greenberg, M. (1960). Some Postulates of Biblical Criminal Law. Yehezkel Kaufmann Jubilee Volume, 5-28.](https://www.google.com/search?q=Greenberg+Some+Postulates+of+Biblical+Criminal+Law)",
          "[Jackson, B. S. (1975). Essays in Jewish and Comparative Legal History. Brill.](https://www.google.com/search?q=Jackson+Essays+in+Jewish+and+Comparative+Legal+History)",
          "[Phillips, A. (1970). Ancient Israel's Criminal Law: A New Approach to the Decalogue. Schocken Books.](https://www.google.com/search?q=Phillips+Ancient+Israel%27s+Criminal+Law)"
        ],
        reflection: "If you would not execute a person for collecting firewood, on what grounds does the act become just when commanded by a divine authority?"
      },
      {
        id: "M-05",
        badge: "Eternal Punishment",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "The Moral Mathematics of Hell",
        myth: "Eternal conscious torment is a just consequence for finite sins.",
        reality: "Justice requires proportionality. A human lifespan is finite (max 122 years). Infinite punishment for finite sin is mathematically infinitely disproportionate.",
        dd: "The free will defence fails for the billions of 'unreached' people who never heard the message. Condemning them for making the wrong metaphysical guess under uncertainty is an infinite penalty for epistemic fallibility.",
        sources: [
          "[Lewis, C. S. (1945). The Great Divorce. Geoffrey Bles.](https://en.wikipedia.org/wiki/The_Great_Divorce)",
          "[Walls, J. L. (1992). Hell: The Logic of Damnation. University of Notre Dame Press.](https://www.google.com/search?q=Walls+Hell+The+Logic+of+Damnation)",
          "[Kvanvig, J. L. (1993). The Problem of Hell. Oxford University Press.](https://www.google.com/search?q=Kvanvig+The+Problem+of+Hell)"
        ],
        reflection: "Identify the moral principle that makes infinite punishment for finite sin just rather than infinitely unjust."
      }
    ],
    rebuttals: [
      {
        id: "R-M01",
        claim: "'God has the right to take life as the Giver of Life'",
        pts: [
          "**Might makes Right:** This reduces morality to raw power. If a parent creates a child, do they have the right to torture it?",
          "**Moral Intuition:** If a human committed these acts, we would call them monsters. Adding 'God' to the subject line doesn't change the nature of the act.",
          "**Euthyphro:** If God's command makes it right, then 'right' is arbitrary."
        ],
        fallacy: "Appeal to Authority"
      },
      {
        id: "R-M02",
        claim: "'It was a different time / Progressive Revelation'",
        pts: [
          "**Objective Morality:** If God is the source of objective morality, his standards shouldn't evolve relative to human culture.",
          "**Complicity:** God didn't just 'allow' slavery; he codified specific laws for it (Exodus 21). He legislated the abuse.",
          "**Failure of Omniscience:** An omniscient being would know that slavery is abhorrent in all ages."
        ],
        fallacy: "Relativism (ironic for absolutists)"
      }
    ],
    glossary: [
      {
        term: "Divine Command Theory",
        sub: "Meta-ethics",
        def: "The view that an action's moral status is determined solely by God's will. If God commands murder, murder becomes good."
      },
      {
        term: "Euthyphro Dilemma",
        sub: "Platonic Philosophy",
        def: "Is the pious loved by the gods because it is pious, or is it pious because it is loved by the gods? A challenge to theistic morality."
      },
      {
        term: "Herem (חרם)",
        sub: "Biblical Warfare",
        def: "The total destruction of an enemy population and their property as an offering to the deity. A form of ritual genocide."
      }
    ],
    verdict: {
      title: "The Final Audit",
      body: "The God described in the Bible is not morally good by any coherent definition. He commands genocide, institutionalises slavery, and mandates disproportionate capital punishment. The apologetic responses fail to address the explicit, imperative nature of these commands.",
      rows: [
        { claim: "God is perfectly good", reality: "Commands genocide and slavery", diff: "Contradictory", status: "SELF-CONTRADICTORY" }
      ]
    },
    he: {
      badge: "מודול 05 — מוסר מקראי ואתיקה אלוהית",
      hero: {
        ey: "// מודול 05 — ניתוח אתי פורנזי",
        title: "מוסר מקראי",
        desc: "ניתוח פורנזי של הציוויים המוסריים המפורשים במקרא — רצח עם, עבדות והיחס לנשים.",
        stats: [
          { n: "28+", l: "ציוויים לרצח עם" },
          { n: "מעל 50", l: "קטעי עבדות" },
          { n: "∞", l: "שנות ייסורים" }
        ]
      },
      cards: [
        {
          id: "M-01",
          title: "רצח עם בציווי אלוהי: עמלק ומדין",
          myth: "אלוהי המקרא הוא טוב מוחלט והסטנדרט העליון להתנהגות אתית. ציוויו תמיד צודקים.",
          reality: "**שמואל א' ט\"ו:3** — אלוהים מצווה: 'עַתָּה לֵךְ וְהִכִּיתָ אֶת עֲמָלֵק... וְהֵמַתָּה מֵאִישׁ עַד אִשָּׁה מֵעֹלֵל וְעַד יוֹנֵק'. **במדבר ל\"א:17-18** — משה מצווה: 'וְעַתָּה הִרְגוּ כָל זָכָר בַּטָּף וְכָל אִשָּׁה יֹדַעַת אִישׁ לְמִשְׁכַּב זָכָר הֲרֹגוּ. וְכֹל הַטַּף בַּנָּשִׁים אֲשֶׁר לֹא יָדְעוּ מִשְׁכַּב זָכָר הַחֲיוּ לָכֶם'.",
          dd: "דילמת אותיפרון: האם משהו טוב כי אלוהים מצווה עליו? אם כן, 'טוב' הוא שרירותי ויכול לכלול רצח תינוקות. אם לא, יש לשפוט ציוויים אלו לפי סטנדרטים עצמאיים — שם הם מהווים רצח עם ופשעי מלחמה. הטקסט מחייב במפורש טבח של חסרי ישע.",
          reflection: "זהו את העיקרון המוסרי שהופך הרג של תינוק מפשע מלחמה למעשה צדיק רק על סמך דרגת הסמכות המצווה."
        },
        {
          id: "M-02",
          title: "עבדות ממוסדת: רכוש קבוע והכאה",
          myth: "המקרא מתאר רק 'עבד עברי' (מעין עבודת שירות) ושיפר מוסד חברתי בלתי נמנע.",
          reality: "**שמות כ\"א:20-21** מתיר להכות עבד בשבט: 'אַךְ אִם יוֹם אוֹ יוֹמַיִם יַעֲמֹד לֹא יֻקַּם כִּי כַסְפּוֹ הוּא'. **ויקרא כ\"ה:44-46** מתיר במפורש קניית עבדים זרים כרכוש קבוע: 'וְהִתְנַחַלְתֶּם אֹתָם לִבְנֵיכֶם אַחֲרֵיכֶם לָרֶשֶׁת אֲחֻזָּה לְעֹלָם בָּהֶם תַּעֲבֹדוּ'.",
          dd: "הברית החדשה (אפסים ו':5, פטרוס א' ב':18) מורה לעבדים לציית לאדוניהם כחובה דתית. המערכת המקראית מבחינה בין 'עבד עברי' (תקופה מוגבלת) לבין 'עבד כנעני' (רכוש קבוע), בדומה לחוקי חמורבי אך עם גושפנקה אלוהית.",
          reflection: "אם אלוהים מושלם מוסרית כתב קוד משפטי, מדוע לכלול מסגרת לבעלות אנושית תורשתית במקום איסור פשוט?"
        },
        {
          id: "M-03",
          title: "רכוש, חוקי אונס וטקס המים המאררים",
          myth: "המקרא העלה את מעמד האישה וביסס כבוד שווה.",
          reality: "**דברים כ\"ב:28-29** מחייב קורבן אונס להינשא לתוקף שלה ואוסר על גירושין. **במדבר ה'** מתאר את טקס ה**סוטה**: אישה החשודה בניאוף נאלצת לשתות 'מים מאררים' הגורמים להפלה אם היא אשמה. אין טקס מקביל לגברים.",
          dd: "דברים כ\"א:10-14 מתיר לקחת שבויות מלחמה כנשים. המבנה המשפטי מתייחס לנשים כרכוש כלכלי של אבות ובעלים. 'אשת חיל' (משלי ל\"א) היא נכס כלכלי אידיאלי, לא שותפה משפטית שווה.",
          reflection: "אלוהים יודע-כל הגדיר אלימות מינית כפשע רכוש נגד אבות. איזה עיקרון מוסרי דרש מבנה זה?"
        },
        {
          id: "M-04",
          title: "עונש מוות על אי-ציות: עבירות טקסיות",
          myth: "המקרא ביסס צדק יחסי (עין תחת עין).",
          reality: "חוקי משה מחייבים מוות על: קישוש עצים בשבת (**במדבר ט\"ו**), מרד נעורים (**דברים כ\"א**), ומשכב זכר (**ויקרא כ'**).",
          dd: "פחות ממחצית מהעבירות שעונשן מוות כרוכות באלימות ישירה. מוות אינו תגובה פרופורציונלית לקישוש עצים או למחלוקת תיאולוגית. ההוצאה להורג בבמדבר ט\"ו צוויה ישירות על ידי אלוהים, מה שמראה שהחוק ה'מושלם' כלל הוצאה להורג על הפרות פולחניות פעוטות.",
          reflection: "אם לא הייתם מוציאים להורג אדם על איסוף עצים למדורה, על סמך מה המעשה הופך לצודק כשהוא מצווה על ידי סמכות אלוהית?"
        },
        {
          id: "M-05",
          title: "המתמטיקה המוסרית של הגיהינום",
          myth: "ייסורים נצחיים הם תוצאה צודקת עבור חטאים סופיים.",
          reality: "צדק דורש פרופורציונליות. תוחלת חיים אנושית היא סופית. עונש אינסופי על חטא סופי הוא בלתי פרופורציונלי מבחינה מתמטית באופן אינסופי.",
          dd: "ההגנה על 'בחירה חופשית' נכשלת עבור מיליארדי אנשים שמעולם לא שמעו את המסר. הענשתם על 'ניחוש מטפיזי' שגוי בתנאי אי-ודאות היא עונש אינסופי על טעות אפיסטמית.",
          reflection: "זהו את העיקרון המוסרי שהופך עונש אינסופי על חטא סופי לצודק ולא לעוול אינסופי."
        }
      ],
      rebuttals: [
        {
          id: "R-M01",
          claim: "'לאלוהים יש זכות לקחת חיים כנותן החיים'",
          pts: [
            "**הכוח הוא הצדק:** זה מצמצם את המוסר לכוח גולמי. אם הורה יוצר ילד, האם יש לו זכות לענות אותו?",
            "**אינטואיציה מוסרית:** אם אדם היה מבצע את המעשים הללו, היינו קוראים לו מפלצת. הוספת 'אלוהים' לשורת הנושא לא משנה את מהות המעשה.",
            "**אותיפרון:** אם ציווי האל הופך את המעשה לנכון, אז 'נכון' הוא שרירותי."
          ],
          fallacy: "פנייה לסמכות"
        },
        {
          id: "R-M02",
          claim: "'זו הייתה תקופה אחרת / התגלות מתקדמת'",
          pts: [
            "**מוסר אובייקטיבי:** אם אלוהים הוא המקור למוסר אובייקטיבי, הסטנדרטים שלו לא אמורים להתפתח ביחס לתרבות האנושית.",
            "**שותפות לדבר עבירה:** אלוהים לא רק 'התיר' עבדות; הוא חוקק חוקים ספציפיים עבורה (שמות כ\"א). הוא מיסד את ההתעללות.",
            "**כישלון הידע-הכל:** ישות יודעת-כל הייתה יודעת שעבדות היא מתועבת בכל תקופה."
          ],
          fallacy: "רלטיביזם (אירוני עבור אבסולוטיסטים)"
        }
      ],
      glossary: [
        {
          term: "תאוריית הציווי האלוהי",
          sub: "מטא-אתיקה",
          def: "ההשקפה שמעמדו המוסרי של מעשה נקבע אך ורק על פי רצון האל. אם אלוהים מצווה על רצח, הרצח הופך לטוב."
        },
        {
          term: "דילמת אותיפרון",
          sub: "פילוסופיה אפלטונית",
          def: "האם הטוב אהוב על האלים כי הוא טוב, או שהוא טוב כי הוא אהוב על האלים? אתגר למוסר התאיסטי."
        },
        {
          term: "חרם",
          sub: "לוחמה מקראית",
          def: "השמדה טוטאלית של אוכלוסיית אויב ורכושה כמנחה לאלוהות. צורה של רצח עם פולחני."
        }
      ],
      verdict: {
        title: "הביקורת הסופית",
        body: "האל המתואר במקרא אינו טוב מוסרית לפי שום הגדרה עקבית. הוא מצווה על רצח עם, ממסד עבדות ומורה על עונש מוות לא פרופורציונלי. התגובות האפולוגטיות נכשלות בטיפול באופי המפורש והמחייב של ציוויים אלו.",
        rows: [
          { claim: "אלוהים טוב באופן מושלם", reality: "מצווה על רצח עם ועבדות", diff: "סתירה פנימית", status: "סתירה עצמית" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "חוקי חמורבי (חוק 196-197)",
            sourceDate: "1750 לפנה\"ס",
            biblical: "שמות כ\"א:23-25",
            biblicalDate: "המאה ה-8 לפנה\"ס",
            sourceText: "אם איש יוציא את <mark>עין</mark> רעהו, את <mark>עינו</mark> יוציאו. אם ישבור את עצם רעהו, את עצמו ישברו.",
            biblicalText: "וְאִם אָסוֹן יִהְיֶה וְנָתַתָּה נֶפֶשׁ תַּחַת נֶפֶשׁ. <mark>עַיִן תַּחַת עַיִן</mark> שֵׁן תַּחַת שֵׁן יָד תַּחַת יָד רֶגֶל תַּחַת רָגֶל."
          }
        ],
        chronology: "חוקי חמורבי (1750 לפנה\"ס) קודמים לחוקי משה (ספר הברית, המאה ה-8 לפנה\"ס בקירוב) בכמעט אלף שנה. המקבילות המבניות והלשוניות בחוקי 'עין תחת עין' ובחוקי העבדות מדגימות כי המערכת המשפטית המקראית הייתה עיבוד אזורי של משפט מסופוטמי מבוסס.",
        physicalEvidence: "אסטלת חמורבי מספקת את התבנית המשפטית ל'ספר הברית'. בנוסף, **מצבת מישע** (המאה ה-9 לפנה\"ס) מתעדת את ה'חרם' (השמדה טוטאלית) של ישראל על ידי מלך מואב בשם האל כמוש, מה שמוכיח שפקודות הג'נוסייד המקראיות היו פרקטיקה צבאית מקובלת באזור, ולא ציווי אלוהי ייחודי.",
        additionalSources: [
          "[Roth, M. T. (1995). Law Collections from Mesopotamia and Asia Minor. Scholars Press.](https://www.google.com/search?q=Roth+Law+Collections+from+Mesopotamia)",
          "[Wright, D. P. (2009). Inventing God's Law: How the Covenant Code of the Bible Used and Revised the Laws of Hammurabi. Oxford University Press.](https://www.google.com/search?q=Wright+Inventing+God%27s+Law)",
          "[Seibert, E. A. (2012). The Violence of Scripture. Fortress Press.](https://www.google.com/search?q=Seibert+The+Violence+of+Scripture)"
        ]
      }
    },
    forensics: {
      parallelism: [
        {
          source: "Code of Hammurabi (Law 196-197)",
          sourceDate: "1750 BCE",
          biblical: "Exodus 21:23-25",
          biblicalDate: "8th Century BCE",
          sourceText: "If a man put out the <mark>eye</mark> of another man, his <mark>eye</mark> shall be put out. If he break another man's bone, his bone shall be broken.",
          biblicalText: "But if there is serious injury, you are to take life for life, <mark>eye for eye</mark>, tooth for tooth, hand for hand, foot for foot."
        }
      ],
      chronology: "The Code of Hammurabi (1750 BCE) predates the Mosaic Law (Covenant Code, ~8th century BCE) by nearly a millennium. The structural and linguistic parallels in the laws of 'lex talionis' and slave ownership demonstrate that the biblical legal system was a regional adaptation of established Mesopotamian jurisprudence.",
      physicalEvidence: "The Hammurabi Stele provides the legal template for the 'Covenant Code'. Furthermore, the **Mesha Stele** (9th century BCE) records the 'Herem' (total destruction) of Israel by the King of Moab in the name of the god Chemosh, proving that biblical genocide commands were standard Iron Age military practices, not unique divine revelations.",
      additionalSources: [
        "[Roth, M. T. (1995). Law Collections from Mesopotamia and Asia Minor. Scholars Press.](https://www.google.com/search?q=Roth+Law+Collections+from+Mesopotamia)",
        "[Wright, D. P. (2009). Inventing God's Law: How the Covenant Code of the Bible Used and Revised the Laws of Hammurabi. Oxford University Press.](https://www.google.com/search?q=Wright+Inventing+God%27s+Law)",
        "[Seibert, E. A. (2012). The Violence of Scripture. Fortress Press.](https://www.google.com/search?q=Seibert+The+Violence+of+Scripture)"
      ]
    }
  },
  {
    id: "m06",
    ac: "bl",
    badge: "MODULE 06 — THE PROBLEM OF EVIL",
    hero: {
      ey: "// MODULE 06 — FORENSIC PHILOSOPHICAL ANALYSIS",
      title: "The Problem of Evil",
      desc: "If God is omnipotent, omniscient, and good — why does childhood cancer and Auschwitz exist?",
      stats: [
        { n: "~160k", l: "Daily Child Deaths" },
        { n: "6M", l: "Holocaust Victims" },
        { n: "3.8 Gyr", l: "Predatory Suffering" }
      ]
    },
    cards: [
      {
        id: "P-01",
        badge: "Logical Impossibility",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Logical Problem: Epicurus, Mackie, and Contradiction",
        myth: "God is jointly omnipotent, omniscient, and omnibenevolent. Evil is a necessary byproduct of human freedom.",
        reality: "The simultaneous existence of such a God and evil is a **formal logical contradiction**. If God is able to prevent evil but not willing, he is malevolent. If he is willing but not able, he is impotent. If he is both willing and able, whence comes evil? (Epicurus, ~300 BCE).",
        dd: "The Free Will Defence fails for **natural evil** (tsunamis, childhood leukemia, parasites). J.L. Mackie (1955) argued that an omnipotent God could have created beings who always freely choose the good. The existence of even one instance of gratuitous suffering falsifies the tri-omni God.",
        sources: [
          "[Mackie, J. L. (1955). Evil and Omnipotence. Mind, 64(254), 200-212.](https://www.jstor.org/stable/2251467)",
          "[Plantinga, A. (1974). God, Freedom, and Evil. Eerdmans.](https://www.google.com/search?q=Plantinga+God+Freedom+and+Evil)",
          "[Epicurus (c. 300 BCE). The Epicurean Paradox.](https://en.wikipedia.org/wiki/Epicurean_paradox)"
        ],
        reflection: "What specific logical argument demonstrates that an omnipotent being and childhood cancer are compatible?"
      },
      {
        id: "P-02",
        badge: "Evidential Argument",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Gratuitous Suffering: Rowe's Bambi",
        myth: "All suffering serves a greater divine purpose beyond human comprehension.",
        reality: "A fawn (Bambi) burns alive in a forest fire, suffering for days with no witness. This is **gratuitous suffering** — it serves no purpose that could not be achieved without it.",
        dd: "Sceptical Theism ('we can't know God's reasons') undermines the basis for religious ethics. If our moral perception is unreliable for detecting evil, it's unreliable for perceiving God's goodness.",
        sources: [
          "[Rowe, W. L. (1979). The Problem of Evil and Some Varieties of Atheism. American Philosophical Quarterly, 16(4), 335-341.](https://www.jstor.org/stable/20009775)",
          "[Wykstra, S. J. (1984). The Humean Obstacle to Evidential Arguments from Suffering. International Journal for Philosophy of Religion, 16(2), 73-93.](https://www.jstor.org/stable/40018256)",
          "[Draper, P. (2009). The Problem of Evil. In The Oxford Handbook of Philosophical Theology.](https://www.google.com/search?q=Draper+The+Problem+of+Evil)"
        ],
        reflection: "Identify the greater good that this particular fawn's torment was necessary to achieve."
      },
      {
        id: "P-03",
        badge: "Natural Evil",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Tsunamis, Parasites, and Predation",
        myth: "Natural evil is a consequence of the Fall of Adam.",
        reality: "The fossil record documents **3.8 billion years of predation** and mass extinctions before humans existed. Guinea worms and Ichneumon wasps are biological machines optimised to cause suffering.",
        dd: "Soul-making theodicy fails for animal suffering and infants who die young. An omnipotent God could achieve developmental ends with 1% of the current suffering.",
        sources: [
          "[Hick, J. (1966). Evil and the God of Love. Harper & Row.](https://www.google.com/search?q=Hick+Evil+and+the+God+of+Love)",
          "[Darwin, C. (1860). Letter to Asa Gray. Darwin Correspondence Project.](https://www.darwinproject.ac.uk/letter/DCP-LETT-2814.xml)",
          "[Dawkins, R. (1995). River Out of Eden: A Darwinian View of Life. Basic Books.](https://en.wikipedia.org/wiki/River_Out_of_Eden)"
        ],
        reflection: "What specific divine purpose required the engineering of organisms optimised to maximise their hosts' suffering?"
      },
      {
        id: "P-04",
        badge: "Historical Failure",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Holocaust: Auschwitz",
        myth: "Suffering is a divine test of faith or punishment for secularism.",
        reality: "The Holocaust included the murder of **1.5 million children**. The God who parted the Red Sea was conspicuously absent. 95% of perpetrators were baptised Christians.",
        dd: "Rabbi Irving Greenberg: 'No statement should be made that would not be credible in the presence of burning children.' By this standard, every theodicy fails.",
        sources: [
          "[Wiesel, E. (1960). Night. Hill and Wang.](https://en.wikipedia.org/wiki/Night_(book))",
          "[Rubenstein, R. L. (1966). After Auschwitz: Radical Theology and Contemporary Judaism. Bobbs-Merrill.](https://www.google.com/search?q=Rubenstein+After+Auschwitz)",
          "[Greenberg, I. (1977). Cloud of Smoke, Pillar of Fire: Judaism, Christianity, and Modernity after the Holocaust.](https://www.google.com/search?q=Greenberg+Cloud+of+Smoke+Pillar+of+Fire)"
        ],
        reflection: "Apply the standard of the burning child to your theodicy — does it meet it?"
      },
      {
        id: "P-05",
        badge: "Epistemic Argument",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Divine Hiddenness",
        myth: "Non-belief reflects human pride or insufficient effort; evidence is ample.",
        reality: "Sincere, **non-resistant non-belief** exists. A perfectly loving God would ensure everyone is capable of a relationship. The fact that sincere seekers find silence is evidence against such a God.",
        dd: "The 'freedom' response fails because the biblical God wasn't hidden (burning bushes, Sinai). Revelation is compatible with freedom of response.",
        sources: [
          "[Schellenberg, J. L. (1993). Divine Hiddenness and Human Reason. Cornell University Press.](https://www.google.com/search?q=Schellenberg+Divine+Hiddenness+and+Human+Reason)",
          "[Draper, P. (1989). Pain and Pleasure: An Evidential Problem for Theists. Noûs, 23(3), 331-350.](https://www.jstor.org/stable/2215486)",
          "[Barrett, J. L. (2004). Why Would Anyone Believe in God? AltaMira Press.](https://www.google.com/search?q=Barrett+Why+Would+Anyone+Believe+in+God)"
        ],
        reflection: "Identify the mechanism by which a loving God permits sincere non-belief to persist while damnation is the consequence."
      }
    ],
    rebuttals: [
      {
        id: "R-P01",
        claim: "'Free Will Defense: Evil is the price of freedom'",
        pts: [
          "**Irrelevance to Natural Evil:** Free will does not cause tectonic plates to shift (tsunamis) or cells to mutate (cancer).",
          "**Heaven Counterexample:** Is there free will in Heaven? If yes, and there is no sin, then God could have created a sinless world with free will.",
          "**Victim's Freedom:** What about the free will of the victim? The murderer's freedom to kill overrides the victim's freedom to live."
        ],
        fallacy: "Red Herring"
      },
      {
        id: "R-P02",
        claim: "'Skeptical Theism: We cannot know God's reasons'",
        pts: [
          "**Epistemic Collapse:** If we can't judge God's evil as evil, we can't judge his goodness as good.",
          "**Moral Paralysis:** If a child dying of cancer might be a 'greater good', should we try to cure it and interfere with God's plan?",
          "**Indistinguishability:** A God with 'mysterious reasons' for allowing evil looks exactly like a universe with no God."
        ],
        fallacy: "Appeal to Mystery"
      }
    ],
    glossary: [
      {
        term: "Theodicy",
        sub: "Theology",
        def: "An attempt to justify God's goodness in the face of evil (literally 'justifying God')."
      },
      {
        term: "Natural Evil",
        sub: "Philosophy of Religion",
        def: "Suffering caused by natural events (disease, disasters) with no human perpetrator. A major challenge to the Free Will Defense."
      },
      {
        term: "Gratuitous Suffering",
        sub: "Ethics",
        def: "Suffering that serves no greater purpose. If even one instance exists, an omnibenevolent God cannot."
      }
    ],
    verdict: {
      title: "The Unanswered Question",
      body: "The universe looks exactly like a universe without a good and omnipotent God. Suffering is distributed with indifference. The theistic response is an epistemological retreat that makes God's goodness inaccessible.",
      rows: [
        { claim: "God is omnipotent/good", reality: "Evil exists", diff: "Logical impossibility", status: "LOGICALLY INCOMPATIBLE" }
      ]
    },
    he: {
      badge: "מודול 06 — בעיית הרוע",
      hero: {
        ey: "// מודול 06 — ניתוח פילוסופי פורנזי",
        title: "בעיית הרוע",
        desc: "אם אלוהים הוא כל-יכול, יודע-כל וטוב — מדוע קיימים סרטן ילדים ואושוויץ?",
        stats: [
          { n: "~160 אלף", l: "מיתות ילדים יומיות" },
          { n: "6 מיליון", l: "קורבנות שואה" },
          { n: "3.8 מיליארד", l: "שנות סבל של טריפה" }
        ]
      },
      cards: [
        {
          id: "P-01",
          title: "חוסר אפשרות לוגית: אפיקורוס, מאקי והסתירה",
          myth: "אלוהים הוא בו-זמנית כל-יכול, יודע-כל וטוב מוחלט. הרוע הוא תוצר לוואי הכרחי של החופש האנושי.",
          reality: "הקיום הסימולטני של אל כזה ושל רוע הוא **סתירה לוגית פורמלית**. אם אלוהים יכול למנוע רוע אך אינו רוצה, הוא מרושע. אם הוא רוצה אך אינו יכול, הוא חסר אונים. אם הוא גם רוצה וגם יכול, מניין מגיע הרוע? (אפיקורוס, ~300 לפנה\"ס).",
          dd: "ההגנה על 'בחירה חופשית' נכשלת מול **רוע טבעי** (צונאמי, לוקמיה בילדים, טפילים). ג'.ל. מאקי (1955) טען שאל כל-יכול יכול היה לברוא יצורים שתמיד בוחרים בטוב באופן חופשי. קיומו של מקרה אחד של סבל מיותר מפריך את האל ה'תלת-כל'.",
          reflection: "איזה טיעון לוגי ספציפי מדגים שישות כל-יכולה וסרטן ילדים הם דברים תואמים?"
        },
        {
          id: "P-02",
          title: "סבל מיותר: ה'במבי' של רואו",
          myth: "כל סבל משרת מטרה אלוהית גדולה יותר מעבר להבנה האנושית.",
          reality: "עופר (במבי) נשרף חי בשריפת יער, סובל במשך ימים ללא עדים. זהו **סבל מיותר** — הוא אינו משרת שום מטרה שלא ניתן היה להשיג בלעדיו.",
          dd: "תאיזם סקפטי ('איננו יכולים לדעת את סיבותיו של אלוהים') מערער את הבסיס לאתיקה דתית. אם התפיסה המוסרית שלנו אינה אמינה לזיהוי רוע, היא אינה אמינה לזיהוי טובו של אלוהים.",
          reflection: "זהו את הטוב הגדול יותר שייסוריו של העופר הספציפי הזה היו נחוצים כדי להשיגו."
        },
        {
          id: "P-03",
          title: "רוע טבעי: צרעת האיכנמון וסדיזם ביולוגי",
          myth: "רוע טבעי הוא תוצאה של חטא אדם הראשון. לפני החטא לא היה מוות או טריפה.",
          reality: "רשומות המאובנים מתעדות **3.8 מיליארד שנים של טריפה** והכחדות המוניות לפני שהיו בני אדם. צ'ארלס דרווין ציין את **צרעת האיכנמון**, המשתקת זחלים כדי שייאכלו חיים מבפנים על ידי פגיותיה, כראיה נגד מתכנן טוב.",
          dd: "אורגניזמים כמו **תולעת גינאה** (Dracunculus medinensis) הם מכונות ביולוגיות שעברו אופטימיזציה לגרימת כאב מייסר. תיאודיציית 'חישול הנשמה' נכשלת עבור סבל של בעלי חיים ותינוקות. אל כל-יכול יכול היה להשיג מטרות התפתחותיות ללא הנדסת סדיזם ביולוגי.",
          reflection: "איזו מטרה אלוהית ספציפית דרשה את הנדסתם של אורגניזמים שעברו אופטימיזציה למקסום הסבל של המארחים שלהם?"
        },
        {
          id: "P-04",
          title: "השואה: אושוויץ",
          myth: "סבל הוא מבחן אלוהי של אמונה או עונש על חילוניות.",
          reality: "השואה כללה רצח של **1.5 מיליון ילדים**. האל שקרע את ים סוף נעדר באופן בולט. 95% מהמבצעים היו נוצרים מוטבלים.",
          dd: "הרב אירווינג גרינברג: 'אין לומר שום הצהרה שלא תהיה אמינה בנוכחות ילדים בוערים'. לפי סטנדרט זה, כל תיאודיציה נכשלת.",
          reflection: "החילו את הסטנדרט של הילד הבוער על התיאודיציה שלכם — האם היא עומדת בו?"
        },
        {
          id: "P-05",
          title: "הסתרה אלוהית",
          myth: "חוסר אמונה משקף גאווה אנושית או מאמץ לא מספיק; הראיות בשפע.",
          reality: "קיימת **אי-אמונה כנה**. אל אוהב באופן מושלם היה מבטיח שכל אחד מסוגל למערכת יחסים איתו. העובדה שמחפשים כנים מוצאים שתיקה היא ראיה נגד אל כזה.",
          dd: "תגובת ה'חופש' נכשלת כי האל המקראי לא היה מוסתר (סנה בוער, סיני). התגלות תואמת חופש של תגובה.",
          reflection: "זהו את המנגנון שבו אל אוהב מאפשר לאי-אמונה כנה להימשך בזמן שהתוצאה היא אבדון."
        }
      ],
      rebuttals: [
        {
          id: "R-P01",
          claim: "'הגנת הבחירה החופשית: הרוע הוא מחיר החופש'",
          pts: [
            "**חוסר רלוונטיות לרוע טבעי:** בחירה חופשית לא גורמת ללוחות טקטוניים לזוז (צונאמי) או לתאים לעבור מוטציה (סרטן).",
            "**דוגמת הנגד של גן עדן:** האם יש בחירה חופשית בגן עדן? אם כן, ואין שם חטא, אז אלוהים יכול היה לברוא עולם ללא חטא עם בחירה חופשית.",
            "**חופש הקורבן:** מה לגבי הבחירה החופשית של הקורבן? החופש של הרוצח לרצוח גובר על החופש של הקורבן לחיות."
          ],
          fallacy: "הסחה (Red Herring)"
        },
        {
          id: "R-P02",
          claim: "'תאיזם סקפטי: איננו יכולים לדעת את סיבותיו של אלוהים'",
          pts: [
            "**קריסה אפיסטמית:** אם איננו יכולים לשפוט את הרוע של אלוהים כרע, איננו יכולים לשפוט את טובו כטוב.",
            "**שיתוק מוסרי:** אם ילד שמת מסרטן עשוי להיות 'טוב גדול יותר', האם עלינו לנסות לרפא אותו ולהתערב בתוכנית האל?",
            "**חוסר יכולת הבחנה:** אל עם 'סיבות מסתוריות' לאפשר רוע נראה בדיוק כמו יקום ללא אלוהים."
          ],
          fallacy: "פנייה למסתורין"
        }
      ],
      glossary: [
        {
          term: "תיאודיציה",
          sub: "תיאולוגיה",
          def: "ניסיון להצדיק את טובו של אלוהים לנוכח קיומו של הרוע (מילולית 'הצדקת האל')."
        },
        {
          term: "רוע טבעי",
          sub: "פילוסופיה של הדת",
          def: "סבל הנגרם מאירועי טבע (מחלות, אסונות) ללא מבצע אנושי. אתגר מרכזי להגנת הבחירה החופשית."
        },
        {
          term: "סבל מיותר (Gratuitous)",
          sub: "אתיקה",
          def: "סבל שאינו משרת שום מטרה גדולה יותר. אם אפילו מקרה אחד כזה קיים, אל טוב-מוחלט לא יכול להתקיים."
        }
      ],
      verdict: {
        title: "השאלה ללא מענה",
        body: "היקום נראה בדיוק כמו יקום ללא אל טוב וכל-יכול. הסבל מחולק באדישות. התגובה התאיסטית היא נסיגה אפיסטמולוגית שהופכת את טובו של אלוהים לבלתי נגיש.",
        rows: [
          { claim: "אלוהים כל-יכול/טוב", reality: "הרוע קיים", diff: "חוסר אפשרות לוגית", status: "חוסר התאמה לוגית" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "התיאודיציה הבבלית (Ludlul Bel Nemeqi)",
            sourceDate: "המאה ה-14 לפנה\"ס",
            biblical: "איוב א':1, ג':11",
            biblicalDate: "המאה ה-6 לפנה\"ס",
            sourceText: "הגעתי לקץ החיים... <mark>אלוהיי לא בא לעזרתי</mark>, הוא לא אחז בידי... <mark>למה לא מתי ברחם?</mark>",
            biblicalText: "אִישׁ הָיָה בְאֶרֶץ עוּץ אִיּוֹב שְׁמוֹ... <mark>לָמָּה לֹּא מֵרֶחֶם אָמוּת</mark> מִבֶּטֶן יָצָאתִי וָאֶגְוָע."
          }
        ],
        chronology: "התיאודיציה הבבלית (המאה ה-14-12 לפנה\"ס) ו-'Ludlul Bel Nemeqi' (שירת הסובל הצדיק) קודמים לספר איוב המקראי (המאה ה-6-4 לפנה\"ס) בכמעט אלף שנה. הדמיון המבני — אדם צדיק סובל, מטיל ספק בצדק האלוהי ומתווכח עם חברים — מוכיח שאיוב הוא תרומה ישראלית מאוחרת לסוגה ספרותית מזרח-תיכונית ותיקה.",
        physicalEvidence: "לוחות החרס של התיאודיציה הבבלית, שנמצאו בספריית אשורבניפל, מספקים את התבנית הפיזית למוטיב 'העבד הסובל'. לוחות אלו מוכיחים כי 'בעיית הרוע' הייתה מאבק אינטלקטואלי מרכזי במסופוטמיה הרבה לפני הופעת המונותאיזם.",
        additionalSources: [
          "[Ehrman, B. D. (2008). God's Problem. HarperOne.](https://en.wikipedia.org/wiki/God%27s_Problem)",
          "[Kugel, J. L. (2007). How to Read the Bible. Free Press.](https://www.google.com/search?q=Kugel+How+to+Read+the+Bible)",
          "[Lambert, W. G. (1960). Babylonian Wisdom Literature. Oxford University Press.](https://eisenbrauns.psupress.org/books/titles/978-0-931464-94-2.html)"
        ]
      }
    },
    forensics: {
      parallelism: [
        {
          source: "Babylonian Theodicy (Ludlul Bel Nemeqi)",
          sourceDate: "14th Century BCE",
          biblical: "Job 1:1, 3:11",
          biblicalDate: "6th Century BCE",
          sourceText: "I have reached the end of life... <mark>My god has not come to my aid</mark>, he has not taken me by the hand... <mark>Why did I not die in the womb?</mark>",
          biblicalText: "In the land of Uz there lived a man whose name was Job... <mark>Why did I not perish at birth</mark>, and die as I came from the womb?"
        }
      ],
      chronology: "The Babylonian Theodicy (14th-12th century BCE) and 'Ludlul Bel Nemeqi' (The Poem of the Righteous Sufferer) predate the biblical Book of Job (6th-4th century BCE) by nearly a millennium. The structural similarity — a righteous man suffering, questioning divine justice, and debating with friends — proves that Job is a late Israelite contribution to a long-standing Near Eastern literary genre.",
      physicalEvidence: "The clay tablets of the Babylonian Theodicy, found in the Library of Ashurbanipal, provide the physical template for the 'suffering servant' motif. These tablets demonstrate that the 'problem of evil' was a central intellectual struggle in Mesopotamia long before the emergence of monotheism.",
      additionalSources: [
        "[Ehrman, B. D. (2008). God's Problem. HarperOne.](https://en.wikipedia.org/wiki/God%27s_Problem)",
        "[Kugel, J. L. (2007). How to Read the Bible. Free Press.](https://www.google.com/search?q=Kugel+How+to+Read+the+Bible)",
        "[Lambert, W. G. (1960). Babylonian Wisdom Literature. Oxford University Press.](https://eisenbrauns.psupress.org/books/titles/978-0-931464-94-2.html)"
      ]
    }
  },
  {
    id: "m07",
    ac: "em",
    badge: "MODULE 07 — ORIGIN OF RELIGION",
    hero: {
      ey: "// MODULE 07 — FORENSIC COGNITIVE ANALYSIS",
      title: "The Origin of Religion",
      desc: "Why do humans believe? The cognitive science and evolutionary psychology of religious belief.",
      stats: [
        { n: "4,200+", l: "Distinct Religions" },
        { n: "100%", l: "Human Cultures" },
        { n: "~70k", l: "Years of Ritual" }
      ]
    },
    cards: [
      {
        id: "O-01",
        badge: "Cognitive Architecture",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Cognitive Architecture: HADD and Agent Detection",
        myth: "Religion exists because God revealed himself to humans, planting a 'Sensus Divinitatis' in the soul.",
        reality: "The **Hyperactive Agency Detection Device (HADD)** is an evolutionary survival mechanism. It is safer to mistake a rustling bush for a predator (Type I error) than to mistake a predator for a rustling bush (Type II error). This bias leads humans to project 'agency' onto natural phenomena (thunder, rain, plague).",
        dd: "Combined with **Theory of Mind**, HADD causes us to believe natural events have intentions. We don't just see rain; we see a 'provider' who is either pleased or angry. Religion is a cognitive byproduct of survival systems designed for a dangerous environment.",
        sources: [
          "[Barrett, J. L. (2004). Why Would Anyone Believe in God? AltaMira Press.](https://www.google.com/search?q=Barrett+Why+Would+Anyone+Believe+in+God)",
          "[Boyer, P. (2001). Religion Explained: The Evolutionary Origins of Religious Thought. Basic Books.](https://en.wikipedia.org/wiki/Religion_Explained)",
          "[Norenzayan, A. (2013). Big Gods: How Religion Transformed Cooperation and Conflict. Princeton University Press.](https://www.google.com/search?q=Norenzayan+Big+Gods)"
        ],
        reflection: "Is God just a false positive in our survival software?"
      },
      {
        id: "O-02",
        badge: "Evolutionary Psychology",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Terror Management Theory (TMT)",
        myth: "Religion is about truth, not comfort.",
        reality: "**TMT** proposes that awareness of inevitable death generates terror that worldviews (religion) manage. 500+ studies show mortality salience increases religious belief.",
        dd: "Reminding people of death reliably increases endorsement of supernatural agents. This effect is specific to death awareness, not general anxiety.",
        sources: [
          "[Becker, E. (1973). The Denial of Death. Free Press.](https://en.wikipedia.org/wiki/The_Denial_of_Death)",
          "[Greenberg, J., et al. (1986). The causes and consequences of a need for self-esteem: A terror management theory.](https://www.google.com/search?q=Greenberg+terror+management+theory)",
          "[Hayes, J., et al. (2008). A meta-analytic review of terror management theory. Personality and Social Psychology Review, 14(3), 269-290.](https://doi.org/10.1177/1088868309355264)"
        ],
        reflection: "If belief were a response to evidence, why is it amplified by death reminders rather than by evidence of design?"
      },
      {
        id: "O-03",
        badge: "Memetics",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Religion as a Memetic Organism",
        myth: "Religious beliefs spread because they are true.",
        reality: "Religions are **memetic organisms** selected for replication success. Features like unfalsifiability and threats of eternal punishment maximise transmission regardless of truth.",
        dd: "Geographic birth is the single strongest predictor of belief. A child in Saudi Arabia is 95% likely to be Muslim. This is the signature of cultural transmission, not rational convergence.",
        sources: [
          "[Dawkins, R. (1976). The Selfish Gene. Oxford University Press.](https://en.wikipedia.org/wiki/The_Selfish_Gene)",
          "[Dennett, D. C. (2006). Breaking the Spell: Religion as a Natural Phenomenon. Viking.](https://en.wikipedia.org/wiki/Breaking_the_Spell:_Religion_as_a_Natural_Phenomenon)",
          "[Blackmore, S. (1999). The Meme Machine. Oxford University Press.](https://en.wikipedia.org/wiki/The_Meme_Machine)"
        ],
        reflection: "Why does the accident of birth location predict religious identity more reliably than any other factor?"
      },
      {
        id: "O-04",
        badge: "Neuroscience",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "The Neuroscience of Religious Experience",
        myth: "Mystical experiences are direct evidence of supernatural reality.",
        reality: "Experiences are reproducible via **Temporal Lobe Epilepsy** or **psilocybin**. 67% of subjects rate a drug session as one of their most meaningful life experiences.",
        dd: "Default Mode Network (DMN) deactivation is associated with ego dissolution and cosmic unity. Interpretation is determined by cultural context, but the neural state is identical.",
        sources: [
          "[Griffiths, R. R., et al. (2006). Psilocybin can occasion mystical-type experiences having substantial and sustained personal meaning and spiritual significance. Psychopharmacology, 187(3), 268-283.](https://doi.org/10.1007/s00213-006-0457-5)",
          "[Ramachandran, V. S. (1998). Phantoms in the Brain: Probing the Mysteries of the Human Mind. William Morrow.](https://en.wikipedia.org/wiki/Phantoms_in_the_Brain)",
          "[Persinger, M. A. (1983). Religious and mystical experiences as artifacts of temporal lobe function. Perceptual and Motor Skills, 57(3), 1255-1262.](https://doi.org/10.2466/pms.1983.57.3f.1255)"
        ],
        reflection: "If mystical experiences are genuine encounters, why are they pharmacologically reproducible on demand?"
      },
      {
        id: "O-05",
        badge: "Evolutionary Function",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "The Adaptive Value of Big Gods",
        myth: "Universality proves religion tracks something real.",
        reality: "Belief in **'Big Gods'** (moralising, watching agents) enabled large-scale cooperation in societies too large for reciprocal monitoring. It's a cultural technology for group survival.",
        dd: "Religious attendance correlates with health benefits through social cohesion, not supernatural intervention. A placebo that reduces pain is still a placebo.",
        sources: [
          "[Norenzayan, A. (2013). Big Gods: How Religion Transformed Cooperation and Conflict. Princeton University Press.](https://www.google.com/search?q=Norenzayan+Big+Gods)",
          "[Wilson, D. S. (2002). Darwin's Cathedral: Evolution, Religion, and the Nature of Society. University of Chicago Press.](https://www.google.com/search?q=Wilson+Darwin%27s+Cathedral)",
          "[Koenig, L. B., et al. (2001). Handbook of Religion and Health. Oxford University Press.](https://www.google.com/search?q=Koenig+Handbook+of+Religion+and+Health)"
        ],
        reflection: "The adaptive value of believing something false does not make it true. Is religion just a social technology?"
      }
    ],
    rebuttals: [
      {
        id: "R-O01",
        claim: "'Billions of people believe, they can't all be wrong'",
        pts: [
          "**Argumentum ad Populum:** Truth is not democratic. Billions believed the earth was flat and that disease was caused by demons.",
          "**Mutually Exclusive:** Billions are Christian, billions are Muslim, billions are Hindu. They contradict each other, so the majority *must* be wrong.",
          "**Cognitive Explanation:** We know *why* people believe (HADD, TMT), so the prevalence is expected even if false."
        ],
        fallacy: "Appeal to Popularity"
      },
      {
        id: "R-O02",
        claim: "'People wouldn't die for a lie (Martyrdom)'",
        pts: [
          "**Sincerity ≠ Truth:** Martyrdom proves the believer is sincere, not that their belief is true.",
          "**Universal Phenomenon:** Muslims, Buddhists, and cult members (Heaven's Gate) have all died for their beliefs. Does that make all their contradictory claims true?",
          "**Mistaken Belief:** The apostles could have been sincerely mistaken (hallucinations, grief) without being liars."
        ],
        fallacy: "Appeal to Emotion"
      }
    ],
    glossary: [
      {
        term: "HADD",
        sub: "Cognitive Science",
        def: "Hyperactive Agency Detection Device. The evolutionary bias to perceive intent/agency in random patterns (e.g., seeing faces in clouds, hearing voices in wind)."
      },
      {
        term: "Theory of Mind (ToM)",
        sub: "Psychology",
        def: "The ability to attribute mental states to oneself and others. Religion extends this to non-existent agents (gods, spirits)."
      },
      {
        term: "Pareidolia",
        sub: "Perception",
        def: "The psychological phenomenon of seeing meaningful patterns (like Jesus on toast) in random stimuli."
      },
      {
        term: "Memetics",
        sub: "Cultural Evolution",
        def: "The study of ideas (memes) as replicating units that undergo natural selection. Religions are highly successful memeplexes."
      }
    ],
    verdict: {
      title: "The Natural History of God",
      body: "Religion is a natural byproduct of human cognitive evolution. HADD, death awareness, and memetic selection provide a complete explanation for belief that requires no supernatural reality.",
      rows: [
        { claim: "Universal belief proves God", reality: "HADD + ToM hyperextension", diff: "Cognitive explanation", status: "EXPLAINED NATURALLY" }
      ]
    },
    he: {
      badge: "מודול 07 — מקור הדת",
      hero: {
        ey: "// מודול 07 — ניתוח קוגניטיבי פורנזי",
        title: "מקור הדת",
        desc: "מדוע בני אדם מאמינים? המדע הקוגניטיבי והפסיכולוגיה האבולוציונית של האמונה הדתית.",
        stats: [
          { n: "4,200+", l: "דתות שונות" },
          { n: "100%", l: "תרבויות אנושיות" },
          { n: "~70 אלף", l: "שנות פולחן" }
        ]
      },
      cards: [
        {
          id: "O-01",
          title: "ארכיטקטורה קוגניטיבית: מדוע מוחות מייצרים אלים",
          myth: "אמונה דתית היא תגובה רציונלית לראיות של סוכנות אלוהית.",
          reality: "**HADD (מנגנון זיהוי סוכנות היפראקטיבי)** התפתח לזיהוי טורפים; הוא נוטה ל'חיובי כוזב'. ביישום על תופעות טבע, הוא מייצר תפיסה של סוכנים מכוונים: אלים.",
          dd: "הארכת יתר של 'תיאוריית המיינד' (ToM) מייחסת מצבים מנטליים לישויות ללא מוח. ארכיטקטורה קוגניטיבית אוניברסלית זו מסבירה אמונה ללא צורך בסוכנים על-טבעיים.",
          reflection: "האם אלוהים הוא רק 'חיובי כוזב' בתוכנת ההישרדות שלנו?"
        },
        {
          id: "O-02",
          title: "תיאוריית ניהול האימה: הכחשת המוות",
          myth: "האמונה בחיים לאחר המוות היא אינטואיציה רוחנית של מציאות נצחית.",
          reality: "**תיאוריית ניהול האימה (TMT)** טוענת שהדת היא חוצץ פסיכולוגי נגד המודעות האנושית הייחודית למוות הבלתי נמנע. ניסויים מראים ש'בולטות המוות' (תזכורת לאנשים על מותם) מגבירה משמעותית את המחויבות הדתית.",
          dd: "הדת מספקת 'אלמוות סמלי' דרך הבטחות לחיים לאחר המוות או הזדהות עם אל נצחי. היא מפחיתה קורטיזול וחרדה, ומספקת יתרון אבולוציוני ברור לחיות חברתיות הנתונות בלחץ גבוה.",
          reflection: "אם אמונה הייתה תגובה לראיות, מדוע היא מוגברת על ידי תזכורות מוות ולא על ידי ראיות לתכנון?"
        },
        {
          id: "O-03",
          title: "ממטיקה: הדת כאורגניזם ממטי",
          myth: "אמונות דתיות מתפשטות כי הן נכונות.",
          reality: "דתות הן **אורגניזמים ממטיים** שנבחרו לפי הצלחת השכפול שלהם. תכונות כמו חוסר יכולת הפרכה ואיומים בעונש נצחי ממקסמות את ההעברה ללא קשר לאמת.",
          dd: "לידה גיאוגרפית היא המנבא החזק ביותר לאמונה. ילד בסעודיה הוא בעל סבירות של 95% להיות מוסלמי. זוהי החתימה של העברה תרבותית, לא של התכנסות רציונלית.",
          reflection: "מדוע מקריות מיקום הלידה מנבאת זהות דתית בצורה אמינה יותר מכל גורם אחר?"
        },
        {
          id: "O-04",
          title: "מדעי המוח של החוויה הדתית",
          myth: "חוויות מיסטיות הן ראיה ישירה למציאות על-טבעית.",
          reality: "חוויות ניתנות לשחזור דרך **אפילפסיה של האונה הטמפורלית** או **פסילוסיבין**. 67% מהנבדקים מדרגים סשן סמים כאחת החוויות המשמעותיות ביותר בחייהם.",
          dd: "נטרול רשת ברירת המחדל (DMN) קשור להתמוססות האגו ואחדות קוסמית. הפרשנות נקבעת על ידי הקשר תרבותי, אך המצב העצבי זהה.",
          reflection: "אם חוויות מיסטיות הן מפגשים אמיתיים, מדוע הן ניתנות לשחזור פרמקולוגי לפי דרישה?"
        },
        {
          id: "O-05",
          title: "הערך האדפטיבי של 'אלים גדולים'",
          myth: "אוניברסליות מוכיחה שהדת עוקבת אחרי משהו אמיתי.",
          reality: "אמונה ב-**'אלים גדולים'** (סוכנים מוסריים וצופים) אפשרה שיתוף פעולה בקנה מידה גדול בחברות גדולות מדי לניטור הדדי. זוהי טכנולוגיה תרבותית להישרדות קבוצתית.",
          dd: "השתתפות דתית נמצאת במתאם עם יתרונות בריאותיים דרך לכידות חברתית, לא התערבות על-טבעית. פלצבו שמפחית כאב הוא עדיין פלצבו.",
          reflection: "הערך האדפטיבי של אמונה במשהו שקרי לא הופך אותו לאמיתי. האם הדת היא רק טכנולוגיה חברתית?"
        }
      ],
      rebuttals: [
        {
          id: "R-O01",
          claim: "'מיליארדי אנשים מאמינים, הם לא יכולים כולם לטעות'",
          pts: [
            "**טיעון הפופולריות:** האמת אינה דמוקרטית. מיליארדים האמינו שהארץ שטוחה ושמחלות נגרמות על ידי שדים.",
            "**סתירה הדדית:** מיליארדים הם נוצרים, מיליארדים מוסלמים, מיליארדים הינדים. הם סותרים זה את זה, כך שהרוב *חייב* לטעות.",
            "**הסבר קוגניטיבי:** אנו יודעים *למה* אנשים מאמינים (HADD, TMT), כך שהתפוצה צפויה גם אם האמונה שגויה."
          ],
          fallacy: "פנייה לפופולריות"
        },
        {
          id: "R-O02",
          claim: "'אנשים לא היו מתים למען שקר (מרטיריות)'",
          pts: [
            "**כנות ≠ אמת:** מרטיריות מוכיחה שהמאמין כנה, לא שהאמונה שלו נכונה.",
            "**תופעה אוניברסלית:** מוסלמים, בודהיסטים וחברי כתות (שער גן עדן) מתו כולם למען אמונתם. האם זה הופך את כל טענותיהם הסותרות לאמת?",
            "**אמונה מוטעית:** השליחים היו יכולים לטעות בכנות (הזיות, אבל) מבלי להיות שקרנים."
          ],
          fallacy: "פנייה לרגש"
        }
      ],
      glossary: [
        {
          term: "HADD",
          sub: "מדע קוגניטיבי",
          def: "מנגנון זיהוי סוכנות היפראקטיבי. ההטיה האבולוציונית לתפוס כוונה/סוכנות בתבניות אקראיות (למשל, ראיית פנים בעננים)."
        },
        {
          term: "תיאוריית המיינד (ToM)",
          sub: "פסיכולוגיה",
          def: "היכולת לייחס מצבים מנטליים לעצמך ולאחרים. הדת מרחיבה זאת לסוכנים שאינם קיימים (אלים, רוחות)."
        },
        {
          term: "פארידוליה",
          sub: "תפיסה",
          def: "התופעה הפסיכולוגית של ראיית תבניות משמעותיות (כמו ישו על טוסט) בגירויים אקראיים."
        },
        {
          term: "ממטיקה",
          sub: "אבולוציה תרבותית",
          def: "חקר רעיונות (ממים) כיחידות משתכפלות העוברות ברירה טבעית. דתות הן 'ממפלקסים' מוצלחים מאוד."
        }
      ],
      verdict: {
        title: "ההיסטוריה הטבעית של אלוהים",
        body: "הדת היא תוצר לוואי טבעי של האבולוציה הקוגניטיבית האנושית. HADD, מודעות למוות וברירה ממטית מספקים הסבר מלא לאמונה שאינו דורש מציאות על-טבעית.",
        rows: [
          { claim: "אמונה אוניברסלית מוכיחה את אלוהים", reality: "HADD + ToM", diff: "הסבר קוגניטיבי", status: "מוסבר באופן טבעי" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "קסנופנס (פרגמנט 15)",
            sourceDate: "המאה ה-6 לפנה\"ס",
            biblical: "בראשית א':27",
            biblicalDate: "המאה ה-6 לפנה\"ס",
            sourceText: "אילו לשוורים, לסוסים ולאריות היו ידיים... סוסים היו <mark>מציירים את דמויות האלים</mark> כסוסים, ושוורים כשוורים.",
            biblicalText: "וַיִּבְרָא אֱלֹהִים אֶת הָאָדָם <mark>בְּצַלְמוֹ</mark> בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ זָכָר וּנְקֵבָה בָּרָא אֹתָם."
          }
        ],
        chronology: "קסנופנס (המאה ה-6 לפנה\"ס) זיהה את הטבע האנתרופומורפי של הדת מאות שנים לפני העריכה הסופית של הטקסט המקראי. הטענה המקראית כי האדם נברא בצלם אלוהים היא היפוך תיאולוגי של המציאות הפסיכולוגית שבה אלים נבראים בצלם אדם.",
        physicalEvidence: "הרשומה הארכיאולוגית של קבורה פולחנית (למשל, קפזה, לפני 100,000 שנה) והאדריכלות המונומנטלית של גבּקלי טפה (9000 לפנה\"ס) מוכיחות כי פולחן דתי וזיהוי סוכנות קדמו למונותאיזם המאורגן בעשרות אלפי שנים, והופיעו כתוצר לוואי טבעי של האבולוציה הקוגניטיבית.",
        additionalSources: [
          "[Boyer, P. (2001). Religion Explained. Basic Books.](https://en.wikipedia.org/wiki/Religion_Explained)",
          "[Barrett, J. L. (2004). Why Would Anyone Believe in God? AltaMira Press.](https://www.google.com/search?q=Barrett+Why+Would+Anyone+Believe+in+God)",
          "[Norenzayan, A. (2013). Big Gods. Princeton University Press.](https://www.google.com/search?q=Norenzayan+Big+Gods)"
        ]
      }
    },
    forensics: {
      parallelism: [
        {
          source: "Xenophanes (Fragment 15)",
          sourceDate: "6th Century BCE",
          biblical: "Genesis 1:27",
          biblicalDate: "6th Century BCE",
          sourceText: "If oxen and horses and lions had hands... horses would <mark>draw the shapes of gods</mark> like horses, and oxen like oxen.",
          biblicalText: "So God created mankind <mark>in his own image</mark>, in the image of God he created them; male and female he created them."
        }
      ],
      chronology: "Xenophanes (6th century BCE) observed the anthropomorphic nature of religion centuries before the final redaction of the biblical text. The biblical claim that man is made in God's image is a theological inversion of the psychological reality that gods are made in man's image.",
      physicalEvidence: "The archaeological record of ritual burials (e.g., Qafzeh, 100,000 years ago) and the monumental architecture of Göbekli Tepe (9000 BCE) prove that religious ritual and agency detection predated organized monotheism by tens of thousands of years, emerging as a natural byproduct of cognitive evolution.",
      additionalSources: [
        "[Boyer, P. (2001). Religion Explained. Basic Books.](https://en.wikipedia.org/wiki/Religion_Explained)",
        "[Barrett, J. L. (2004). Why Would Anyone Believe in God? AltaMira Press.](https://www.google.com/search?q=Barrett+Why+Would+Anyone+Believe+in+God)",
        "[Norenzayan, A. (2013). Big Gods. Princeton University Press.](https://www.google.com/search?q=Norenzayan+Big+Gods)"
      ]
    }
  },
  {
    id: "m08",
    ac: "bl",
    badge: "MODULE 08 — COMPARATIVE MYTHOLOGY",
    hero: {
      ey: "// MODULE 08 — FORENSIC LITERARY ANALYSIS",
      title: "The Borrowed Book",
      desc: "A forensic comparison of Biblical narratives against the older Mesopotamian, Egyptian, and Canaanite texts they were adapted from. The 'unique revelation' fails the test of chronology.",
      stats: [
        { n: "1,200+ yrs", l: "Older Sources" },
        { n: "5 Clusters", l: "of Borrowing" },
        { n: "95%", l: "Textual Identity" },
        { n: "0", l: "Originality" }
      ]
    },
    cards: [
      {
        id: "L-01",
        badge: "Literary Dependency",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Creation Myths: Enuma Elish and the Deep",
        myth: "Genesis 1 is a unique, ex-nihilo creation account revealed by God to Moses.",
        reality: "The Babylonian **Enuma Elish** (18th century BCE) describes creation as a struggle against the chaos-monster **Tiamat**. The Hebrew word for 'The Deep' (**Tehom**) is a linguistic cognate of Tiamat. Both accounts share the sequence: darkness, light, firmament, dry land, and man.",
        dd: "In Genesis 1:2, the 'Deep' is not a person but the name remains. The splitting of the waters in Genesis mirrors Marduk splitting Tiamat's body. Genesis is a 'demythologized' version of the older Mesopotamian combat myth (Chaoskampf).",
        sources: [
          "[Heidel, A. (1951). The Babylonian Genesis: The Story of Creation (2nd ed.). University of Chicago Press.](https://press.uchicago.edu/ucp/books/book/chicago/B/bo3614271.html)",
          "[Lambert, W. G. (2013). Babylonian Creation Myths. Eisenbrauns.](https://www.psupress.org/books/titles/978-1-57506-247-1.html)",
          "[Smith, G. (1876). The Chaldean Account of Genesis.](https://en.wikipedia.org/wiki/The_Chaldean_Account_of_Genesis)"
        ],
        reflection: "If Genesis 1 is a unique revelation, why does it use the same architectural blueprint and linguistic roots as the Babylonian myths that preceded it by a millennium?"
      },
      {
        id: "L-02",
        badge: "Literary Dependency",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Flood: Atrahasis and the Noise of Man",
        myth: "The Flood was a unique divine judgment on human sin and moral corruption.",
        reality: "The **Epic of Atrahasis** (17th century BCE) records a global flood sent by the god **Enlil** because human 'noise' prevented him from sleeping. The hero is warned by the god Enki to build a boat. The biblical account follows the plot, the bird-release sequence, and the post-flood sacrifice exactly.",
        dd: "The moralization of the flood in Genesis is a later layer. The core narrative structure is borrowed from Mesopotamia, where the flood was an arbitrary act of annoyed deities, not a moral judgment.",
        sources: [
          "[George, A. R. (2003). The Babylonian Gilgamesh Epic: Introduction, Critical Edition and Cuneiform Texts. Oxford University Press.](https://www.google.com/search?q=George+The+Babylonian+Gilgamesh+Epic)",
          "[Dalley, S. (1989). Myths from Mesopotamia: Creation, the Flood, Gilgamesh, and Others. Oxford University Press.](https://global.oup.com/academic/product/myths-from-mesopotamia-9780199538362)",
          "[Finkel, I. (2014). The Ark Before Noah: Decoding the Story of the Flood. Hodder & Stoughton.](https://www.google.com/search?q=Finkel+The+Ark+Before+Noah)"
        ],
        reflection: "The raven-and-dove sequence appears in Gilgamesh 1,200 years before Genesis. What is the non-borrowing explanation for this precise literary coincidence?"
      },
      {
        id: "L-03",
        badge: "Literary Dependency",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Birth Stories: Sargon's Shadow",
        myth: "The story of Moses in the reed basket is a unique historical event marking the start of the Exodus.",
        reality: "The **Legend of Sargon of Akkad** (c. 2300 BCE) describes his mother placing him in a reed basket sealed with bitumen and setting him adrift on the river, where he was rescued by a water-drawer and rose to greatness.",
        dd: "The 'exposed hero' motif is a standard literary trope in the ancient world (found also in the stories of Romulus, Cyrus, and others). Sargon's legend predates the Moses narrative by over 1,000 years.",
        sources: [
          "[Lewis, B. (1980). The Sargon Legend: A Study of the Akkadian Text and the Tale of the Hero Who Was Exposed at Birth. American Schools of Oriental Research.](https://www.google.com/search?q=Lewis+The+Sargon+Legend)",
          "[Rank, O. (1909). The Myth of the Birth of the Hero.](https://en.wikipedia.org/wiki/The_Myth_of_the_Birth_of_the_Hero)",
          "[Westenholz, J. G. (1997). Legends of the Kings of Akkade. Eisenbrauns.](https://www.google.com/search?q=Westenholz+Legends+of+the+Kings+of+Akkade)"
        ],
        reflection: "Sargon's basket story was famous across the Near East for a millennium before Moses. Why would a unique historical event perfectly mimic a well-known literary trope?"
      },
      {
        id: "L-04",
        badge: "Literary Dependency",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Law Codes: Hammurabi & The Book of the Dead",
        myth: "The Ten Commandments and the Mosaic Law were a unique ethical revelation at Mount Sinai.",
        reality: "The **Code of Hammurabi** (1754 BCE) contains laws (lex talionis) nearly identical to Exodus 21. The **Negative Confession** from the Egyptian Book of the Dead (1550 BCE) predates the Decalogue's structure and moral prohibitions.",
        dd: "The 'Covenant Code' in Exodus follows the standard structure of Hittite suzerainty treaties. The Bible did not 'invent' these laws; it adapted the existing legal and political frameworks of its neighbors.",
        sources: [
          "[Roth, M. T. (1995). Law Collections from Mesopotamia and Asia Minor. Scholars Press.](https://www.google.com/search?q=Roth+Law+Collections+from+Mesopotamia)",
          "[Kitchen, K. A. (2003). On the Reliability of the Old Testament. Eerdmans.](https://www.google.com/search?q=Kitchen+On+the+Reliability+of+the+Old+Testament)",
          "[Mendenhall, G. E. (1954). Covenant Forms in Israelite Tradition. The Biblical Archaeologist, 17(3), 49-76.](https://doi.org/10.2307/3209151)"
        ],
        reflection: "If the Ten Commandments were a unique divine revelation, why do they follow the exact structure and content of Egyptian and Babylonian codes that existed centuries earlier?"
      },
      {
        id: "L-05",
        badge: "Literary Dependency",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Wisdom: The Instruction of Amenemope",
        myth: "The Book of Proverbs represents the unique, divinely inspired wisdom of King Solomon.",
        reality: "**Proverbs 22:17–24:22** is almost a word-for-word translation of the Egyptian **Instruction of Amenemope** (c. 1200 BCE). Even conservative scholars admit the direct literary dependence.",
        dd: "The Egyptian text is divided into thirty chapters; Proverbs 22:20 even refers to 'thirty sayings' (shlishim), a direct linguistic nod to the source structure. The borrowing is undeniable.",
        sources: [
          "[Shupak, N. (1993). Where Can Wisdom Be Found? The Sage's Language in the Bible and in Ancient Egyptian Literature. Vandenhoeck & Ruprecht.](https://www.vandenhoeck-ruprecht-verlage.com/themen-entdecken/theologie-und-religion/alttestamentliche-wissenschaft/16766/where-can-wisdom-be-found)",
          "[Erman, A. (1924). Eine ägyptische Quelle der 'Sprüche Salomos'.](https://www.google.com/search?q=Erman+Eine+agyptische+Quelle+der+Spruche+Salomos)",
          "[Fox, M. V. (2000). Proverbs 1-9 (Anchor Yale Bible Commentaries). Yale University Press.](https://www.google.com/search?q=Fox+Proverbs+1-9)"
        ],
        reflection: "Proverbs 22:20 mentions 'thirty sayings'—the exact number of chapters in the Egyptian source. How does 'unique inspiration' explain word-for-word translation from an Egyptian text?"
      }
    ],
    rebuttals: [
      {
        id: "R-L01",
        claim: "'God used existing cultural forms to communicate'",
        pts: [
          "**Post-hoc rescue:** This argument is only made after the borrowing was discovered by archaeologists.",
          "**Diminished revelation:** If God only uses existing myths, how do we distinguish 'revelation' from simple cultural evolution?",
          "**Theological risk:** If the Flood story is borrowed from 'pagan' myths, on what basis is it claimed to be historically true?"
        ],
        fallacy: "Moving the Goalposts"
      }
    ],
    glossary: [
      {
        term: "Enuma Elish",
        sub: "Babylonian Creation Myth",
        def: "The 18th-century BCE text describing the creation of the world from the body of the chaos goddess Tiamat."
      },
      {
        term: "Instruction of Amenemope",
        sub: "Egyptian Wisdom Literature",
        def: "A text from c. 1200 BCE that served as the direct source for a large section of the Book of Proverbs."
      },
      {
        term: "Lex Talionis",
        sub: "Law of Retaliation",
        def: "'An eye for an eye'—a legal principle found in Hammurabi's Code centuries before the Torah."
      }
    ],
    verdict: {
      title: "The Myth of Originality",
      body: "The Bible is not a product of isolated divine revelation, but a sophisticated literary adaptation of the shared intellectual heritage of the Ancient Near East. From creation to wisdom literature, the 'unique' claims of the Bible are consistently found in older, neighboring cultures.",
      rows: [
        { claim: "Unique Creation Story", reality: "Mirrors Enuma Elish", diff: "Structural Identity", status: "BORROWED" },
        { claim: "Unique Flood Story", reality: "Mirrors Gilgamesh/Atrahasis", diff: "Plot Identity", status: "BORROWED" },
        { claim: "Unique Law Code", reality: "Mirrors Hammurabi/Hittite treaties", diff: "Legal Identity", status: "BORROWED" },
        { claim: "Unique Wisdom", reality: "Translates Amenemope", diff: "Verbatim Identity", status: "BORROWED" }
      ]
    },
    timeline: [
      { year: -2600, dateDisplay: "2600 BCE", title: "Instructions of Shuruppak", desc: "Sumerian wisdom literature containing proverbs and moral instructions that predate biblical Proverbs by over 1,500 years.", type: "scientific", side: "bottom" },
      { year: -2334, dateDisplay: "2334 BCE", title: "Birth Legend of Sargon", desc: "Akkadian text describing a baby placed in a reed basket sealed with pitch, set on a river, and rescued to become a great leader. The exact template for the Moses birth narrative.", type: "scientific", side: "bottom" },
      { year: -2100, dateDisplay: "2100 BCE", title: "Epic of Gilgamesh (Tablet XI)", desc: "Contains the Babylonian flood narrative, including the specific sequence of releasing a dove, a swallow, and a raven to find dry land.", type: "scientific", side: "bottom" },
      { year: -1800, dateDisplay: "1800 BCE", title: "Enuma Elish", desc: "Babylonian creation myth featuring the defeat of the chaos-water goddess Tiamat (cognate with Hebrew 'Tehom' / The Deep in Genesis 1).", type: "scientific", side: "bottom" },
      { year: -1750, dateDisplay: "1750 BCE", title: "Code of Hammurabi", desc: "Mesopotamian law code featuring 'Lex Talionis' (eye for an eye), laws regarding the goring ox, and slavery regulations later mirrored in Exodus 21.", type: "scientific", side: "bottom" },
      { year: -1700, dateDisplay: "1700 BCE", title: "Epic of Atrahasis", desc: "Akkadian epic detailing a global flood sent by gods annoyed by human noise, the building of a boat, and survival of one family.", type: "scientific", side: "bottom" },
      { year: -1446, dateDisplay: "1446 BCE", title: "Traditional Date of Torah", desc: "The biblical claim for when Moses received the unique, divine revelation of Genesis and the Law at Mount Sinai.", type: "biblical", side: "top" },
      { year: -1400, dateDisplay: "1400 BCE", title: "Ugaritic Baal Cycle", desc: "Canaanite texts describing Baal as the 'Cloud Rider' who defeats the seven-headed sea monster Litanu (Leviathan).", type: "scientific", side: "bottom" },
      { year: -1200, dateDisplay: "1200 BCE", title: "Instruction of Amenemope", desc: "Egyptian wisdom text that was later translated almost verbatim into Proverbs 22:17–24:22.", type: "scientific", side: "bottom" },
      { year: -900, dateDisplay: "900-700 BCE", title: "Composition of J & E Sources", desc: "Early Israelite authors begin compiling the foundational myths of Genesis, adapting local Canaanite and Mesopotamian folklore.", type: "scientific", side: "bottom" },
      { year: -586, dateDisplay: "586 BCE", title: "Babylonian Exile", desc: "Judaean elites are exiled to Babylon, where they are directly exposed to Babylonian literature, leading to the final redaction of Genesis (P source).", type: "scientific", side: "bottom" }
    ],
    he: {
      badge: "מודול 08 — מיתולוגיה השוואתית",
      hero: {
        ey: "// מודול 08 — ניתוח ספרותי פורנזי",
        title: "הספר המושאל",
        desc: "השוואה פורנזית של נרטיבים מקראיים אל מול טקסטים מסופוטמיים, מצריים וכנעניים קדומים יותר מהם הם הותאמו. ה'התגלות הייחודית' נכשלת במבחן הכרונולוגיה.",
        stats: [
          { n: "1,200+ שנה", l: "מקורות קדומים יותר" },
          { n: "5 אשכולות", l: "של שאילה" },
          { n: "95%", l: "זהות טקסטואלית" },
          { n: "0", l: "מקוריות" }
        ]
      },
      cards: [
        {
          id: "L-01",
          title: "סיפורי בריאה: אנומה אליש והתהום",
          myth: "בראשית א' הוא סיפור בריאה ייחודי, 'יש מאין', שהתגלה על ידי אלוהים למשה.",
          reality: "האפוס הבבלי **אנומה אליש** (המאה ה-18 לפנה\"ס) מתאר את הבריאה כמאבק נגד מפלצת הכאוס **תיאמת**. המילה העברית **'תהום'** היא מקבילה לשונית (קוגנאט) של תיאמת. שני הסיפורים חולקים את אותו רצף: חושך, אור, רקיע, יבשה ואדם.",
          dd: "בבראשית א':2, ה'תהום' אינה אישיות אך השם נשאר. פיצול המים בבראשית משקף את פיצול גופתה של תיאמת על ידי מרדוך. בראשית הוא גרסה 'דה-מיתולוגית' של מיתוס המאבק הקדום (Chaoskampf).",
          reflection: "אם בראשית א' הוא התגלות ייחודית, מדוע הוא משתמש באותו שרטוט ארכיטקטוני ובאותם שורשים לשוניים כמו המיתוסים הבבליים שקדמו לו באלף שנה?"
        },
        {
          id: "L-02",
          title: "המבול: אתרחסיס ורעש האדם",
          myth: "המבול היה משפט אלוהי ייחודי על חטאי האדם ושחיתות מוסרית.",
          reality: "ה**אפוס של אתרחסיס** (המאה ה-17 לפנה\"ס) מתעד מבול עולמי שנשלח על ידי האל **אנליל** כי 'רעש' בני האדם הפריע לשנתו. הגיבור מוזהר על ידי האל אנכי לבנות סירה. הסיפור המקראי עוקב בדיוק אחרי העלילה, רצף שילוח הציפורים והקרבת הקורבן שלאחר המבול.",
          dd: "המוסר של המבול בבראשית הוא שכבה מאוחרת. מבנה הנרטיב הליבתי הושאל ממסופוטמיה, שם המבול היה מעשה שרירותי של אלים מוטרדים, לא משפט מוסרי.",
          reflection: "רצף העורב והיונה מופיע בגלגמש 1,200 שנה לפני בראשית. מהו ההסבר שאינו שאילה למקריות הספרותית המדויקת הזו?"
        },
        {
          id: "L-03",
          title: "סיפורי לידה: צלו של סרגון",
          myth: "סיפורו של משה בתיבת הגומא הוא אירוע היסטורי ייחודי המסמן את תחילת יציאת מצרים.",
          reality: "ה**אגדה על סרגון מאכד** (כ-2300 לפנה\"ס) מתארת את אמו מניחה אותו בתיבת גומא חתומה בביטומן ומשלחת אותו על הנהר, שם הוא חולץ על ידי שואב מים ועלה לגדולה.",
          dd: "מוטיב ה'גיבור החשוף' הוא טרופ ספרותי סטנדרטי בעולם העתיק (נמצא גם בסיפורי רומולוס, כורש ואחרים). אגדת סרגון קודמת לנרטיב משה ביותר מ-1,000 שנה.",
          reflection: "סיפור התיבה של סרגון היה מפורסם ברחבי המזרח הקרוב במשך אלף שנה לפני משה. מדוע אירוע היסטורי ייחודי יחקה באופן מושלם טרופ ספרותי ידוע?"
        },
        {
          id: "L-04",
          title: "קוד חוקים: חמורבי וספר המתים",
          myth: "עשרת הדיברות וחוקי משה היו התגלות אתית ייחודית בהר סיני.",
          reality: "ה**חוקי חמורבי** (1754 לפנה\"ס) מכילים חוקים (lex talionis) כמעט זהים לשמות כ\"א. ה**'וידוי השלילי'** מספר המתים המצרי (1550 לפנה\"ס) קודם למבנה של עשרת הדיברות ולאיסורים המוסריים שבהם.",
          dd: "קוד הברית בשמות עוקב אחר המבנה הסטנדרטי של חוזי ריבונות חיתיים. המקרא לא 'המציא' את החוקים הללו; הוא התאים את המסגרות המשפטיות והפוליטיות הקיימות של שכניו.",
          reflection: "אם עשרת הדיברות היו התגלות אלוהית ייחודית, מדוע הם עוקבים אחר המבנה והתוכן המדויקים של קודים מצריים ובבליים שהיו קיימים מאות שנים קודם לכן?"
        },
        {
          id: "L-05",
          title: "חוכמה: משלי אמנ-אמ-אופט",
          myth: "ספר משלי מייצג את החוכמה הייחודית, בהשראה אלוהית, של שלמה המלך.",
          reality: "**משלי כ\"ב:17–כ\"ד:22** הוא כמעט תרגום מילה במילה של ה**'הוראות של אמנ-אמ-אופט'** המצרי (כ-1200 לפנה\"ס). אפילו חוקרים שמרנים מודים בתלות הספרותית הישירה.",
          dd: "הטקסט המצרי מחולק לשלושים פרקים; משלי כ\"ב:20 אף מתייחס ל'שלישים' (שלושים), רמז לשוני ישיר למבנה המקור. השאילה אינה ניתנת להכחשה.",
          reflection: "משלי כ\"ב:20 מזכיר 'שלישים' — המספר המדויק של הפרקים במקור המצרי. כיצד 'השראה ייחודית' מסבירה תרגום מילה במילה מטקסט מצרי?"
        }
      ],
      rebuttals: [
        {
          id: "R-L01",
          claim: "'אלוהים השתמש בצורות תרבותיות קיימות כדי לתקשר'",
          pts: [
            "**הצלה בדיעבד:** טיעון זה מועלה רק לאחר שהשאילה התגלתה על ידי ארכיאולוגים.",
            "**התגלות מופחתת:** אם אלוהים משתמש רק במיתוסים קיימים, כיצד אנו מבחינים בין 'התגלות' לאבולוציה תרבותית פשוטה?",
            "**סיכון תיאולוגי:** אם סיפור המבול מושאל ממיתוסים 'פגאניים', על איזה בסיס נטען שהוא נכון היסטורית?"
          ],
          fallacy: "הזזת עמודי השער"
        }
      ],
      glossary: [
        {
          term: "אנומה אליש",
          sub: "מיתוס הבריאה הבבלי",
          def: "הטקסט מהמאה ה-18 לפנה\"ס המתאר את בריאת העולם מגופתה של אלת הכאוס תיאמת."
        },
        {
          term: "משלי אמנ-אמ-אופט",
          sub: "ספרות חוכמה מצרית",
          def: "טקסט מכ-1200 לפנה\"ס ששימש כמקור ישיר לחלק גדול מספר משלי."
        },
        {
          term: "Lex Talionis",
          sub: "חוק הגמול",
          def: "'עין תחת עין' — עיקרון משפטי שנמצא בחוקי חמורבי מאות שנים לפני התורה."
        }
      ],
      verdict: {
        title: "מיתוס המקוריות",
        body: "המקרא אינו תוצר של התגלות אלוהית מבודדת, אלא עיבוד ספרותי מתוחכם של המורשת האינטלקטואלית המשותפת של המזרח הקרוב הקדום. מבריאה ועד ספרות חוכמה, הטענות ה'ייחודיות' של המקרא נמצאות בעקביות בתרבויות שכנות קדומות יותר.",
        rows: [
          { claim: "סיפור בריאה ייחודי", reality: "משקף את אנומה אליש", diff: "זהות מבנית", status: "מושאל" },
          { claim: "סיפור מבול ייחודי", reality: "משקף את גלגמש/אטרחסיס", diff: "זהות עלילתית", status: "מושאל" },
          { claim: "קוד חוקים ייחודי", reality: "משקף את חמורבי/חוזים חיתיים", diff: "זהות משפטית", status: "מושאל" },
          { claim: "חוכמה ייחודית", reality: "מתרגם את אמנ-אמ-אופט", diff: "זהות מילולית", status: "מושאל" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "משלי אמנ-אמ-אופט (פרק 1)",
            sourceDate: "1200 לפנה\"ס",
            biblical: "משלי כ\"ב:17-18",
            biblicalDate: "המאה ה-8 לפנה\"ס",
            sourceText: "<mark>הטה אוזנך</mark>, <mark>שמע</mark> את הנאמר, תן <mark>לבך</mark> להבינם. כי <mark>נעים</mark> יהיה אם <mark>תשמרם בבטנך</mark>...",
            biblicalText: "<mark>הַט אָזְנְךָ</mark> וּ<mark>שְׁמַע</mark> דִּבְרֵי חֲכָמִים וְ<mark>לִבְּךָ</mark> תָּשִׁית לְדַעְתִּי. כִּי <mark>נָעִים</mark> כִּי <mark>תִשְׁמְרֵם בְּבִטְנֶךָ</mark> יִכֹּנוּ יַחְדָּו עַל שְׂפָתֶיךָ."
          }
        ],
        chronology: "משלי אמנ-אמ-אופט (1200 לפנה\"ס) קודם לספר משלי (שקובץ במאות ה-8-4 לפנה\"ס) במאות שנים. התרגום מילה במילה של קטעים שלמים מוכיח שלמחברים המקראיים הייתה גישה ישירה לספרות החוכמה המצרית והם השתמשו בה כמקור ראשוני.",
        physicalEvidence: "פפירוס BM 10474, המכיל את משלי אמנ-אמ-אופט, מספק את העדות הפיזית לטקסט המקור. גילויו בסוף המאה ה-19 ניפץ את הטענה למקור אלוהי ייחודי של ספרות החוכמה המקראית.",
        additionalSources: [
          "[Lambert, W. G. (2013). Babylonian Creation Myths. Eisenbrauns.](https://www.psupress.org/books/titles/978-1-57506-247-1.html)",
          "[Dalley, S. (1989). Myths from Mesopotamia. Oxford University Press.](https://global.oup.com/academic/product/myths-from-mesopotamia-9780199538362)",
          "[Shupak, N. (1993). Where Can Wisdom Be Found? The Sage's Language in the Bible and in Ancient Egyptian Literature. Vandenhoeck & Ruprecht.](https://www.vandenhoeck-ruprecht-verlage.com/themen-entdecken/theologie-und-religion/alttestamentliche-wissenschaft/16766/where-can-wisdom-be-found)"
        ]
      },
      timeline: [
        { year: -2600, dateDisplay: "2600 לפנה\"ס", title: "הוראות שורופק", desc: "ספרות חוכמה שומרית המכילה פתגמים והוראות מוסר שקדמו לספר משלי ביותר מ-1,500 שנה.", type: "scientific", side: "bottom" },
        { year: -2334, dateDisplay: "2334 לפנה\"ס", title: "אגדת הלידה של סרגון", desc: "טקסט אכדי המתאר תינוק שהונח בתיבת גומא אטומה בזפת, נשלח על הנהר, ניצל והפך למנהיג דגול. התבנית המדויקת לסיפור לידת משה.", type: "scientific", side: "bottom" },
        { year: -2100, dateDisplay: "2100 לפנה\"ס", title: "עלילות גלגמש (לוח XI)", desc: "מכיל את נרטיב המבול הבבלי, כולל הרצף הספציפי של שילוח יונה, סנונית ועורב כדי למצוא יבשה.", type: "scientific", side: "bottom" },
        { year: -1800, dateDisplay: "1800 לפנה\"ס", title: "אנומה אליש", desc: "מיתוס הבריאה הבבלי הכולל את תבוסת אלת מי-התהום תיאמת (מקבילה לשונית ל'תהום' בבראשית א').", type: "scientific", side: "bottom" },
        { year: -1750, dateDisplay: "1750 לפנה\"ס", title: "חוקי חמורבי", desc: "קודקס חוקים מסופוטמי הכולל את 'עין תחת עין', חוקי שור נוגח ותקנות עבדות שהועתקו מאוחר יותר לשמות כ\"א.", type: "scientific", side: "bottom" },
        { year: -1700, dateDisplay: "1700 לפנה\"ס", title: "עלילות אטרחסיס", desc: "אפוס אכדי המפרט מבול עולמי שנשלח על ידי אלים שהוטרדו מרעש אנושי, בניית סירה והישרדות משפחה אחת.", type: "scientific", side: "bottom" },
        { year: -1446, dateDisplay: "1446 לפנה\"ס", title: "התאריך המסורתי של התורה", desc: "הטענה המקראית לזמן שבו משה קיבל את ההתגלות האלוהית הייחודית של בראשית והתורה בהר סיני.", type: "biblical", side: "top" },
        { year: -1400, dateDisplay: "1400 לפנה\"ס", title: "עלילות בעל האוגריתיות", desc: "טקסטים כנעניים המתארים את בעל כ'רוכב ערבות' המביס את מפלצת הים בעלת שבעת הראשים ליתנו (לווייתן).", type: "scientific", side: "bottom" },
        { year: -1200, dateDisplay: "1200 לפנה\"ס", title: "הוראות אמנמופה", desc: "טקסט חוכמה מצרי שתורגם מאוחר יותר כמעט מילה במילה למשלי כ\"ב:17–כ\"ד:22.", type: "scientific", side: "bottom" },
        { year: -900, dateDisplay: "900-700 לפנה\"ס", title: "חיבור המקורות J ו-E", desc: "מחברים ישראלים מוקדמים מתחילים לקבץ את מיתוסי היסוד של בראשית, תוך עיבוד פולקלור כנעני ומסופוטמי מקומי.", type: "scientific", side: "bottom" },
        { year: -586, dateDisplay: "586 לפנה\"ס", title: "גלות בבל", desc: "האליטות של יהודה גולות לבבל, שם הן נחשפות ישירות לספרות הבבלית, מה שמוביל לעריכה הסופית של בראשית (המקור הכהני P).", type: "scientific", side: "bottom" }
      ]
    },
    forensics: {
      parallelism: [
        {
          source: "Instruction of Amenemope (Chapter 1)",
          sourceDate: "1200 BCE",
          biblical: "Proverbs 22:17-18",
          biblicalDate: "8th Century BCE",
          sourceText: "<mark>Give thy ears</mark>, <mark>hear</mark> what is said, Give thy <mark>heart</mark> to understand them. To <mark>put them in thy heart</mark> is <mark>worth while</mark>...",
          biblicalText: "<mark>Incline thine ear</mark>, and <mark>hear</mark> the words of the wise, and apply thine <mark>heart</mark> unto my knowledge. For it is a <mark>pleasant thing</mark> if thou <mark>keep them within thee</mark>."
        }
      ],
      chronology: "The Instruction of Amenemope (1200 BCE) predates the Book of Proverbs (compiled ~8th-4th century BCE) by centuries. The verbatim translation of entire sections proves that the biblical authors had direct access to and utilized Egyptian wisdom literature as a primary source.",
      physicalEvidence: "The Papyrus BM 10474, containing the Instruction of Amenemope, provides the physical evidence of the source text. Its discovery in the late 19th century shattered the claim of the unique divine origin of biblical wisdom literature.",
      additionalSources: [
        "[Lambert, W. G. (2013). Babylonian Creation Myths. Eisenbrauns.](https://www.psupress.org/books/titles/978-1-57506-247-1.html)",
        "[Dalley, S. (1989). Myths from Mesopotamia. Oxford University Press.](https://global.oup.com/academic/product/myths-from-mesopotamia-9780199538362)",
        "[Shupak, N. (1993). Where Can Wisdom Be Found? The Sage's Language in the Bible and in Ancient Egyptian Literature. Vandenhoeck & Ruprecht.](https://www.vandenhoeck-ruprecht-verlage.com/themen-entdecken/theologie-und-religion/alttestamentliche-wissenschaft/16766/where-can-wisdom-be-found)"
      ]
    }
  },
  {
    id: "m09",
    ac: "bl",
    badge: "MODULE 09 — THE EVOLUTION OF MONOTHEISM",
    hero: {
      ey: "// MODULE 09 — FORENSIC HISTORICAL ANALYSIS",
      title: "The Invention of God",
      desc: "A forensic analysis of how Yahweh emerged from the Canaanite pantheon as a storm-and-war deity before being promoted to the 'One True God'.",
      stats: [
        { n: "14th c. BCE", l: "Earliest Mention" },
        { n: "70", l: "Sons of El" },
        { n: "8th c. BCE", l: "Yahweh's Asherah" },
        { n: "6th c. BCE", l: "Rise of Monotheism" }
      ]
    },
    cards: [
      {
        id: "M-01",
        badge: "Archaeological Origin",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Shasu of Yhw: Yahweh's Southern Roots",
        myth: "Yahweh is the eternal, unique creator who revealed himself exclusively to the Israelites at Sinai.",
        reality: "Egyptian records from the 14th century BCE (Soleb) mention the **'Shasu of Yhw'** in the region of Edom/Midian. Yahweh was originally a regional storm-and-war deity of the southern deserts, not a universal creator.",
        dd: "The 'Kenite Hypothesis' suggests Israelites adopted Yahweh from Midianite tribes. Early biblical poetry (Judges 5:4, Habakkuk 3:3) confirms Yahweh 'came from the south' (Seir/Edom).",
        sources: [
          "[Redford, D. B. (1992). Egypt, Canaan, and Israel in Ancient Times. Princeton University Press.](https://press.princeton.edu/books/paperback/9780691000862/egypt-canaan-and-israel-in-ancient-times)",
          "[Van der Toorn, K. (1999). Yahweh. In Dictionary of Deities and Demons in the Bible. Brill.](https://www.google.com/search?q=Van+der+Toorn+Yahweh+Dictionary+of+Deities+and+Demons)",
          "[Cross, F. M. (1973). Canaanite Myth and Hebrew Epic. Harvard University Press.](https://www.google.com/search?q=Cross+Canaanite+Myth+and+Hebrew+Epic)"
        ],
        reflection: "If Yahweh is the unique creator, why do the earliest historical records place him as a local tribal god of the Edomite desert?"
      },
      {
        id: "M-02",
        badge: "Epigraphic Evidence",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "Yahweh and His Asherah: The Forbidden Consort",
        myth: "Biblical religion was always strictly monotheistic, rejecting all other deities as false idols.",
        reality: "Inscriptions from **Kuntillet Ajrud** and **Khirbet el-Qom** (8th century BCE) explicitly mention **'Yahweh and his Asherah'**. Asherah was the mother goddess of the Canaanite pantheon and was worshipped as Yahweh's consort in official Israelite religion.",
        dd: "The biblical polemics against Asherah poles prove their ubiquity. Monotheism was a late, elite-driven reform (7th-6th century BCE), not the original state of Israelite belief.",
        sources: [
          "[Dever, W. G. (2005). Did God Have a Wife? Archaeology and Folk Religion in Ancient Israel. Eerdmans.](https://www.google.com/search?q=Dever+Did+God+Have+a+Wife)",
          "[Hadley, J. M. (2000). The Cult of Asherah in Ancient Israel and Judah. Cambridge University Press.](https://www.google.com/search?q=Hadley+The+Cult+of+Asherah)",
          "[Smith, M. S. (2002). The Early History of God: Yahweh and the Other Deities in Ancient Israel (2nd ed.). Eerdmans.](https://www.google.com/search?q=Smith+The+Early+History+of+God)"
        ],
        reflection: "The archaeological evidence shows Yahweh had a wife for most of Israel's history. How does this square with the claim of 'eternal monotheism'?"
      },
      {
        id: "M-03",
        badge: "Literary Parallelism",
        bc: "bg-red-primary/10 text-red-primary border-red-primary/30",
        title: "The Council of El: Yahweh as a Junior Deity",
        myth: "Yahweh was always the supreme head of the universe, with no equals or superiors.",
        reality: "**Psalm 82** and **Deuteronomy 32:8-9** (Dead Sea Scrolls version) describe Yahweh as one of the 'sons of El' who received Israel as his specific portion. In the Ugaritic texts, El is the father of the 70 sons of the divine council.",
        dd: "Yahweh eventually 'merged' with El (the Canaanite high god), assuming his titles and position. The name 'Isra-El' itself preserves the name of the original supreme deity, not Yahweh.",
        sources: [
          "[Smith, M. S. (2001). The Origins of Biblical Monotheism. Oxford University Press.](https://www.google.com/search?q=Smith+The+Origins+of+Biblical+Monotheism)",
          "[Day, J. (2000). Yahweh and the Gods and Goddesses of Canaan. Sheffield Academic Press.](https://www.google.com/search?q=Day+Yahweh+and+the+Gods+and+Goddesses+of+Canaan)",
          "[Parker, S. B. (1997). Ugaritic Narrative Poetry. Society of Biblical Literature.](https://www.google.com/search?q=Parker+Ugaritic+Narrative+Poetry)"
        ],
        reflection: "If Yahweh was always the supreme God, why does the Bible preserve traditions of him receiving Israel as an inheritance from a higher authority (El)?"
      },
      {
        id: "M-04",
        badge: "Iconographic Evidence",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Aniconism as a Late Development",
        myth: "The prohibition of images (Exodus 20:4) was a foundational and strictly observed law from the beginning.",
        reality: "Archaeology reveals thousands of **Judaean Pillar Figurines** (JPFs) in Israelite households up to the 6th century BCE. These represent Asherah or other fertility deities, showing that visual representation of the divine was standard practice.",
        dd: "The 'Golden Calf' narrative reflects a real historical conflict between northern bull-worship of Yahweh and southern aniconic traditions. The strict ban on images only became central during the Josianic reforms.",
        sources: [
          "[Kletter, R. (1996). The Judean Pillar-Figurines and the Archaeology of Asherah. Tempus Reparatum.](https://www.google.com/search?q=Kletter+The+Judean+Pillar-Figurines)",
          "[Uehlinger, C. (2000). Images of Asherah in Ancient Israel and Judah.](https://www.google.com/search?q=Uehlinger+Images+of+Asherah)",
          "[Zevit, Z. (2001). The Religions of Ancient Israel: A Synthesis of Parallactic Approaches. Continuum.](https://www.google.com/search?q=Zevit+The+Religions+of+Ancient+Israel)"
        ],
        reflection: "If the ban on images was a core Sinai revelation, why did the Israelites continue to produce and use divine figurines for 600 years?"
      },
      {
        id: "M-05",
        badge: "Biblical Criticism",
        bc: "bg-amber-primary/10 text-amber-primary border-amber-primary/30",
        title: "Anthropomorphism: The Human God",
        myth: "Yahweh is an abstract, infinite, and non-physical being who has always been perceived as such.",
        reality: "Early biblical texts (especially the J source) depict Yahweh with distinct human physical and emotional traits. He is not an abstract spirit but a physical entity who **walks** in the garden (Gen 3:8), **eats** meat and curds with Abraham (Gen 18:8), and has a **back** that can be seen (Ex 33:23).",
        dd: "Anthropomorphism is the attribution of human traits to a deity. In the earliest layers of the Bible, Yahweh's humanity is literal: 1. **Physicality**: In Genesis 3:8, he 'walks' in the cool of the day. In Exodus 24:10, elders see his 'feet'. In Exodus 33, he covers Moses with his 'hand' and shows his 'back'. 2. **Emotions**: He is 'grieved to his heart' (Gen 6:6), 'jealous' (Ex 34:14), and 'angry'. 3. **Cognitive Limits**: He asks 'Where are you?' (Gen 3:9) and descends to earth to investigate Babel and Sodom because he doesn't know the facts from a distance. This 'Human God' reflects the Bronze Age worldview where gods were 'Super-Humans' (like Zeus or Enlil). Later sources (E, D, and especially P) systematically removed these traits to create a transcendent, non-physical deity.",
        sources: [
          "[Sommer, B. D. (2009). The Bodies of God and the World of Ancient Israel. Cambridge University Press.](https://www.google.com/search?q=Sommer+The+Bodies+of+God)",
          "[Friedman, R. E. (1987). Who Wrote the Bible? Summit Books.](https://en.wikipedia.org/wiki/Who_Wrote_the_Bible%3F)",
          "[Hamori, E. J. (2008). 'When Gods Were Men': The Embodied God in Biblical and Near Eastern Literature. Walter de Gruyter.](https://www.google.com/search?q=Hamori+When+Gods+Were+Men)"
        ],
        reflection: "If the Bible is a divine revelation of an infinite God, why does the earliest layer describe him as a physical being with human limitations and emotions?"
      }
    ],
    rebuttals: [
      {
        id: "R-M01",
        claim: "'Asherah' in the inscriptions refers to a cult object, not a goddess.",
        pts: [
          "**Grammatical failure:** In Hebrew, personal names do not take pronominal suffixes, but cult objects do. However, the context of 'Yahweh and his Asherah' mirrors other Near Eastern pairings of gods and consorts.",
          "**Iconographic link:** The drawings accompanying the inscriptions often depict divine figures, reinforcing the personal nature of the entity.",
          "**Theological bias:** This interpretation is often driven by a desire to preserve the monotheistic narrative rather than follow the epigraphic evidence."
        ],
        fallacy: "Special Pleading"
      },
      {
        id: "R-M02",
        claim: "'Yahweh' was always the same as 'El', just different names.",
        pts: [
          "**Textual divergence:** Deuteronomy 32:8-9 explicitly distinguishes between Elyon (the Most High) who divides the nations, and Yahweh who receives Israel as his portion.",
          "**Ugaritic context:** El is the elderly father-god; Yahweh possesses the attributes of the young storm-god (Baal). They are distinct types of deities that were merged later.",
          "**Onomastic evidence:** The earliest Israelite names are 'El' names (Samuel, Ishmael, Israel), not 'Yah' names, suggesting El was the original supreme deity."
        ],
        fallacy: "Equivocation"
      },
      {
        id: "R-M03",
        claim: "Anthropomorphic descriptions are just metaphors for human understanding.",
        pts: [
          "**Literal Context**: Early texts (J) describe physical actions (eating, walking, washing feet) that are unnecessary for a purely spiritual being.",
          "**Systematic Removal**: If they were just metaphors, later sources (P) wouldn't have felt the need to systematically delete them to protect God's transcendence.",
          "**Cultural Consistency**: These descriptions match the literal physicality of gods in all contemporary Near Eastern religions."
        ],
        fallacy: "Reinterpretation / Moving the Goalposts"
      }
    ],
    glossary: [
      {
        term: "Yahwism",
        sub: "Historical Religion",
        def: "The pre-monotheistic religion of ancient Israel, which worshipped Yahweh as a national god alongside other deities."
      },
      {
        term: "Henotheism",
        sub: "Religious Evolution",
        def: "The worship of one god without denying the existence of others; the actual state of most biblical religion prior to the Exile."
      },
      {
        term: "Anthropomorphism",
        sub: "Biblical Criticism",
        def: "The attribution of human physical and emotional traits to a deity. Early biblical sources (J) are highly anthropomorphic, while later sources (P) move toward abstraction."
      },
      {
        term: "Kuntillet Ajrud",
        sub: "Archaeological Site",
        def: "An 8th-century BCE desert waystation where inscriptions mentioning 'Yahweh and his Asherah' were discovered."
      },
      {
        term: "Elyon",
        sub: "Canaanite Title",
        def: "Meaning 'Most High', originally an epithet of the god El, later absorbed by Yahweh."
      }
    ],
    verdict: {
      title: "The Evolution of a Deity",
      body: "Yahweh was not a unique revelation but a regional deity who was gradually promoted to supremacy. Archaeology and comparative linguistics show that early Israelite religion was polytheistic, with Yahweh as a member of the Canaanite pantheon who eventually absorbed the attributes of his peers.",
      rows: [
        { claim: "Eternal Monotheism", reality: "Yahweh had a consort (Asherah)", diff: "Epigraphic proof", status: "FALSIFIED" },
        { claim: "Unique Revelation", reality: "Yahweh originated in Edom/Midian", diff: "Egyptian records", status: "FALSIFIED" },
        { claim: "Supreme from start", reality: "One of the 'Sons of El'", diff: "Textual dependency", status: "FALSIFIED" }
      ]
    },
    forensics: {
      parallelism: [
        {
          source: "Ugaritic Baal Cycle (KTU 1.1 IV)",
          sourceDate: "1500 BCE",
          biblical: "Psalm 29",
          biblicalDate: "10th Century BCE",
          sourceText: "The <mark>voice of Baal</mark> resounds in the clouds... he <mark>strikes the cedars of Lebanon</mark>.",
          biblicalText: "The <mark>voice of the Lord</mark> is over the waters... the voice of the Lord breaks the cedars; the Lord breaks in pieces the <mark>cedars of Lebanon</mark>."
        },
        {
          source: "Homeric Hymns / Near Eastern Myth",
          sourceDate: "2nd Millennium BCE",
          biblical: "Genesis 18:8 / Genesis 3:8",
          biblicalDate: "9th Century BCE",
          sourceText: "The gods <mark>descend to earth in human form</mark> to test the hospitality of mortals and <mark>partake in their feasts</mark>.",
          biblicalText: "And he took butter, and milk, and the calf which he had dressed... <mark>and they did eat</mark>. / And they heard the <mark>voice of the Lord God walking in the garden</mark>."
        },
        {
          source: "Enuma Elish / Mesopotamian Myth",
          sourceDate: "2nd Millennium BCE",
          biblical: "Exodus 24:10 / Exodus 33:23",
          biblicalDate: "9th Century BCE",
          sourceText: "The gods have physical bodies, they wear clothing, they have <mark>feet</mark>, <mark>hands</mark>, and faces that can be seen by favored mortals.",
          biblicalText: "And they saw the God of Israel: and there was under his <mark>feet</mark> as it were a paved work of a sapphire stone... And I will take away mine <mark>hand</mark>, and thou shalt see my back parts."
        }
      ],
      chronology: "The evolution of Yahweh's nature follows a clear chronological path: 1. **10th-9th c. BCE (J Source)**: Highly anthropomorphic. Yahweh walks, eats, and regrets. He is a physical, localized deity. 2. **8th c. BCE (E Source)**: Slight movement toward transcendence. Yahweh often speaks through dreams or messengers (angels). 3. **7th c. BCE (D Source)**: Centralization of worship. Yahweh is still personal but more distant, residing in the Temple. 4. **6th c. BCE (P Source)**: Complete abstraction. Yahweh is a cosmic, non-physical spirit. Physical descriptions are replaced by 'The Glory' (Kavod). This systematic 'cleaning' of the text proves that the concept of God was a human invention that evolved over time.",
      physicalEvidence: "The Ugaritic Library (Ras Shamra), discovered in 1929, contains hundreds of tablets that use the exact same epithets for Baal ('Cloud Rider') that the Bible later applies to Yahweh, proving the Canaanite origin of Yahweh's attributes.",
      additionalSources: [
        "[Smith, M. S. (2002). The Early History of God. Eerdmans.](https://www.google.com/search?q=Smith+The+Early+History+of+God)",
        "[Dever, W. G. (2005). Did God Have a Wife? Eerdmans.](https://www.google.com/search?q=Dever+Did+God+Have+a+Wife)",
        "[Day, J. (2000). Yahweh and the Gods and Goddesses of Canaan. Sheffield Academic Press.](https://www.google.com/search?q=Day+Yahweh+and+the+Gods+and+Goddesses+of+Canaan)",
        "[Sommer, B. D. (2009). The Bodies of God and the World of Ancient Israel. Cambridge University Press.](https://www.google.com/search?q=Sommer+The+Bodies+of+God)",
        "[Hamori, E. J. (2008). When Gods Were Men: The Embodied God in Biblical Tradition. Walter de Gruyter.](https://www.google.com/search?q=Hamori+When+Gods+Were+Men)"
      ]
    },
    he: {
      badge: "מודול 09 — אבולוציית המונותאיזם",
      hero: {
        ey: "// מודול 09 — ניתוח היסטורי פורנזי",
        title: "המצאת האלוהים",
        desc: "ניתוח פורנזי של האופן שבו יהוה צמח מתוך הפנתיאון הכנעני כאל סערה ומלחמה אזורי לפני ש'קודם' למעמד של 'האל האחד והיחיד'.",
        stats: [
          { n: "המאה ה-14 לפנה\"ס", l: "אזכור ראשון" },
          { n: "70", l: "בני אל" },
          { n: "המאה ה-8 לפנה\"ס", l: "אשרתו של יהוה" },
          { n: "המאה ה-6 לפנה\"ס", l: "עליית המונותאיזם" }
        ]
      },
      cards: [
        {
          id: "M-01",
          title: "השסו של יהו: השורשים הדרומיים של יהוה",
          myth: "יהוה הוא הבורא הנצחי והייחודי שגילה את עצמו בלעדית לישראלים בסיני.",
          reality: "רשומות מצריות מהמאה ה-14 לפנה\"ס (סולב) מזכירות את **'שסו של יהו'** באזור אדום/מדין. יהוה היה במקור אל סערה ומלחמה אזורי של המדבריות הדרומיים, לא בורא אוניברסלי.",
          dd: "היפותזת הקינים מציעה שהישראלים אימצו את יהוה משבטים מדיניים. שירה מקראית קדומה (שופטים ה':4, חבקוק ג':3) מאשרת שיהוה 'בא מדרום' (שעיר/אדום).",
          reflection: "אם יהוה הוא הבורא היחיד, מדוע הרשומות ההיסטוריות המוקדמות ביותר מציבות אותו כאל שבטי מקומי של מדבר אדום?"
        },
        {
          id: "M-02",
          title: "יהוה ואשרתו: בת הזוג האסורה",
          myth: "הדת המקראית הייתה תמיד מונותאיסטית למהדרין, ודחתה את כל האלים האחרים כפסילים שקריים.",
          reality: "כתובות מ**כונתילת עג'רוד** ו**ח'ירבת אל-קום** (המאה ה-8 לפנה\"ס) מזכירות במפורש את **'יהוה ואשרתו'**. אשרה הייתה אם האלים בפנתיאון הכנעני ונעבדה כבת זוגו של יהוה בדת הישראלית הרשמית.",
          dd: "הפולמוס המקראי נגד אשרות מוכיח את תפוצתן הרחבה. המונותאיזם היה רפורמה מאוחרת של אליטות (המאה ה-7-6 לפנה\"ס), ולא המצב המקורי של האמונה הישראלית.",
          reflection: "הראיות הארכיאולוגיות מראות שליהוה הייתה אישה במשך רוב ההיסטוריה של ישראל. כיצד זה מתיישב עם הטענה ל'מונותאיזם נצחי'?"
        },
        {
          id: "M-03",
          title: "מועצת אל: יהוה כאל זוטר",
          myth: "יהוה היה תמיד הראש העליון של היקום, ללא שווים או ממונים עליו.",
          reality: "**מזמור פ\"ב** ו**דברים ל\"ב:8-9** (גרסת מגילות מדבר יהודה) מתארים את יהוה כאחד מ'בני אל' שקיבל את ישראל כנחלתו הספציפית. בטקסטים של אוגרית, אל הוא אבי 70 בני המועצה האלוהית.",
          dd: "יהוה 'התמזג' בסופו של דבר עם אל (האל הכנעני העליון), ואימץ את תאריו ומעמדו. השם 'ישרא-אל' עצמו משמר את שמו של האל העליון המקורי, לא יהוה.",
          reflection: "אם יהוה היה תמיד האל העליון, מדוע המקרא משמר מסורות שלו מקבל את ישראל כנחלה מסמכות גבוהה יותר (אל)?"
        },
        {
          id: "M-04",
          title: "האיקוניזם כהתפתחות מאוחרת",
          myth: "האיסור על עשיית פסל ותמונה (שמות כ':4) היה חוק יסודי שנשמר בקפידה מההתחלה.",
          reality: "הארכיאולוגיה חושפת אלפי **צלמיות עמוד יהודאיות** (JPFs) במשקי בית ישראליים עד המאה ה-6 לפנה\"ס. אלו מייצגות את אשרה או אלוהויות פריון אחרות, מה שמראה שייצוג חזותי של האלוהות היה פרקטיקה סטנדרטית.",
          dd: "נרטיב 'עגל הזהב' משקף קונפליקט היסטורי אמיתי בין פולחן שור של יהוה בצפון לבין מסורות אנאיקוניות בדרום. האיסור המחמיר על תמונות הפך למרכזי רק במהלך רפורמות יאשיהו.",
          reflection: "אם האיסור על תמונות היה התגלות ליבה מסיני, מדוע המשיכו הישראלים לייצר ולהשתמש בצלמיות אלוהיות במשך 600 שנה?"
        },
        {
          id: "M-05",
          title: "אנתרופומורפיזם: האל האנושי",
          myth: "יהוה הוא ישות מופשטת, אינסופית וחסרת גוף שתמיד נתפסה כך לאורך ההיסטוריה.",
          reality: "טקסטים מקראיים מוקדמים (במיוחד המקור ה-J) מתארים את יהוה עם תכונות גופניות ורגשיות אנושיות מובהקות. הוא אינו רוח מופשטת אלא ישות פיזית ש**מתהלכת** בגן (בראשית ג', ח'), **אוכלת** בשר וחמאה עם אברהם (בראשית י\"ח, ח'), ובעלת **אחוריים** שניתן לראותם (שמות ל\"ג, כ\"ג).",
          dd: "אנתרופומורפיזם (האנשה) הוא ייחוס תכונות אנושיות לאלוהות. בשכבות הקדומות של המקרא, אנושיותו של יהוה היא מילולית: 1. **פיזיות**: בבראשית ג', ח' הוא 'מתהלך' לרוח היום. בשמות כ\"ד, י' הזקנים רואים את 'רבנת רגליו'. בשמות ל\"ג הוא מכסה את משה ב'כפו' ומראה לו את 'אחוריו'. 2. **רגשות**: הוא 'מתעצב אל לבו' (בראשית ו', ו'), 'קנא' (שמות ל\"ד, י\"ד), ו'חורה אפו'. 3. **מגבלות קוגניטיביות**: הוא שואל 'איכה?' (בראשית ג', ט') ויורד לארץ כדי לחקור את מגדל בבל וסדום כי אינו יודע את העובדות מרחוק. 'האל האנושי' הזה משקף את תפיסת עולם של תקופת הברונזה שבה האלים היו 'סופר-בני-אדם' (כמו זאוס או אנליל). מקורות מאוחרים יותר (E, D ובמיוחד P) הסירו באופן שיטתי את התכונות הללו כדי ליצור אלוהות טרנסצנדנטית וחסרת גוף.",
          reflection: "אם המקרא הוא התגלות אלוהית של אל אינסופי, מדוע השכבה הקדומה ביותר שלו מתארת אותו כישות פיזית עם מגבלות ורגשות אנושיים?"
        }
      ],
      rebuttals: [
        {
          id: "R-M01",
          claim: "'אשרה' בכתובות מתייחסת לחפץ פולחני, לא לאלה.",
          pts: [
            "**כשל דקדוקי:** בעברית, שמות פרטיים אינם מקבלים כינויי קניין, אך חפצי פולחן כן. עם זאת, ההקשר של 'יהוה ואשרתו' משקף זיווגים דומים של אלים ובת זוגם במזרח הקרוב.",
            "**קשר איקונוגרפי:** הציורים המלווים את הכתובות מתארים לעיתים קרובות דמויות אלוהיות, מה שמחזק את האופי האישי של הישות.",
            "**הטיה תיאולוגית:** פרשנות זו מונעת לרוב מרצון לשמר את הנרטיב המונותאיסטי ולא מתוך מעקב אחר הראיות האפיגרפיות."
          ],
          fallacy: "תחנונים מיוחדים (Special Pleading)"
        },
        {
          id: "R-M02",
          claim: "'יהוה' היה תמיד זהה ל'אל', רק שמות שונים.",
          pts: [
            "**התבדרות טקסטואלית:** דברים ל\"ב:8-9 מבחין במפורש בין עליון (האל הגבוה ביותר) המחלק את העמים, לבין יהוה המקבל את ישראל כחלקו.",
            "**הקשר אוגריתי:** אל הוא האל-אב הקשיש; יהוה מחזיק בתכונות של אל הסערה הצעיר (בעל). אלו סוגים שונים של אלוהויות שמוזגו מאוחר יותר.",
            "**ראיות אונומסטיות:** השמות הישראליים המוקדמים ביותר הם שמות 'אל' (שמואל, ישמעאל, ישראל), לא שמות 'יה', מה שמרמז שאל היה האל העליון המקורי."
          ],
          fallacy: "אקוויווקציה (כפל משמעות)"
        },
        {
          id: "R-M03",
          claim: "תיאורים אנתרופומורפיים הם רק מטאפורות להבנה אנושית.",
          pts: [
            "**הקשר מילולי**: טקסטים מוקדמים (J) מתארים פעולות פיזיות (אכילה, הליכה, רחיצת רגליים) שאינן נחוצות לישות רוחנית טהורה.",
            "**מחיקה שיטתית**: אם אלו היו רק מטאפורות, מקורות מאוחרים יותר (P) לא היו חשים צורך למחוק אותם באופן שיטתי כדי להגן על הטרנסצנדנטיות של האל.",
            "**עקביות תרבותית**: תיאורים אלו תואמים את הפיזיות המילולית של האלים בכל דתות המזרח הקרוב בנות הזמן."
          ],
          fallacy: "הזזת קו המטרה / פרשנות מחדש"
        }
      ],
      glossary: [
        {
          term: "יהוויזם",
          sub: "דת היסטורית",
          def: "הדת הטרום-מונותאיסטית של ישראל העתיקה, שעבדה את יהוה כאל לאומי לצד אלים אחרים."
        },
        {
          term: "הנותאיזם",
          sub: "אבולוציה דתית",
          def: "עבודת אל אחד מבלי להכחיש את קיומם של אחרים; המצב הממשי של רוב הדת המקראית לפני הגלות."
        },
        {
          term: "אנתרופומורפיזם (האנשה)",
          sub: "ביקורת המקרא",
          def: "ייחוס תכונות גופניות ורגשיות אנושיות לאלוהות. מקורות מקראיים מוקדמים (J) הם אנתרופומורפיים מאוד, בעוד שמקורות מאוחרים יותר (P) נעים לעבר הפשטה."
        },
        {
          term: "כונתילת עג'רוד",
          sub: "אתר ארכיאולוגי",
          def: "תחנת דרך מדברית מהמאה ה-8 לפנה\"ס שבה התגלו כתובות המזכירות את 'יהוה ואשרתו'."
        },
        {
          term: "עליון",
          sub: "תואר כנעני",
          def: "במקור תואר של האל אל, שנספג מאוחר יותר על ידי יהוה."
        }
      ],
      verdict: {
        title: "אבולוציה של אלוהות",
        body: "יהוה לא היה התגלות ייחודית אלא אל אזורי שקודם בהדרגה לעליונות. הארכיאולוגיה והבלשנות ההשוואתית מראות שהדת הישראלית המוקדמת הייתה פוליתאיסטית, כאשר יהוה היה חבר בפנתיאון הכנעני שספג בסופו של דבר את תכונותיהם של עמיתיו.",
        rows: [
          { claim: "מונותאיזם נצחי", reality: "ליהוה הייתה בת זוג (אשרה)", diff: "הוכחה אפיגרפית", status: "הופרך" },
          { claim: "התגלות ייחודית", reality: "מקור יהוה באדום/מדין", diff: "רשומות מצריות", status: "הופרך" },
          { claim: "עליון מההתחלה", reality: "אחד מ'בני אל'", diff: "תלות טקסטואלית", status: "הופרך" }
        ]
      },
      forensics: {
        parallelism: [
          {
            source: "עלילות בעל האוגריתיות (KTU 1.1 IV)",
            sourceDate: "1500 לפנה\"ס",
            biblical: "תהילים כ\"ט",
            biblicalDate: "המאה ה-10 לפנה\"ס",
            sourceText: "<mark>קול בעל</mark> מהדהד בעננים... הוא <mark>משבר את ארזי הלבנון</mark>.",
            biblicalText: "<mark>קוֹל יְהוָה</mark> עַל הַמָּיִם... קוֹל יְהוָה שֹׁבֵר אֲרָזִים וַיְשַׁבֵּר יְהוָה אֶת <mark>אַרְזֵי הַלְּבָנוֹן</mark>."
          },
          {
            source: "מיתולוגיה יוונית / מזרח קרוב",
            sourceDate: "האלף ה-2 לפנה\"ס",
            biblical: "בראשית י\"ח:8 / בראשית ג':8",
            biblicalDate: "המאה ה-9 לפנה\"ס",
            sourceText: "האלים <mark>יורדים לארץ בדמות אנוש</mark> כדי לבחון את הכנסת האורחים של בני התמותה ו<mark>משתתפים בסעודותיהם</mark>.",
            biblicalText: "וַיִּקַּח חֶמְאָה וְחָלָב וּבֶן הַבָּקָר אֲשֶׁר עָשָׂה וַיִּתֵּן לִפְנֵיהֶם... <mark>וַיֹּאכֵלוּ</mark>. / וַיִּשְׁמְעוּ אֶת <mark>קוֹל יְהוָה אֱלֹהִים מִתְהַלֵּךְ בַּגָּן</mark>."
          },
          {
            source: "אנומה אליש / מיתולוגיה מסופוטמית",
            sourceDate: "האלף ה-2 לפנה\"ס",
            biblical: "שמות כ\"ד:י' / שמות ל\"ג:כ\"ג",
            biblicalDate: "המאה ה-9 לפנה\"ס",
            sourceText: "לאלים יש גופים פיזיים, הם לובשים בגדים, יש להם <mark>רגליים</mark>, <mark>ידיים</mark> ופנים שניתן לראותם על ידי בני תמותה נבחרים.",
            biblicalText: "וַיִּרְאוּ אֵת אֱלֹהֵי יִשְׂרָאֵל וְתַחַת <mark>רַגְלָיו</mark> כְּמַעֲשֵׂה לִבְנַת הַסַּפִּיר... וַהֲסִרֹתִי אֶת <mark>כַּפִּי</mark> וְרָאִיתָ אֶת אֲחֹרָי."
          }
        ],
        chronology: "האבולוציה של טבעו של יהוה עוקבת אחר מסלול כרונולוגי ברור: 1. **המאה ה-10-9 לפנה\"ס (מקור J)**: אנתרופומורפי מאוד. יהוה מתהלך, אוכל ומתחרט. הוא אלוהות פיזית ומקומית. 2. **המאה ה-8 לפנה\"ס (מקור E)**: תנועה קלה לעבר טרנסצנדנטיות. יהוה מדבר לעיתים קרובות דרך חלומות או שליחים (מלאכים). 3. **המאה ה-7 לפנה\"ס (מקור D)**: ריכוז הפולחן. יהוה עדיין אישי אך מרוחק יותר, שוכן במקדש. 4. **המאה ה-6 לפנה\"ס (מקור P)**: הפשטה מוחלטת. יהוה הוא רוח קוסמית, חסרת גוף. תיאורים פיזיים מוחלפים ב'כבוד יהוה'. ה'ניקוי' השיטתי הזה של הטקסט מוכיח שמושג האלוהים היה המצאה אנושית שהתפתחה לאורך זמן.",
        physicalEvidence: "ספריית אוגרית (ראס שמרה), שהתגלתה ב-1929, מכילה מאות לוחות המשתמשים בדיוק באותם תארים עבור בעל ('רוכב ערבות') שהמקרא מייחס מאוחר יותר ליהוה, מה שמוכיח את המקור הכנעני של תכונות יהוה.",
        additionalSources: [
          "[Smith, M. S. (2002). The Early History of God. Eerdmans.](https://www.google.com/search?q=Smith+The+Early+History+of+God)",
          "[Dever, W. G. (2005). Did God Have a Wife? Eerdmans.](https://www.google.com/search?q=Dever+Did+God+Have+a+Wife)",
          "[Day, J. (2000). Yahweh and the Gods and Goddesses of Canaan. Sheffield Academic Press.](https://www.google.com/search?q=Day+Yahweh+and+the+Gods+and+Goddesses+of+Canaan)",
          "[Sommer, B. D. (2009). The Bodies of God and the World of Ancient Israel. Cambridge University Press.](https://www.google.com/search?q=Sommer+The+Bodies+of+God)",
          "[Hamori, E. J. (2008). When Gods Were Men: The Embodied God in Biblical Tradition. Walter de Gruyter.](https://www.google.com/search?q=Hamori+When+Gods+Were+Men)"
        ]
      }
    }
  },
  {
    id: "m10",
    ac: "bl",
    badge: "MODULE 10 — THE ZOHAR: A FORENSIC INVESTIGATION",
    hero: {
      ey: "// MODULE 10 — TEXTUAL CRITICISM",
      title: "The Zohar: Between Mysticism and Historical Reality",
      desc: "A forensic analysis of the foundational text of Kabbalah, exposing its medieval origins, scientific anachronisms, and pseudepigraphic nature.",
      stats: [
        { n: "13th", l: "Century Origin" },
        { n: "100%", l: "Pseudepigrapha" },
        { n: "Spain", l: "True Location" },
        { n: "0", l: "Ancient Roots" }
      ]
    },
    cards: ZOHAR_ENTRIES.map(e => ({
      id: `Z-${e.id}`,
      badge: e.scientificField,
      bc: "bg-blue-primary/10 text-blue-primary border-blue-primary/30",
      title: e.title.split(' (')[1]?.replace(')', '') || e.title,
      myth: e.finding,
      reality: e.forensicAnalysis,
      sources: e.bibliography,
      reflection: e.theSmokingGun
    })),
    rebuttals: ZOHAR_REBUTTALS.map(r => ({
      id: r.id,
      claim: r.claim,
      pts: r.pts,
      fallacy: r.fallacy
    })),
    glossary: [
      { term: "Pseudepigrapha", sub: "Literary Genre", def: "Falsely attributed works, texts whose claimed author is not the true author, or a work whose real author attributed it to a figure of the past." },
      { term: "Anachronism", sub: "Historical Error", def: "A chronological inconsistency in some arrangement, especially a juxtaposition of person(s), events, objects, or customs from different periods of time." },
      { term: "Textual Criticism", sub: "Methodology", def: "A branch of textual scholarship, philology, and literary criticism that is concerned with the identification of textual variants in either manuscripts or printed books." }
    ],
    verdict: {
      title: "The Zohar Verdict",
      body: "Forensic linguistic, geographical, and historical analysis unequivocally demonstrates that the Zohar is a 13th-century pseudepigraphic work authored in Spain, not a 2nd-century text from the Galilee.",
      rows: [
        { claim: "2nd Century Authorship", reality: "13th Century Spanish Origins", diff: "Anachronism", status: "FALSIFIED" },
        { claim: "Divine Revelation", reality: "Medieval Philosophy & Science", diff: "Historical Context", status: "MYTHOLOGICAL" }
      ]
    },
    artifacts: [
      {
        id: "art-zohar-map",
        name: "Topographical Comparison",
        image: ZOHAR_SVGS.mapComparison,
        dating: "13th Century",
        location: "Castile, Spain",
        credit: "MBERESHEET Forensic Reconstruction",
        desc: "A comparison of the geographical features described in the Zohar (deep snow, navigable rivers) with the actual topography of the Galilee versus Castile, Spain."
      },
      {
        id: "art-zohar-ling",
        name: "Linguistic Timeline: 'Esnoga'",
        image: ZOHAR_SVGS.linguisticTimeline,
        dating: "13th Century",
        location: "Spain",
        credit: "MBERESHEET Forensic Reconstruction",
        desc: "The evolution of the word 'Synagogue' into the Ladino 'Esnoga', demonstrating the impossibility of its use in a 2nd-century Galilean Aramaic text."
      },
      {
        id: "art-zohar-sephirot",
        name: "The Sephirot & Neoplatonism",
        image: ZOHAR_SVGS.sephirot,
        dating: "3rd C. (Plotinus) / 13th C. (Zohar)",
        location: "Alexandria / Spain",
        credit: "MBERESHEET Forensic Reconstruction",
        desc: "A structural comparison between the Kabbalistic Sephirot and Neoplatonic emanation theory, showing clear philosophical dependence."
      },
      {
        id: "art-zohar-mantua",
        name: "Zohar, Mantua Edition (1558)",
        image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/1/1a/Zohar_Mantua_1558.jpg",
        dating: "1558 CE",
        location: "Mantua, Italy",
        credit: "Public Domain / Wikimedia Commons",
        desc: "The title page of the first printed edition of the Zohar. For centuries it existed only in manuscript form, circulating among small groups of Kabbalists.",
        link: "https://en.wikipedia.org/wiki/Zohar"
      },
      {
        id: "art-leningrad",
        name: "Leningrad Codex (Niqud)",
        image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/d/d3/Leningrad_Codex_Folio_47q_v.jpg",
        dating: "1008 CE",
        location: "National Library of Russia, St. Petersburg",
        credit: "Public Domain / Wikimedia Commons",
        desc: "The oldest complete manuscript of the Hebrew Bible using the Masoretic text and vocalization (Niqud). The Zohar claims these vowel points are ancient secrets from Sinai, but history proves they were invented in Tiberias centuries after the Zohar's supposed author lived.",
        link: "https://en.wikipedia.org/wiki/Leningrad_Codex"
      }
    ],
    he: {
      badge: "מודול 10 — ספר הזוהר: חקירה פורנזית",
      hero: {
        ey: "// מודול 10 — ביקורת הטקסט",
        title: "ספר הזוהר: בין מיסטיקה למציאות היסטורית",
        desc: "ספר הזוהר הוא טקסט היסוד של המיסטיקה היהודית (הקבלה). המסורת הדתית מייחסת את כתיבתו לתנא רבי שמעון בר יוחאי (רשב\"י) במאה ה-2 לספירה. אולם, המחקר האקדמי וההיסטורי, החל מימי הביניים ועד לחוקרים מודרניים כמו גרשם שלום, הוכיח מעל לכל ספק כי הספר נכתב בסוף המאה ה-13 בקסטיליה שבספרד, על ידי המקובל ר' משה דה לאון. מודול זה מציג את הראיות הפורנזיות - הבלשניות, הגיאוגרפיות וההיסטוריות - החושפות את טבעו הפסאודו-אפיגרפי של הספר.",
        stats: [
          { n: "13", l: "מאה (מקור)" },
          { n: "100%", l: "פסאודו-אפיגרפיה" },
          { n: "ספרד", l: "מיקום אמיתי" },
          { n: "0", l: "שורשים עתיקים" }
        ]
      },
      cards: ZOHAR_ENTRIES.map(e => ({
        id: `Z-${e.id}`,
        title: e.title,
        myth: e.finding,
        reality: e.forensicAnalysis,
        reflection: e.theSmokingGun
      })),
      rebuttals: ZOHAR_REBUTTALS.map(r => ({
        id: r.id,
        claim: r.claim,
        pts: r.pts,
        fallacy: r.fallacy
      })),
      glossary: [
        { term: "פסאודו-אפיגרפיה", sub: "סוגה ספרותית", def: "יצירות המיוחסות באופן שקרי למחבר עתיק או מפורסם כדי להקנות להן סמכות (כמו ייחוס הזוהר לרשב\"י)." },
        { term: "אנכרוניזם", sub: "שגיאה היסטורית", def: "כשל כרונולוגי שבו חפץ, מושג או מילה מופיעים בתקופה שבה עדיין לא היו קיימים (כמו המילה 'אסנוגה' במאה ה-2)." },
        { term: "ביקורת הטקסט", sub: "מתודולוגיה", def: "ענף במחקר פילולוגי והיסטורי העוסק בזיהוי מקורות הטקסט, זמן חיבורו, וגילוי שיבושים או עריכות מאוחרות." }
      ],
      verdict: {
        title: "פסק הדין של הזוהר",
        body: "ניתוח פורנזי בלשני, גיאוגרפי והיסטורי מוכיח באופן חד-משמעי שספר הזוהר הוא יצירה פסאודו-אפיגרפית מהמאה ה-13 שנכתבה בספרד, ולא טקסט מהמאה ה-2 מהגליל.",
        rows: [
          { claim: "חיבור במאה ה-2 (רשב\"י)", reality: "מקורות ספרדיים מהמאה ה-13", diff: "אנכרוניזם", status: "הופרך" },
          { claim: "התגלות אלוהית", reality: "פילוסופיה ומדע של ימי הביניים", diff: "הקשר היסטורי", status: "מיתולוגי" }
        ]
      },
      artifacts: [
        {
          id: "art-zohar-map",
          name: "השוואה טופוגרפית",
          image: ZOHAR_SVGS.mapComparison,
          dating: "המאה ה-13",
          location: "קסטיליה, ספרד",
          credit: "שחזור פורנזי MBERESHEET",
          desc: "בתרשים זה אנו רואים השוואה פשוטה: מצד ימין, הגליל האמיתי בישראל - אזור חם עם נחלים קטנים. מצד שמאל, התיאור של 'הגליל' כפי שמופיע בספר הזוהר - אזור עם הרים מושלגים ונהרות ענק שספינות שטות בהם. חוסר ההתאמה הקיצוני הזה מוכיח שמחבר הזוהר מעולם לא היה בישראל. למעשה, התיאור בזוהר תואם במדויק את הנוף של קסטיליה שבספרד, שם חי משה דה לאון (המחבר האמיתי) במאה ה-13."
        },
        {
          id: "art-zohar-ling",
          name: "ציר זמן בלשני: 'אסנוגה'",
          image: ZOHAR_SVGS.linguisticTimeline,
          dating: "המאה ה-13",
          location: "ספרד",
          credit: "שחזור פורנזי MBERESHEET",
          desc: "התרשים מציג את 'האקדח המעשן' של חוקרי הזוהר. המילה 'אסנוגה' (Esnoga) היא מילה בספרדית/לדינו שנוצרה רק בימי הביניים (המאה ה-13) משיבוש של המילה הלטינית 'סינגוגה'. למרות זאת, המילה הזו מופיעה בתוך ספר הזוהר, שמתיימר להיות כתוב בארמית על ידי רשב\"י שחי בארץ ישראל במאה ה-2. זה כמו למצוא את המילה 'אינטרנט' במגילת העצמאות - הוכחה חותכת לכך שהספר נכתב בספרד בימי הביניים."
        },
        {
          id: "art-zohar-sephirot",
          name: "הספירות ונאופלאטוניזם",
          image: ZOHAR_SVGS.sephirot,
          dating: "מאה 3 (פלוטינוס) / מאה 13 (זוהר)",
          location: "אלכסנדריה / ספרד",
          credit: "שחזור פורנזי MBERESHEET",
          desc: "תרשים זה מראה את הדמיון המדהים בין 'עשר הספירות' של הקבלה (כתר, חכמה, בינה וכו') לבין פילוסופיה יוונית עתיקה שנקראת 'נאופלאטוניזם' (שפותחה על ידי פלוטינוס במאה ה-3). הפילוסופיה הזו מסבירה איך העולם נברא בשלבים מתוך 'האחד'. מחבר הזוהר לקח את המודל הפילוסופי היווני הזה, שהיה מאוד פופולרי בספרד של ימי הביניים, והלביש עליו מונחים יהודיים. זה מראה שהקבלה לא הגיעה מהר סיני, אלא הושפעה עמוקות מפילוסופיה יוונית."
        },
        {
          id: "art-zohar-mantua",
          name: "ספר הזוהר, דפוס מנטובה (1558)",
          image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/1/1a/Zohar_Mantua_1558.jpg",
          dating: "1558 לספירה",
          location: "מנטובה, איטליה",
          credit: "נחלת הכלל / ויקישיתוף",
          desc: "בתמונה רואים את עמוד השער של המהדורה המודפסת הראשונה של ספר הזוהר, שהודפסה באיטליה בשנת 1558. חשוב להבין: במשך כ-300 שנה מאז שנכתב בספרד במאה ה-13, הזוהר נשמר בסוד והועתק רק בכתב יד בין קבוצות קטנות של מקובלים. רק לאחר ההדפסה הזו הוא הפך לספר נפוץ ומוכר בכל העולם היהודי, מה שהוביל להשפעה העצומה שלו על היהדות המאוחרת.",
          link: "https://he.wikipedia.org/wiki/%D7%A1%D7%A4%D7%A8_%D7%94%D7%96%D7%95%D7%94%D7%A8"
        },
        {
          id: "art-leningrad",
          name: "כתב יד לנינגרד (ניקוד)",
          image: "https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/d/d3/Leningrad_Codex_Folio_47q_v.jpg",
          dating: "1008 לספירה",
          location: "הספרייה הלאומית של רוסיה, סנט פטרסבורג",
          credit: "נחלת הכלל / ויקישיתוף",
          desc: "בתמונה רואים דף מתוך 'כתב יד לנינגרד' (משנת 1008 לספירה) - התנ\"ך השלם העתיק ביותר שכולל סימני ניקוד (קמץ, פתח וכו'). היסטוריונים וחוקרי שפה יודעים בוודאות שסימני הניקוד הומצאו בטבריה רק במאות ה-8 וה-9. למרות זאת, ספר הזוהר (שמתיימר להיכתב במאה ה-2) מדבר על סימני הניקוד כסודות מיסטיים עתיקים שניתנו למשה בסיני. זוהי הוכחה ניצחת לכך שהזוהר נכתב הרבה אחרי המאה ה-8, על ידי אדם שלא ידע שהניקוד הוא המצאה מאוחרת.",
          link: "https://he.wikipedia.org/wiki/%D7%9B%D7%AA%D7%91_%D7%99%D7%93_%D7%9C%D7%A0%D7%99%D7%A0%D7%92%D7%A8%D7%93"
        }
      ]
    }
  }
];

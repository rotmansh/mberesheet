import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, ScrollText, Search, ArrowRightLeft, Info, MapPin, Calendar, User, Fingerprint } from 'lucide-react';

interface MythComparison {
  id: string;
  title: string;
  subtitle: string;
  biblicalSource: {
    name: string;
    date: string;
    text: { id: string; content: string; matchId?: string }[];
  };
  ancientSource: {
    name: string;
    date: string;
    discovery: {
      who: string;
      when: string;
      where: string;
      howWeKnowDate: string;
    };
    text: { id: string; content: string; matchId?: string }[];
  };
}

const MYTHS: MythComparison[] = [
  {
    id: 'flood',
    title: 'סיפור המבול',
    subtitle: 'נוח מול אותנפישתים (עלילות גילגמש)',
    biblicalSource: {
      name: 'ספר בראשית (פרקים ו\'-ח\')',
      date: 'נכתב/נערך סביב 600-400 לפנה"ס',
      text: [
        { id: 'b1', content: 'וַיַּרְא אֱלֹהִים אֶת הָאָרֶץ וְהִנֵּה נִשְׁחָתָה... וַיֹּאמֶר אֱלֹהִים לְנֹחַ קֵץ כָּל בָּשָׂר בָּא לְפָנַי.', matchId: 'm1' },
        { id: 'b2', content: 'עֲשֵׂה לְךָ תֵּבַת עֲצֵי גֹפֶר... וְכָפַרְתָּ אֹתָהּ מִבַּיִת וּמִחוּץ בַּכֹּפֶר.', matchId: 'm2' },
        { id: 'b3', content: 'וּמִכָּל הָחַי מִכָּל בָּשָׂר שְׁנַיִם מִכֹּל תָּבִיא אֶל הַתֵּבָה...', matchId: 'm3' },
        { id: 'b4', content: 'וַתָּנַח הַתֵּבָה בַּחֹדֶשׁ הַשְּׁבִיעִי... עַל הָרֵי אֲרָרָט.', matchId: 'm4' },
        { id: 'b5', content: 'וַיְשַׁלַּח אֶת הָעֹרֵב... וַיְשַׁלַּח אֶת הַיּוֹנָה מֵאִתּוֹ...', matchId: 'm5' },
        { id: 'b6', content: 'וַיַּעַל עֹלֹת בַּמִּזְבֵּחַ. וַיָּרַח יְהוָה אֶת רֵיחַ הַנִּיחֹחַ...', matchId: 'm6' }
      ]
    },
    ancientSource: {
      name: 'עלילות גילגמש (לוח 11)',
      date: 'נכתב סביב 2100 לפנה"ס (1,500 שנה לפני התנ"ך)',
      discovery: {
        who: 'ג\'ורג\' סמית\' (חוקר במוזיאון הבריטי)',
        when: '1872',
        where: 'ספריית אשורבניפל, נינוה (עיראק של ימינו)',
        howWeKnowDate: 'תיארוך השכבה הארכיאולוגית, סגנון כתב היתדות (פלאוגרפיה), ואזכור מלכים שומריים היסטוריים שידוע מתי שלטו.'
      },
      text: [
        { id: 'a1', content: 'האלים הגדולים החליטו בלבם להביא מבול... האל אאה הזהיר אותי (אותנפישתים).', matchId: 'm1' },
        { id: 'a2', content: 'הרוס את ביתך, בנה ספינה... אטמתי אותה בשש מידות של זפת (כופר) מבפנים ומבחוץ.', matchId: 'm2' },
        { id: 'a3', content: 'העליתי אל הספינה את כל משפחתי, ואת כל חיות השדה וחיות הבר.', matchId: 'm3' },
        { id: 'a4', content: 'הספינה נחה על הר ניציר. ההר אחז בספינה ולא נתן לה לזוז.', matchId: 'm4' },
        { id: 'a5', content: 'הוצאתי יונה ושילחתי אותה... הוצאתי סנונית... הוצאתי עורב ושילחתי אותו.', matchId: 'm5' },
        { id: 'a6', content: 'הקרבתי קורבן... האלים הריחו את הניחוח, האלים הריחו את הניחוח המתוק.', matchId: 'm6' }
      ]
    }
  },
  {
    id: 'moses',
    title: 'לידת הגיבור',
    subtitle: 'משה בתיבה מול סרגון מאכד',
    biblicalSource: {
      name: 'ספר שמות (פרק ב\')',
      date: 'נכתב/נערך סביב 600-400 לפנה"ס',
      text: [
        { id: 'b1', content: 'וַתַּהַר הָאִשָּׁה וַתֵּלֶד בֵּן... וַתִּצְפְּנֵהוּ שְׁלֹשָׁה יְרָחִים.', matchId: 'm1' },
        { id: 'b2', content: 'וְלֹא יָכְלָה עוֹד הַצְּפִינוֹ, וַתִּקַּח לוֹ תֵּבַת גֹּמֶא, וַתַּחְמְרָה בַחֵמָר וּבַזָּפֶת...', matchId: 'm2' },
        { id: 'b3', content: 'וַתָּשֶׂם בָּהּ אֶת הַיֶּלֶד, וַתָּשֶׂם בַּסּוּף עַל שְׂפַת הַיְאֹר.', matchId: 'm3' },
        { id: 'b4', content: 'וַתֵּרֶד בַּת פַּרְעֹה לִרְחֹץ עַל הַיְאֹר... וַתִּרְאֶהָ וְהִנֵּה נַעַר בֹּכֶה.', matchId: 'm4' },
        { id: 'b5', content: 'וַיְהִי לָהּ לְבֵן, וַתִּקְרָא שְׁמוֹ מֹשֶׁה, וַתֹּאמֶר כִּי מִן הַמַּיִם מְשִׁיתִהוּ.', matchId: 'm5' }
      ]
    },
    ancientSource: {
      name: 'אגדת סרגון מאכד',
      date: 'נכתב סביב 2300 לפנה"ס (1,700 שנה לפני התנ"ך)',
      discovery: {
        who: 'ארכיאולוגים בריטים (הנרי רולינסון ואחרים)',
        when: 'אמצע המאה ה-19',
        where: 'נינוה ותל אל-עמארנה',
        howWeKnowDate: 'סרגון הוא דמות היסטורית מוכחת שהקים את האימפריה האכדית ב-2334 לפנה"ס. הטקסטים מתוארכים לתקופתו לפי שכבות גיאולוגיות וניתוח לשוני של האכדית העתיקה.'
      },
      text: [
        { id: 'a1', content: 'אמי הייתה כוהנת גדולה... היא הרתה אותי וילדה אותי בסתר.', matchId: 'm1' },
        { id: 'a2', content: 'היא שמה אותי בסלסלת גומא, ואת המכסה אטמה בזפת.', matchId: 'm2' },
        { id: 'a3', content: 'היא השליכה אותי אל הנהר (הפרת), שלא הציף אותי.', matchId: 'm3' },
        { id: 'a4', content: 'הנהר נשא אותי אל אקי, שואב המים. אקי שואב המים משה אותי החוצה.', matchId: 'm4' },
        { id: 'a5', content: 'אקי שואב המים אימץ אותי לבן וגידל אותי. (לימים הפכתי למלך אכד).', matchId: 'm5' }
      ]
    }
  },
  {
    id: 'laws',
    title: 'חוקי המוסר',
    subtitle: 'משפטי התורה מול חוקי חמורבי',
    biblicalSource: {
      name: 'ספר שמות (פרק כ"א)',
      date: 'נכתב/נערך סביב 600-400 לפנה"ס',
      text: [
        { id: 'b1', content: 'עַיִן תַּחַת עַיִן, שֵׁן תַּחַת שֵׁן, יָד תַּחַת יָד, רֶגֶל תַּחַת רָגֶל.', matchId: 'm1' },
        { id: 'b2', content: 'וְכִי יִגַּח שׁוֹר אֶת אִישׁ אוֹ אֶת אִשָּׁה וָמֵת, סָקוֹל יִסָּקֵל הַשּׁוֹר... וּבַעַל הַשּׁוֹר נָקִי.', matchId: 'm2' },
        { id: 'b3', content: 'וְאִם שׁוֹר נַגָּח הוּא מִתְּמֹל שִׁלְשֹׁם וְהוּעַד בִּבְעָלָיו וְלֹא יִשְׁמְרֶנּוּ וְהֵמִית אִישׁ... הַשּׁוֹר יִסָּקֵל וְגַם בְּעָלָיו יוּמָת.', matchId: 'm3' },
        { id: 'b4', content: 'אִם עֶבֶד יִגַּח הַשּׁוֹר אוֹ אָמָה, כֶּסֶף שְׁלֹשִׁים שְׁקָלִים יִתֵּן לַאדֹנָיו.', matchId: 'm4' }
      ]
    },
    ancientSource: {
      name: 'קודקס חמורבי',
      date: 'נכתב סביב 1750 לפנה"ס (1,100 שנה לפני התנ"ך)',
      discovery: {
        who: 'ז\'אק דה מורגן (ארכיאולוג צרפתי)',
        when: '1901',
        where: 'שושן (איראן של ימינו)',
        howWeKnowDate: 'האסטלה (עמוד אבן) נושאת את שמו של המלך חמורבי מבבל, ששנות שלטונו ידועות בוודאות (1792-1750 לפנה"ס) מהצלבת תעודות היסטוריות רבות.'
      },
      text: [
        { id: 'a1', content: 'חוק 196: אם איש השחית את עין רעהו, ישחיתו את עינו. חוק 200: אם איש הפיל שן רעהו, יפילו את שינו.', matchId: 'm1' },
        { id: 'a2', content: 'חוק 250: אם שור הולך ברחוב ונוגח אדם למוות, אין עילה לתביעה (בעל השור נקי).', matchId: 'm2' },
        { id: 'a3', content: 'חוק 251: אם שורו של אדם נגחן הוא, והרשויות הודיעו לו על כך, והוא לא שמר עליו, והשור הרג אדם חופשי - ישלם חצי מנה כסף.', matchId: 'm3' },
        { id: 'a4', content: 'חוק 252: אם השור הרג עבד של אדם אחר, ישלם שליש מנה כסף לאדונו.', matchId: 'm4' }
      ]
    }
  },
  {
    id: 'creation',
    title: 'בריאת העולם',
    subtitle: 'בראשית מול אנומה אליש',
    biblicalSource: {
      name: 'ספר בראשית (פרק א\')',
      date: 'נכתב/נערך סביב 600-400 לפנה"ס',
      text: [
        { id: 'b1', content: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ. וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל פְּנֵי תְהוֹם...', matchId: 'm1' },
        { id: 'b2', content: 'וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי אוֹר.', matchId: 'm2' },
        { id: 'b3', content: 'וַיַּעַשׂ אֱלֹהִים אֶת הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ.', matchId: 'm3' },
        { id: 'b4', content: 'וַיַּעַשׂ אֱלֹהִים אֶת שְׁנֵי הַמְּאוֹרֹת הַגְּדֹלִים... לִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה.', matchId: 'm4' },
        { id: 'b5', content: 'וַיִּבְרָא אֱלֹהִים אֶת הָאָדָם בְּצַלְמוֹ...', matchId: 'm5' },
        { id: 'b6', content: 'וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל מְלַאכְתּוֹ אֲשֶׁר עָשָׂה.', matchId: 'm6' }
      ]
    },
    ancientSource: {
      name: 'אנומה אליש (האפוס הבבלי)',
      date: 'נכתב סביב 1800-1600 לפנה"ס (כ-1,200 שנה לפני התנ"ך)',
      discovery: {
        who: 'אוסטן הנרי לייארד',
        when: '1849',
        where: 'ספריית אשורבניפל, נינוה',
        howWeKnowDate: 'הטקסט נמצא בעותקים רבים ברחבי מסופוטמיה. ניתוח לשוני של האכדית והתייחסויות היסטוריות מתארכים את חיבורו המקורי לתקופת הברונזה התיכונה, הרבה לפני הופעת ישראל.'
      },
      text: [
        { id: 'a1', content: 'כאשר ממעל השמיים טרם נקראו בשם... ורק אפסו (מים מתוקים) ותיאמת (מי תהום מלוחים) התערבבו יחדיו.', matchId: 'm1' },
        { id: 'a2', content: 'האלים נולדו בתוך המים, ואור החל להופיע.', matchId: 'm2' },
        { id: 'a3', content: 'מרדוך ביתק את גופתה של תיאמת לשניים; חצי אחד עשה לשמיים, וחצי שני לארץ, והבדיל בין המים.', matchId: 'm3' },
        { id: 'a4', content: 'הוא קבע את תחנות האלים בשמיים (הכוכבים), וקבע את הירח והשמש כדי להבדיל בין יום ולילה.', matchId: 'm4' },
        { id: 'a5', content: 'אברא את האדם, ועליו תוטל עבודת האלים.', matchId: 'm5' },
        { id: 'a6', content: 'לאחר שברא את האדם, האלים יכלו סוף סוף לנוח ממלאכתם.', matchId: 'm6' }
      ]
    }
  },
  {
    id: 'job',
    title: 'סיפור איוב',
    subtitle: 'איוב מול "הסובל הבבלי" (לודלול בל נמקי)',
    biblicalSource: {
      name: 'ספר איוב',
      date: 'נכתב/נערך סביב 600-400 לפנה"ס',
      text: [
        { id: 'b1', content: 'אִישׁ הָיָה בְאֶרֶץ עוּץ אִיּוֹב שְׁמוֹ וְהָיָה הָאִישׁ הַהוּא תָּם וְיָשָׁר וִירֵא אֱלֹהִים וְסָר מֵרָע.', matchId: 'm1' },
        { id: 'b2', content: 'וַיַּךְ אֶת אִיּוֹב בִּשְׁחִין רָע מִכַּף רַגְלוֹ וְעַד קָדְקֳדוֹ... וְכָל עָשְׁרוֹ אָבַד.', matchId: 'm2' },
        { id: 'b3', content: 'אֶקְרָא לֶאֱלוֹהַּ וְלֹא יַעֲנֵנִי... עַל מָה יָרִיב עִמָּדִי?', matchId: 'm3' },
        { id: 'b4', content: 'וַיַּעֲנוּ רֵעָיו: הֲלֹא רָעָתְךָ רַבָּה... וַדַּאי חָטָאתָ לָאֵל.', matchId: 'm4' },
        { id: 'b5', content: 'וַיהוָה שָׁב אֶת שְׁבוּת אִיּוֹב... וַיֹּסֶף יְהוָה אֶת כָּל אֲשֶׁר לְאִיּוֹב לְמִשְׁנֶה.', matchId: 'm5' }
      ]
    },
    ancientSource: {
      name: 'לודלול בל נמקי (פואמת הסובל הבבלי)',
      date: 'נכתב סביב 1700 לפנה"ס (כ-1,100 שנה לפני איוב)',
      discovery: {
        who: 'חוקרים שונים (לוחות שונים חוברו יחד)',
        when: 'סוף המאה ה-19 ותחילת המאה ה-20',
        where: 'נינוה וערים נוספות במסופוטמיה',
        howWeKnowDate: 'הטקסט נכתב באכדית תקנית של התקופה הבבלית התיכונה. הוא היה טקסט חוכמה קלאסי שנלמד בבתי ספר לסופרים ברחבי המזרח הקדום.'
      },
      text: [
        { id: 'a1', content: 'הייתי אדם מכובד, שירתתי את האלים בנאמנות, התפללתי והקרבתי קורבנות.', matchId: 'm1' },
        { id: 'a2', content: 'לפתע מחלה נוראה תקפה אותי, גופי התכסה פצעים, איבדתי את מעמדי ורכושי.', matchId: 'm2' },
        { id: 'a3', content: 'זעקתי לאל שלי, אך הוא לא ענה. שאלתי: מה הפשע שעשיתי שזה מגיע לי?', matchId: 'm3' },
        { id: 'a4', content: 'חבריי באו לראות אותי, אך במקום לנחם, הם אמרו שוודאי הכעסתי את האלים בסתר.', matchId: 'm4' },
        { id: 'a5', content: 'בסוף, האל מרדוך ריחם עליי, סילק את המחלה, והשיב לי את כבודי ועושרי.', matchId: 'm5' }
      ]
    }
  }
];

export const ComparativeMythology = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => {
  const [activeMyth, setActiveMyth] = useState<string>(MYTHS[0].id);
  const [hoveredMatch, setHoveredMatch] = useState<string | null>(null);
  const [showHighlight, setShowHighlight] = useState(false);

  const currentMyth = MYTHS.find(m => m.id === activeMyth)!;

  // Colors for matching pairs
  const matchColors: Record<string, string> = {
    'm1': 'bg-blue-500/30 border-blue-500/50 text-blue-200',
    'm2': 'bg-emerald-500/30 border-emerald-500/50 text-emerald-200',
    'm3': 'bg-purple-500/30 border-purple-500/50 text-purple-200',
    'm4': 'bg-amber-500/30 border-amber-500/50 text-amber-200',
    'm5': 'bg-pink-500/30 border-pink-500/50 text-pink-200',
    'm6': 'bg-cyan-500/30 border-cyan-500/50 text-cyan-200',
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-[#050505] text-white flex flex-col font-sans selection:bg-amber-500/30"
    >
      {/* Header */}
      <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#0a0a0a] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center border border-amber-500/50">
            <ScrollText className="text-amber-400" size={18} />
          </div>
          <h2 className="text-xl font-bold font-mono tracking-widest uppercase text-gray-100">
            {isRtl ? 'מכונת הזמן של המיתולוגיות' : 'COMPARATIVE MYTHOLOGY'}
          </h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
          <X />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 bg-[#0a0a0a] border-r border-white/10 flex flex-col overflow-y-auto">
          <div className="p-4 text-xs font-mono text-gray-500 uppercase tracking-widest border-b border-white/5">
            {isRtl ? 'בחר סיפור להשוואה' : 'Select Story'}
          </div>
          <div className="flex flex-col p-2 gap-2">
            {MYTHS.map(myth => (
              <button
                key={myth.id}
                onClick={() => { setActiveMyth(myth.id); setShowHighlight(false); }}
                className={`text-right p-3 rounded-lg transition-all border ${
                  activeMyth === myth.id 
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                    : 'border-transparent text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`}
              >
                <div className="font-bold text-sm mb-1">{myth.title}</div>
                <div className="text-xs opacity-70 font-serif">{myth.subtitle}</div>
              </button>
            ))}
          </div>

          <div className="mt-auto p-4 border-t border-white/5">
            <button 
              onClick={() => setShowHighlight(!showHighlight)}
              className={`w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                showHighlight 
                  ? 'bg-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Search size={16} />
              {showHighlight ? (isRtl ? 'הסתר העתקות' : 'Hide Plagiarism') : (isRtl ? 'חשוף העתקות (פלגיאט)' : 'Reveal Plagiarism')}
            </button>
          </div>
        </div>

        {/* Comparison Area */}
        <div className="flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a1005] via-[#050505] to-[#000] p-6 md:p-10">
          <div className="max-w-6xl mx-auto space-y-8">
            
            {/* Title Area */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-black text-white mb-2 font-serif">{currentMyth.title}</h1>
              <p className="text-amber-500/80 font-mono text-sm tracking-widest uppercase">{currentMyth.subtitle}</p>
            </div>

            {/* Split Screen */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
              
              {/* VS Badge */}
              <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-black border border-white/20 rounded-full items-center justify-center z-10 text-gray-500 font-black italic">
                VS
              </div>

              {/* Ancient Source (Left/Right depending on RTL) */}
              <div className={`flex flex-col ${isRtl ? 'order-2 lg:order-1' : 'order-1'}`}>
                <div className="bg-amber-950/20 border border-amber-500/30 rounded-t-xl p-5 border-b-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-500/50">
                      <BookOpen className="text-amber-400" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-amber-400 text-lg">{isRtl ? 'המקור הקדום' : 'Ancient Source'}</h3>
                      <p className="text-white font-serif">{currentMyth.ancientSource.name}</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-gray-300">
                    <Calendar size={14} className="text-amber-500" />
                    {currentMyth.ancientSource.date}
                  </div>
                </div>
                
                <div className="bg-[#0a0a0a] border border-white/10 rounded-b-xl p-6 flex-1 shadow-2xl">
                  <div className="space-y-4 font-serif text-lg leading-relaxed text-gray-300">
                    {currentMyth.ancientSource.text.map((t, i) => {
                      const isHighlighted = showHighlight && t.matchId;
                      const isHovered = hoveredMatch === t.matchId;
                      const colorClass = t.matchId ? matchColors[t.matchId] : '';
                      
                      return (
                        <p 
                          key={i}
                          onMouseEnter={() => setHoveredMatch(t.matchId || null)}
                          onMouseLeave={() => setHoveredMatch(null)}
                          className={`transition-all duration-300 p-2 rounded border border-transparent ${
                            isHighlighted || isHovered ? colorClass : ''
                          } ${isHovered ? 'scale-[1.02] shadow-lg' : ''}`}
                        >
                          {t.content}
                        </p>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Biblical Source */}
              <div className={`flex flex-col ${isRtl ? 'order-1 lg:order-2' : 'order-2'}`}>
                <div className="bg-blue-950/20 border border-blue-500/30 rounded-t-xl p-5 border-b-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/50">
                      <ScrollText className="text-blue-400" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-blue-400 text-lg">{isRtl ? 'הגרסה המקראית' : 'Biblical Version'}</h3>
                      <p className="text-white font-serif">{currentMyth.biblicalSource.name}</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-gray-300">
                    <Calendar size={14} className="text-blue-500" />
                    {currentMyth.biblicalSource.date}
                  </div>
                </div>
                
                <div className="bg-[#0a0a0a] border border-white/10 rounded-b-xl p-6 flex-1 shadow-2xl">
                  <div className="space-y-4 font-serif text-lg leading-relaxed text-gray-300">
                    {currentMyth.biblicalSource.text.map((t, i) => {
                      const isHighlighted = showHighlight && t.matchId;
                      const isHovered = hoveredMatch === t.matchId;
                      const colorClass = t.matchId ? matchColors[t.matchId] : '';
                      
                      return (
                        <p 
                          key={i}
                          onMouseEnter={() => setHoveredMatch(t.matchId || null)}
                          onMouseLeave={() => setHoveredMatch(null)}
                          className={`transition-all duration-300 p-2 rounded border border-transparent ${
                            isHighlighted || isHovered ? colorClass : ''
                          } ${isHovered ? 'scale-[1.02] shadow-lg' : ''}`}
                        >
                          {t.content}
                        </p>
                      )
                    })}
                  </div>
                </div>
              </div>

            </div>

            {/* Forensic Evidence Box */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={activeMyth + 'evidence'}
              className="mt-12 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex items-center gap-3">
                <Fingerprint className="text-amber-500" size={24} />
                <h3 className="text-xl font-bold font-mono tracking-widest uppercase text-white">
                  {isRtl ? 'דו"ח פורנזי: ממצאים ארכיאולוגיים' : 'Forensic Report: Archaeological Findings'}
                </h3>
              </div>
              
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-1">
                      <User size={16} className="text-gray-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{isRtl ? 'מי גילה?' : 'Discovered By'}</h4>
                      <p className="text-sm text-white font-serif">{currentMyth.ancientSource.discovery.who}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-1">
                      <Calendar size={16} className="text-gray-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{isRtl ? 'מתי התגלה?' : 'When'}</h4>
                      <p className="text-sm text-white font-serif">{currentMyth.ancientSource.discovery.when}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-1">
                      <MapPin size={16} className="text-gray-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{isRtl ? 'איפה נמצא?' : 'Where'}</h4>
                      <p className="text-sm text-white font-serif">{currentMyth.ancientSource.discovery.where}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-950/10 border border-amber-500/20 rounded-xl p-6">
                  <h4 className="text-sm font-bold text-amber-500 flex items-center gap-2 mb-3">
                    <Info size={18} />
                    {isRtl ? 'איך אנחנו יודעים את התאריך?' : 'How do we know the date?'}
                  </h4>
                  <p className="text-sm text-gray-300 font-serif leading-relaxed">
                    {currentMyth.ancientSource.discovery.howWeKnowDate}
                  </p>
                  <div className="mt-4 pt-4 border-t border-amber-500/20">
                    <p className="text-xs text-amber-500/80 font-mono">
                      {isRtl 
                        ? 'המסקנה המדעית: הטקסטים האלה היו קיימים, כתובים, ומוכרים ברחבי המזרח התיכון מאות ואלפי שנים לפני שהיהודי הראשון ידע קרוא וכתוב. סופרי התנ"ך פשוט לקחו מיתוסים מוכרים, ושינו את שם האל ל"יהוה".' 
                        : 'Scientific Conclusion: These texts existed, were written down, and were known throughout the Middle East centuries and millennia before the first Jew could read or write. Biblical scribes simply took familiar myths and changed the god\'s name to "Yahweh".'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </motion.div>
  );
};

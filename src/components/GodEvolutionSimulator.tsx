import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Landmark, Search, BookOpen, AlertTriangle, ArrowRight, History } from 'lucide-react';

interface SimulatorTab {
  id: 'pantheon' | 'artifacts';
  label: string;
  icon: React.ElementType;
}

export const GodEvolutionSimulator = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => {
  const [activeTab, setActiveTab] = useState<'pantheon' | 'artifacts'>('pantheon');
  
  // Pantheon State
  const [timelineIndex, setTimelineIndex] = useState(0);

  const TABS: SimulatorTab[] = [
    { id: 'pantheon', label: isRtl ? 'האבולוציה של הפנתיאון' : 'Evolution of the Pantheon', icon: History },
    { id: 'artifacts', label: isRtl ? 'ציר זמן: אלוהי האנושות' : 'Global Gods Timeline', icon: Search },
  ];

  const TIMELINE_STAGES = [
    {
      year: '1200 BCE',
      title: isRtl ? 'פנתיאון כנעני (פוליאתיזם)' : 'Canaanite Pantheon (Polytheism)',
      desc: isRtl ? '"אל" הוא ראש הפנתיאון ואבי האלים. "אשרה" היא אשתו. "בעל" הוא אל הסערה. "יהוה" הוא אל מלחמה/סערה דרומי (אדום/מדין) שעדיין לא מוכר בכנען. בני ישראל הראשונים עבדו את "אל" (מכאן השם ישרא-אל).' : '"El" is the head of the pantheon and father of gods. "Asherah" is his wife. "Baal" is the storm god. "Yahweh" is a southern warrior/storm god (Edom/Midian) not yet known in Canaan.',
      evidence: {
        title: isRtl ? 'לוחות אוגרית ומצבת מרנפתח' : 'Ugaritic Texts & Merneptah Stele',
        who: isRtl ? 'הארכיאולוג קלוד שפר (Claude Schaeffer)' : 'Archaeologist Claude Schaeffer',
        where: isRtl ? 'ראס שמרה (אוגרית), סוריה' : 'Ras Shamra (Ugarit), Syria',
        what: isRtl ? 'אלפי לוחות חרס בכתב יתדות אוגריתי (המאה ה-13 לפנה"ס).' : 'Thousands of clay tablets in Ugaritic cuneiform (13th c. BCE).',
        desc: isRtl ? 'הלוחות מפרטים את הפנתיאון הכנעני במלואו: "אל" הוא האל הבורא העליון, "אשרה" היא בת זוגו, ו"בעל" הוא אל הסערה. הטקסטים מוכיחים שהאמונה הישראלית המוקדמת הייתה זהה לחלוטין לאמונה הכנענית. השם "ישראל" (שנמצא על מצבת מרנפתח מ-1208 לפנה"ס) פירושו "אל ישלוט" או "אל יאבק" - עדות לכך שהאל המקורי של בני ישראל היה "אל", ולא יהוה.' : 'The tablets detail the Canaanite pantheon: "El" is the supreme creator, "Asherah" his consort, and "Baal" the storm god. The texts prove early Israelite belief was identical to Canaanite belief. The name "Israel" means "El rules" - evidence their original god was El, not Yahweh.',
        link: 'https://he.wikipedia.org/wiki/%D7%A9%D7%99%D7%A8%D7%AA_%D7%90%D7%95%D7%92%D7%A8%D7%99%D7%AA'
      },
      gods: [
        { name: isRtl ? 'אל' : 'El', role: isRtl ? 'אל עליון' : 'Supreme', color: 'bg-yellow-500' },
        { name: isRtl ? 'אשרה' : 'Asherah', role: isRtl ? 'אם האלים' : 'Mother', color: 'bg-pink-500' },
        { name: isRtl ? 'בעל' : 'Baal', role: isRtl ? 'אל הסערה' : 'Storm', color: 'bg-blue-500' },
        { name: isRtl ? 'יהוה' : 'Yahweh', role: isRtl ? 'אל מלחמה דרומי' : 'Southern Warrior', color: 'bg-red-500', pos: 'distant' }
      ],
      verse: isRtl ? 'בְּהַנְחֵל עֶלְיוֹן גּוֹיִם... יַצֵּב גְּבֻלֹת עַמִּים לְמִסְפַּר בְּנֵי יִשְׂרָאֵל [במגילות קומראן: בני אל]. כִּי חֵלֶק יְהוָה עַמּוֹ...' : 'When the Most High (Elyon) gave the nations their inheritance... he set up boundaries according to the number of the sons of God. For Yahweh’s portion is his people...',
      verseRef: isRtl ? 'דברים ל"ב, ח-ט' : 'Deuteronomy 32:8-9'
    },
    {
      year: '900 BCE',
      title: isRtl ? 'מיזוג אלים (הנותאיזם)' : 'Merging Gods (Henotheism)',
      desc: isRtl ? 'יהוה מגיע צפונה ומתמזג עם "אל" (ראש הפנתיאון). הוא יורש את אשתו, אשרה. ישראל עובדים את יהוה כאל הלאומי שלהם, אך מאמינים שגם אלים אחרים קיימים (כמו כמוש אלוהי מואב).' : 'Yahweh moves north and merges with "El" (head of the pantheon). He inherits his wife, Asherah. Israel worships Yahweh as their national god, but believes other gods exist.',
      evidence: {
        title: isRtl ? 'ממצאי כונתילת עג\'רוד' : 'Kuntillet Ajrud Artifacts',
        who: isRtl ? 'הארכיאולוג זאב משל (אוניברסיטת תל אביב)' : 'Archaeologist Ze\'ev Meshel (Tel Aviv University)',
        where: isRtl ? 'כונתילת עג\'רוד, צפון מזרח חצי האי סיני' : 'Kuntillet Ajrud, Sinai Peninsula',
        what: isRtl ? 'כדי חרס (פיטסים) ענקיים מהמאה ה-8 לפנה"ס שעליהם כתובות בעברית עתיקה וציורים.' : 'Large pithoi (jars) from 8th c. BCE with ancient Hebrew inscriptions and drawings.',
        desc: isRtl ? 'על כדי החרס נמצאה הכתובת המרעישה: "ברכתי אתכם ליהוה שומרון ולאשרתו". הממצא הזה (יחד עם ממצאים דומים בחורבת אל-קום) זעזע את העולם הדתי, כיוון שהוא מוכיח שבתקופת המלכים (לפני חורבן בית ראשון), הדת הרשמית של ישראל כללה סגידה ליהוה יחד עם בת זוגו, האלה אשרה. המונותאיזם הטהור עדיין לא היה קיים.' : 'The jars bear the shocking inscription: "I have blessed you by Yahweh of Samaria and his Asherah". This artifact proves that during the First Temple period, the official religion of Israel included worshipping Yahweh alongside his consort, the goddess Asherah. Pure monotheism did not yet exist.',
        link: 'https://he.wikipedia.org/wiki/%D7%9B%D7%95%D7%A0%D7%AA%D7%99%D7%9C%D7%AA_%D7%A2%D7%92%27%D7%A8%D7%95%D7%93'
      },
      gods: [
        { name: isRtl ? 'יהוה-אל' : 'Yahweh-El', role: isRtl ? 'אל לאומי עליון' : 'Supreme National God', color: 'bg-orange-500', size: 'large' },
        { name: isRtl ? 'אשרה' : 'Asherah', role: isRtl ? 'בת זוג / אשה' : 'Wife/Consort', color: 'bg-pink-500' },
        { name: isRtl ? 'בעל' : 'Baal', role: isRtl ? 'אל מתחרה' : 'Rival Storm God', color: 'bg-blue-500' }
      ],
      verse: isRtl ? 'אֱלֹהִים נִצָּב בַּעֲדַת-אֵל; בְּקֶרֶב אֱלֹהִים יִשְׁפֹּט.' : 'God presides in the great assembly; he renders judgment among the gods.',
      verseRef: isRtl ? 'תהילים פ"ב, א' : 'Psalm 82:1'
    },
    {
      year: '600 BCE',
      title: isRtl ? 'רפורמת יאשיהו (מונותאיזם)' : 'Josiah Reforms (Monotheism)',
      desc: isRtl ? 'המלך יאשיהו מטהר את המקדש. פולחן אשרה ובעל מוצא מחוץ לחוק. נכתב ספר דברים. יהוה מוכרז כאל היחיד ביקום. כל האלים האחרים מוגדרים כ"אלילים" (שקר) שלא קיימים באמת.' : 'King Josiah purges the temple. Asherah and Baal worship is outlawed. Deuteronomy is written. Yahweh is declared the ONLY god in the universe. Other gods are deemed "idols" (fake).',
      evidence: {
        title: isRtl ? 'השערת התעודות וצלמיות פריון' : 'Documentary Hypothesis & Fertility Figurines',
        who: isRtl ? 'יוליוס ולהאוזן (טקסטואלי) / יגאל שילה וקתלין קניון (ארכיאולוגיה)' : 'Julius Wellhausen (Textual) / Yigal Shiloh (Archaeology)',
        where: isRtl ? 'חפירות עיר דוד, ירושלים' : 'City of David Excavations, Jerusalem',
        what: isRtl ? 'אלפי "צלמיות עמוד יהודאיות" (פסלוני אשרה) שנמצאו בבתים פרטיים.' : 'Thousands of Judean Pillar Figurines (Asherah) found in private homes.',
        desc: isRtl ? 'ניתוח טקסטואלי אקדמי מוכיח שספר דברים נכתב בתקופה זו (המאה ה-7 לפנה"ס) כדי להצדיק את הריכוזיות של פולחן יהוה בירושלים. ארכיאולוגית, אנו מוצאים אלפי צלמיות של האלה אשרה כמעט בכל בית ישראלי מתקופת בית ראשון. רק בשכבות מאוחרות יותר, לאחר רפורמת יאשיהו וחורבן בבל, הצלמיות הללו נעלמות. זה מוכיח שהמונותאיזם נכפה מלמעלה כרפורמה פוליטית מאוחרת.' : 'Textual analysis proves Deuteronomy was written in the 7th c. BCE to centralize Yahweh worship. Archaeologically, we find thousands of Asherah figurines in almost every Israelite home from the First Temple period. Only in later layers do they disappear, proving monotheism was a late political reform.',
        link: 'https://he.wikipedia.org/wiki/%D7%94%D7%A9%D7%A2%D7%A8%D7%AA_%D7%94%D7%AA%D7%A2%D7%95%D7%93%D7%95%D7%AA'
      },
      gods: [
        { name: isRtl ? 'יהוה' : 'YAHWEH', role: isRtl ? 'האל היחיד' : 'The ONLY God', color: 'bg-amber-400', size: 'massive' }
      ],
      verse: isRtl ? 'שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד.' : 'Hear, O Israel: Yahweh our God, Yahweh is one.',
      verseRef: isRtl ? 'דברים ו\', ד' : 'Deuteronomy 6:4'
    }
  ];

  const currentStage = TIMELINE_STAGES[timelineIndex];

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
            <Landmark className="text-amber-400" size={18} />
          </div>
          <h2 className="text-xl font-bold font-mono tracking-widest uppercase text-gray-100">
            {isRtl ? 'האבולוציה של אלוהים' : 'EVOLUTION OF GOD'}
          </h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
          <X />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-[#0f0f0f]">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-4 flex items-center justify-center gap-2 transition-colors relative ${activeTab === tab.id ? 'text-amber-400 bg-amber-500/5' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
          >
            <tab.icon size={16} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div layoutId="activeGodTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a1005] via-[#050505] to-[#000]">
        <div className="max-w-6xl mx-auto">
          
          {/* ================= PANTHEON TAB ================= */}
          {activeTab === 'pantheon' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              {/* Left Column: Interactive Visual */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-amber-400 flex items-center gap-2">
                    <History size={24} /> {isRtl ? 'עץ המשפחה הכנעני' : 'The Canaanite Family Tree'}
                  </h3>
                  <div className="text-right">
                    <div className="text-3xl font-mono font-black text-white">{currentStage.year}</div>
                  </div>
                </div>
                
                {/* Main Visualizer */}
                <div className="relative h-[400px] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center p-8">
                  <div className="absolute inset-0 opacity-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/4/4c/Ugaritic_alphabet.svg')] bg-repeat bg-center mix-blend-overlay" />
                  
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={timelineIndex}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      className="relative w-full h-full flex items-center justify-center"
                    >
                      {timelineIndex === 0 && (
                        <div className="flex flex-col items-center gap-8 w-full">
                          <div className="flex justify-center gap-16 w-full">
                            <GodNode name={currentStage.gods[0].name} role={currentStage.gods[0].role} color="bg-yellow-500" />
                            <GodNode name={currentStage.gods[1].name} role={currentStage.gods[1].role} color="bg-pink-500" />
                          </div>
                          <div className="flex justify-center gap-16 w-full">
                            <GodNode name={currentStage.gods[2].name} role={currentStage.gods[2].role} color="bg-blue-500" />
                            <GodNode name={currentStage.gods[3].name} role={currentStage.gods[3].role} color="bg-red-500" distant />
                          </div>
                          {/* Lines */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                            <line x1="35%" y1="30%" x2="65%" y2="30%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                            <line x1="50%" y1="30%" x2="35%" y2="70%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                          </svg>
                        </div>
                      )}

                      {timelineIndex === 1 && (
                        <div className="flex flex-col items-center gap-12 w-full">
                          <div className="flex justify-center gap-16 w-full">
                            <GodNode name={currentStage.gods[0].name} role={currentStage.gods[0].role} color="bg-orange-500" size="large" />
                            <GodNode name={currentStage.gods[1].name} role={currentStage.gods[1].role} color="bg-pink-500" />
                          </div>
                          <div className="flex justify-center w-full">
                            <GodNode name={currentStage.gods[2].name} role={currentStage.gods[2].role} color="bg-blue-500" />
                          </div>
                          {/* Lines */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                            <line x1="35%" y1="30%" x2="65%" y2="30%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                            <line x1="35%" y1="30%" x2="50%" y2="70%" stroke="rgba(255,100,100,0.5)" strokeWidth="2" strokeDasharray="5,5" />
                          </svg>
                        </div>
                      )}

                      {timelineIndex === 2 && (
                        <div className="flex items-center justify-center w-full h-full">
                          <GodNode name={currentStage.gods[0].name} role={currentStage.gods[0].role} color="bg-amber-400" size="massive" />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                </div>

                {/* Slider */}
                <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                  <div className="flex justify-between mb-2">
                    {TIMELINE_STAGES.map((s, i) => (
                      <button 
                        key={i}
                        onClick={() => setTimelineIndex(i)}
                        className={`w-4 h-4 rounded-full transition-all ${timelineIndex === i ? 'bg-amber-500 scale-150 shadow-[0_0_10px_rgba(245,158,11,0.8)]' : 'bg-gray-700 hover:bg-gray-500'}`}
                        title={s.year}
                      />
                    ))}
                  </div>
                  <div className="relative w-full h-1 bg-gray-800 rounded-full mt-4">
                    <motion.div 
                      className="absolute top-0 left-0 h-full bg-amber-500 rounded-full"
                      animate={{ width: `${(timelineIndex / (TIMELINE_STAGES.length - 1)) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-4 uppercase">
                    <span>{isRtl ? 'פוליאתיזם (ריבוי אלים)' : 'Polytheism'}</span>
                    <span>{isRtl ? 'מונותאיזם (אל אחד)' : 'Monotheism'}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Explanations */}
              <div className="space-y-6">
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                  <h4 className="text-amber-400 font-bold mb-2 uppercase tracking-wider text-xl">
                    {currentStage.title}
                  </h4>
                  <p className="text-sm text-gray-300 font-serif leading-relaxed mb-4">
                    {currentStage.desc}
                  </p>
                  
                  <div className="bg-[#0a0a0a] border border-white/5 p-5 rounded-lg">
                    <h5 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Search size={16} /> {isRtl ? 'איך אנחנו יודעים? (ראיות מדעיות וארכיאולוגיות)' : 'How do we know? (Scientific Evidence)'}
                    </h5>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-gray-500 text-xs uppercase tracking-wider block mb-1">{isRtl ? 'הממצא:' : 'The Artifact:'}</span>
                        <span className="text-white font-bold text-sm">{currentStage.evidence.title}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-gray-500 text-xs uppercase tracking-wider block mb-1">{isRtl ? 'מי מצא:' : 'Discovered By:'}</span>
                          <span className="text-gray-300 text-xs">{currentStage.evidence.who}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase tracking-wider block mb-1">{isRtl ? 'איפה נמצא:' : 'Location:'}</span>
                          <span className="text-gray-300 text-xs">{currentStage.evidence.where}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-gray-500 text-xs uppercase tracking-wider block mb-1">{isRtl ? 'מה בדיוק נמצא:' : 'What was found:'}</span>
                        <span className="text-amber-200/80 text-xs font-medium">{currentStage.evidence.what}</span>
                      </div>

                      <div className="pt-2 border-t border-white/10 mt-2">
                        <p className="text-sm text-gray-400 font-serif leading-relaxed">
                          {currentStage.evidence.desc}
                        </p>
                      </div>

                      <a 
                        href={currentStage.evidence.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-amber-500 hover:text-amber-400 mt-2 transition-colors"
                      >
                        {isRtl ? 'קרא עוד בויקיפדיה' : 'Read more on Wikipedia'} <ArrowRight size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Biblical Verse */}
                <div className="bg-amber-950/30 border-l-4 border-amber-500 p-5 rounded-r-lg italic text-gray-300 text-sm shadow-lg">
                  <BookOpen className="text-amber-500 mb-3" size={20} />
                  <p className="leading-relaxed">"{currentStage.verse}"</p>
                  <span className="text-amber-400 font-bold not-italic text-xs mt-3 block">- {currentStage.verseRef}</span>
                </div>

                <div className="bg-red-950/20 border border-red-500/20 rounded-xl p-5 flex gap-4 items-start">
                  <AlertTriangle className="text-red-400 shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-red-400 mb-1 text-sm">{isRtl ? 'השרידים בטקסט' : 'Textual Remnants'}</h4>
                    <p className="text-xs text-gray-300 font-serif leading-relaxed">
                      {isRtl 
                        ? 'התנ"ך נערך מאוחר יותר כדי להיראות מונותאיסטי, אך נותרו בו "פליטות קולמוס". פסוקים כמו תהילים פ"ב ("אלוהים ניצב בעדת-אל") או דברים ל"ב (שבו "עליון" מחלק את העמים ונותן ליהוה את ישראל) מוכיחים שיהוה היה במקור רק אל אחד מתוך פנתיאון שלם.' 
                        : 'The Bible was edited later to appear monotheistic, but "slips of the pen" remain. Verses like Psalm 82 ("God presides in the assembly of El") or Deut 32 (where "Elyon" divides the nations and gives Israel to Yahweh) prove Yahweh was originally just one god in a pantheon.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= GLOBAL GODS TIMELINE TAB ================= */}
          {activeTab === 'artifacts' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
              
              <div className="text-center max-w-3xl mx-auto mb-8">
                <h3 className="text-3xl font-bold text-amber-400 mb-4">
                  {isRtl ? 'ציר הזמן של אלוהי האנושות' : 'Timeline of Human Gods'}
                </h3>
                <p className="text-gray-400 font-serif">
                  {isRtl 
                    ? 'בני אדם המציאו אלפי אלים לאורך ההיסטוריה. כל תרבות הייתה בטוחה שהאל שלה הוא האמיתי והיחיד. ציר הזמן הזה מראה מתי הומצאו אלים שונים, ומכניס את "יהוה" לפרופורציה היסטורית.' 
                    : 'Humans have invented thousands of gods throughout history. Every culture was certain their god was the real one. This timeline shows when different gods were invented, putting "Yahweh" into historical perspective.'}
                </p>
              </div>

              <div className="relative w-full overflow-x-auto pb-12 hide-scrollbar">
                <div className="min-w-[1600px] relative h-[500px] flex items-center">
                  
                  {/* Main Timeline Axis */}
                  <div className="absolute left-0 right-0 h-2 bg-gray-800 rounded-full" />
                  
                  {/* Timeline Markers */}
                  <div className="absolute left-0 right-0 flex justify-between px-10 text-xs font-mono text-gray-500 mt-8">
                    <span>{isRtl ? '3000 לפנה"ס' : '3000 BCE'}</span>
                    <span>{isRtl ? '2000 לפנה"ס' : '2000 BCE'}</span>
                    <span>{isRtl ? '1000 לפנה"ס' : '1000 BCE'}</span>
                    <span>{isRtl ? '0 (לספירה)' : '0 (CE)'}</span>
                    <span>{isRtl ? '1000 לספירה' : '1000 CE'}</span>
                    <span>{isRtl ? 'היום' : 'Present'}</span>
                  </div>

                  {/* Gods Data */}
                  {[
                    { name: isRtl ? 'אנו / אנליל' : 'Anu / Enlil', culture: isRtl ? 'שומר' : 'Sumerian', year: -3000, pos: 'top-1', color: 'text-blue-400', bg: 'bg-blue-500/20' },
                    { name: isRtl ? 'אל / אשרה' : 'El / Asherah', culture: isRtl ? 'כנען' : 'Canaanite', year: -2800, pos: 'bottom-1', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
                    { name: isRtl ? 'רע / אוסיריס' : 'Ra / Osiris', culture: isRtl ? 'מצרים' : 'Egyptian', year: -2700, pos: 'top-2', color: 'text-orange-400', bg: 'bg-orange-500/20' },
                    { name: isRtl ? 'מרדוך / אשור' : 'Marduk / Ashur', culture: isRtl ? 'בבל / אשור' : 'Babylonian', year: -2200, pos: 'top-1', color: 'text-indigo-400', bg: 'bg-indigo-500/20' },
                    { name: isRtl ? 'בעל / ענת' : 'Baal / Anat', culture: isRtl ? 'כנען' : 'Canaanite', year: -2000, pos: 'bottom-2', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
                    { name: isRtl ? 'שיווה / וישנו' : 'Shiva / Vishnu', culture: isRtl ? 'הינדואיזם' : 'Hindu', year: -1500, pos: 'top-2', color: 'text-pink-400', bg: 'bg-pink-500/20' },
                    { name: isRtl ? 'זאוס / אתנה' : 'Zeus / Athena', culture: isRtl ? 'יוון' : 'Greek', year: -1200, pos: 'bottom-1', color: 'text-teal-400', bg: 'bg-teal-500/20' },
                    { name: isRtl ? 'יהוה' : 'Yahweh', culture: isRtl ? 'ישראל' : 'Israelite', year: -900, pos: 'top-1', color: 'text-amber-400', bg: 'bg-amber-500/20', highlight: true },
                    { name: isRtl ? 'יופיטר / מארס' : 'Jupiter / Mars', culture: isRtl ? 'רומא' : 'Roman', year: -500, pos: 'bottom-2', color: 'text-red-400', bg: 'bg-red-500/20' },
                    { name: isRtl ? 'ישו (כאל)' : 'Jesus (as God)', culture: isRtl ? 'נצרות' : 'Christian', year: 325, pos: 'top-2', color: 'text-purple-400', bg: 'bg-purple-500/20' },
                    { name: isRtl ? 'אללה' : 'Allah', culture: isRtl ? 'אסלאם' : 'Islamic', year: 610, pos: 'bottom-1', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
                  ].map((god, i) => {
                    // Calculate position based on year (-3000 to 2024)
                    const totalYears = 5024;
                    const yearOffset = god.year + 3000;
                    const leftPercent = (yearOffset / totalYears) * 100;
                    
                    const isTop = god.pos.startsWith('top');
                    const level = parseInt(god.pos.split('-')[1] || '1');
                    
                    const marginClass = isTop 
                      ? (level === 1 ? 'mb-2' : 'mb-[85px]') 
                      : (level === 1 ? 'mt-2' : 'mt-[85px]');
                      
                    const lineClass = level === 1 ? 'h-6' : 'h-[75px]';

                    return (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: isTop ? -20 : 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`absolute flex flex-col items-center ${isTop ? `bottom-[50%] ${marginClass}` : `top-[50%] ${marginClass}`}`}
                        style={{ left: `${leftPercent}%`, transform: 'translateX(-50%)' }}
                      >
                        {!isTop && <div className={`w-0.5 ${lineClass} ${god.highlight ? 'bg-amber-500' : 'bg-gray-700'} mb-1`} />}
                        
                        <div className={`p-2 rounded-lg border ${god.highlight ? 'border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)] z-20' : 'border-white/10 z-10'} ${god.bg} backdrop-blur-md text-center min-w-[100px] max-w-[120px]`}>
                          <div className={`font-bold text-xs ${god.color}`}>{god.name}</div>
                          <div className="text-[9px] text-gray-400 uppercase tracking-wider mt-0.5">{god.culture}</div>
                          <div className="text-[10px] font-mono text-white/50 mt-1">{Math.abs(god.year)} {god.year < 0 ? (isRtl ? 'לפנה"ס' : 'BCE') : (isRtl ? 'לספירה' : 'CE')}</div>
                        </div>

                        {isTop && <div className={`w-0.5 ${lineClass} ${god.highlight ? 'bg-amber-500' : 'bg-gray-700'} mt-1`} />}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-gray-900 border border-white/10 rounded-xl p-8 mb-4">
                <h4 className="text-amber-400 font-bold mb-4 uppercase tracking-wider text-xl flex items-center gap-2">
                  <History size={24} /> {isRtl ? 'המצאת האלים לאורך ההיסטוריה' : 'The Invention of Gods Throughout History'}
                </h4>
                <div className="space-y-4 text-gray-300 font-serif leading-relaxed">
                  <p>
                    {isRtl 
                      ? 'כאשר אנו מסתכלים על ההיסטוריה האנושית במבט רחב, תבנית ברורה מתגלה: אלים נולדים, מתפתחים, ומתים יחד עם התרבויות שיצרו אותם. השומרים, התרבות הראשונה שהמציאה את הכתב, המציאו גם את הפנתיאון הכתוב הראשון עם אלים כמו אנו ואנליל (3000 לפנה"ס). המצרים פיתחו את רע ואוסיריס, והבבלים את מרדוך.' 
                      : 'When we look at human history broadly, a clear pattern emerges: gods are born, evolve, and die along with the cultures that created them. The Sumerians, the first culture to invent writing, also invented the first written pantheon with gods like Anu and Enlil (3000 BCE). The Egyptians developed Ra and Osiris, and the Babylonians Marduk.'}
                  </p>
                  <p>
                    {isRtl 
                      ? 'מאות ואלפי שנים לפני ש"יהוה" הופיע לראשונה בכתובים (סביב המאה ה-9 לפנה"ס), האנושות כבר סגדה לאלפי אלים אחרים, בנתה להם מקדשים מפוארים, והקריבה להם קורבנות. האלים הכנעניים, כמו "אל" (אבי האלים) ו"אשרה" (אם האלים), היו קיימים באזורנו הרבה לפני שיהוה "הגיע" מדרום (אדום/מדין) והשתלט על הפנתיאון.' 
                      : 'Hundreds and thousands of years before "Yahweh" first appeared in writing (around the 9th century BCE), humanity was already worshipping thousands of other gods, building them magnificent temples, and offering sacrifices. The Canaanite gods, like "El" (father of gods) and "Asherah" (mother of gods), existed in our region long before Yahweh "arrived" from the south (Edom/Midian) and took over the pantheon.'}
                  </p>
                  <p>
                    {isRtl 
                      ? 'כל תרבות הייתה משוכנעת לחלוטין שהאלים שלה הם האמיתיים, ושהאלים של העמים השכנים הם שקר. היום, איש אינו מאמין בזאוס, באוסיריס או בבעל. הם נחשבים למיתולוגיה. באותו אופן בדיוק, בעוד כמה אלפי שנים, גם יהוה, ישו ואללה ייחשבו למיתולוגיה עתיקה של תרבויות עבר.' 
                      : 'Every culture was absolutely convinced that their gods were the real ones, and the gods of neighboring peoples were fake. Today, no one believes in Zeus, Osiris, or Baal. They are considered mythology. In the exact same way, in a few thousand years, Yahweh, Jesus, and Allah will also be considered ancient mythology of past cultures.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                    {isRtl ? 'הפרדוקס הסטטיסטי' : 'The Statistical Paradox'}
                  </h4>
                  <p className="text-sm text-gray-300 font-serif leading-relaxed">
                    {isRtl 
                      ? 'לאורך ההיסטוריה, האנושות סגדה לכ-3,000 אלים שונים. אתאיסט הוא אדם שלא מאמין ב-3,000 אלים. אדם דתי הוא אדם שלא מאמין ב-2,999 אלים, אבל בטוח לחלוטין שהאל האחד שהוא במקרה נולד אליו - הוא האמיתי. מבחינה סטטיסטית, הסיכוי שהדת שלך צודקת וכל שאר אלפי הדתות טועות, הוא אפסי.' 
                      : 'Throughout history, humanity has worshipped around 3,000 different gods. An atheist disbelieves in 3,000 gods. A religious person disbelieves in 2,999 gods, but is absolutely certain that the one god they happened to be born into is the real one. Statistically, the chance that your religion is right and all others are wrong is practically zero.'}
                  </p>
                </div>

                <div className="bg-amber-950/20 border border-amber-500/20 rounded-xl p-6 flex gap-4 items-start">
                  <BookOpen className="text-amber-400 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-amber-300 mb-2 text-sm">{isRtl ? 'גיאוגרפיה של אמונה' : 'Geography of Belief'}</h4>
                    <p className="text-sm text-gray-300 font-serif leading-relaxed">
                      {isRtl 
                        ? 'הגורם המנבא הטוב ביותר לאיזה אל תסגוד הוא לא "חיפוש האמת", אלא המקום שבו נולדת. אם היית נולד בהודו, היית סוגד לשיבה. אם היית נולד בערב הסעודית, היית סוגד לאללה. האמונה ביהוה אינה תוצאה של התגלות אובייקטיבית, אלא של תורשה גיאוגרפית ותרבותית.' 
                        : 'The best predictor of which god you will worship is not a "search for truth", but where you were born. If you were born in India, you\'d worship Shiva. If in Saudi Arabia, Allah. Belief in Yahweh is not the result of objective revelation, but of geographic and cultural inheritance.'}
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

        </div>
      </div>
    </motion.div>
  );
};

const GodNode = ({ name, role, color, size = 'normal', distant = false }: any) => {
  const sizeClasses = {
    normal: 'w-24 h-24 text-sm',
    large: 'w-32 h-32 text-base',
    massive: 'w-48 h-48 text-2xl'
  };

  return (
    <div className={`relative flex flex-col items-center justify-center rounded-full border-4 border-white/10 shadow-2xl z-10 ${color} ${sizeClasses[size as keyof typeof sizeClasses]} ${distant ? 'opacity-50 translate-y-12' : ''}`}>
      <span className="font-bold text-white text-center">{name}</span>
      <span className="text-[10px] text-white/80 uppercase tracking-wider text-center px-2">{role}</span>
    </div>
  );
};

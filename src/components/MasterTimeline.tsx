import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { X, ZoomIn, ZoomOut, ChevronDown, Clock, AlertTriangle, CheckCircle2, Star, Atom, Dna, Skull, Scroll, Landmark } from 'lucide-react';

interface TimelineEvent {
  id: string;
  year: number; // Negative for BCE/BP, Positive for CE
  displayDate: string;
  title: string;
  desc: string;
  type: 'science' | 'biblical' | 'history';
  category: 'cosmos' | 'earth' | 'life' | 'human' | 'history';
  conflict?: boolean;
  he?: {
    title: string;
    desc: string;
    displayDate?: string;
  };
}

const MASTER_EVENTS: TimelineEvent[] = [
  // --- COSMOS ---
  { 
    id: 'big-bang', 
    year: -13800000000, 
    displayDate: '13.8 BYA', 
    title: 'The Big Bang', 
    desc: 'Space, time, and matter come into existence.', 
    type: 'science', 
    category: 'cosmos',
    he: { title: 'המפץ הגדול', desc: 'המרחב, הזמן והחומר נוצרים.', displayDate: '13.8 מיליארד שנה' }
  },
  { 
    id: 'first-stars', 
    year: -13600000000, 
    displayDate: '13.6 BYA', 
    title: 'First Stars', 
    desc: 'Population III stars ignite, ending the cosmic dark ages.', 
    type: 'science', 
    category: 'cosmos',
    he: { title: 'הכוכבים הראשונים', desc: 'כוכבי אוכלוסייה III ניצתים ומסיימים את "העידן החשוך" הקוסמי.', displayDate: '13.6 מיליארד שנה' }
  },
  { 
    id: 'first-galaxies', 
    year: -13000000000, 
    displayDate: '13 BYA', 
    title: 'First Galaxies', 
    desc: 'Gravity pulls stars together into the first proto-galaxies.', 
    type: 'science', 
    category: 'cosmos',
    he: { title: 'הגלקסיות הראשונות', desc: 'כוח הכבידה מושך כוכבים ליצירת הפרוטו-גלקסיות הראשונות.', displayDate: '13 מיליארד שנה' }
  },
  { 
    id: 'milky-way', 
    year: -10000000000, 
    displayDate: '10 BYA', 
    title: 'Milky Way Forms', 
    desc: 'Our home galaxy begins to take its spiral shape.', 
    type: 'science', 
    category: 'cosmos',
    he: { title: 'שביל החלב נוצר', desc: 'הגלקסיה שלנו מתחילה לקבל את צורתה הספירלית.', displayDate: '10 מיליארד שנה' }
  },

  // --- SOLAR SYSTEM & EARTH ---
  { 
    id: 'sun-forms', 
    year: -4600000000, 
    displayDate: '4.6 BYA', 
    title: 'Sun Forms', 
    desc: 'Collapse of a molecular cloud creates our Sun.', 
    type: 'science', 
    category: 'cosmos',
    he: { title: 'השמש נוצרת', desc: 'קריסה של ענן מולקולרי יוצרת את השמש שלנו.', displayDate: '4.6 מיליארד שנה' }
  },
  { 
    id: 'earth-forms', 
    year: -4540000000, 
    displayDate: '4.54 BYA', 
    title: 'Earth Forms', 
    desc: 'Accretion of dust and rock forms the proto-Earth.', 
    type: 'science', 
    category: 'earth',
    he: { title: 'כדור הארץ נוצר', desc: 'הצטברות של אבק וסלעים יוצרת את כדור הארץ הקדום.', displayDate: '4.54 מיליארד שנה' }
  },
  { 
    id: 'moon-forms', 
    year: -4510000000, 
    displayDate: '4.51 BYA', 
    title: 'Moon Forms', 
    desc: 'Theia impact creates the Moon and tilts Earth\'s axis.', 
    type: 'science', 
    category: 'earth',
    he: { title: 'הירח נוצר', desc: 'התנגשות עם כוכב הלכת "תיה" יוצרת את הירח ומטה את ציר כדור הארץ.', displayDate: '4.51 מיליארד שנה' }
  },
  { 
    id: 'oceans', 
    year: -4400000000, 
    displayDate: '4.4 BYA', 
    title: 'First Oceans', 
    desc: 'Water vapor condenses to form the first liquid oceans.', 
    type: 'science', 
    category: 'earth',
    he: { title: 'האוקיינוסים הראשונים', desc: 'אדי מים מתעבים ויוצרים את האוקיינוסים הנוזליים הראשונים.', displayDate: '4.4 מיליארד שנה' }
  },

  // --- LIFE ---
  { 
    id: 'first-life', 
    year: -4000000000, 
    displayDate: '4.0 BYA', 
    title: 'First Life', 
    desc: 'Simple single-celled organisms (prokaryotes) appear.', 
    type: 'science', 
    category: 'life',
    he: { title: 'החיים הראשונים', desc: 'יצורים חד-תאיים פשוטים (פרוקריוטים) מופיעים.', displayDate: '4.0 מיליארד שנה' }
  },
  { 
    id: 'photosynthesis', 
    year: -3500000000, 
    displayDate: '3.5 BYA', 
    title: 'Photosynthesis', 
    desc: 'Cyanobacteria begin converting sunlight into energy.', 
    type: 'science', 
    category: 'life',
    he: { title: 'פוטוסינתזה', desc: 'ציאנובקטריה מתחילות להמיר אור שמש לאנרגיה.', displayDate: '3.5 מיליארד שנה' }
  },
  { 
    id: 'oxygenation', 
    year: -2400000000, 
    displayDate: '2.4 BYA', 
    title: 'Great Oxidation Event', 
    desc: 'Oxygen accumulates in the atmosphere, enabling complex life.', 
    type: 'science', 
    category: 'earth',
    he: { title: 'אסון החמצן', desc: 'חמצן מצטבר באטמוספירה ומאפשר חיים מורכבים.', displayDate: '2.4 מיליארד שנה' }
  },
  { 
    id: 'multicellular', 
    year: -600000000, 
    displayDate: '600 MYA', 
    title: 'Multicellular Life', 
    desc: 'First complex organisms (Ediacaran biota).', 
    type: 'science', 
    category: 'life',
    he: { title: 'חיים רב-תאיים', desc: 'היצורים המורכבים הראשונים (הביוטה של אדיאקרה).', displayDate: '600 מיליון שנה' }
  },
  { 
    id: 'cambrian', 
    year: -541000000, 
    displayDate: '541 MYA', 
    title: 'Cambrian Explosion', 
    desc: 'Rapid diversification of life forms.', 
    type: 'science', 
    category: 'life',
    he: { title: 'הפיצוץ הקמבריוני', desc: 'התגוונות מהירה של צורות חיים.', displayDate: '541 מיליון שנה' }
  },
  { 
    id: 'land-plants', 
    year: -470000000, 
    displayDate: '470 MYA', 
    title: 'First Land Plants', 
    desc: 'Life begins to colonize the continents.', 
    type: 'science', 
    category: 'life',
    he: { title: 'צמחי יבשה ראשונים', desc: 'החיים מתחילים ליישב את היבשות.', displayDate: '470 מיליון שנה' }
  },
  { 
    id: 'permian', 
    year: -252000000, 
    displayDate: '252 MYA', 
    title: 'The Great Dying', 
    desc: 'Permian-Triassic extinction wipes out 96% of marine species.', 
    type: 'science', 
    category: 'life',
    he: { title: 'ההכחדה הגדולה', desc: 'הכחדת פרם-טריאס מוחקת 96% מהמינים הימיים.', displayDate: '252 מיליון שנה' }
  },
  { 
    id: 'dinosaurs', 
    year: -230000000, 
    displayDate: '230 MYA', 
    title: 'First Dinosaurs', 
    desc: 'Dinosaurs evolve and begin to dominate.', 
    type: 'science', 
    category: 'life',
    he: { title: 'הדינוזאורים הראשונים', desc: 'דינוזאורים מתפתחים ומתחילים לשלוט.', displayDate: '230 מיליון שנה' }
  },
  { 
    id: 'mammals', 
    year: -200000000, 
    displayDate: '200 MYA', 
    title: 'First Mammals', 
    desc: 'Small, shrew-like mammals appear.', 
    type: 'science', 
    category: 'life',
    he: { title: 'היונקים הראשונים', desc: 'יונקים קטנים דמויי חדף מופיעים.', displayDate: '200 מיליון שנה' }
  },
  { 
    id: 'chicxulub', 
    year: -66000000, 
    displayDate: '66 MYA', 
    title: 'Dinosaur Extinction', 
    desc: 'Asteroid impact ends the age of reptiles.', 
    type: 'science', 
    category: 'life',
    he: { title: 'הכחדת הדינוזאורים', desc: 'פגיעת אסטרואיד מסיימת את עידן הזוחלים.', displayDate: '66 מיליון שנה' }
  },

  // --- HUMAN EVOLUTION ---
  { 
    id: 'hominid-split', 
    year: -6000000, 
    displayDate: '6 MYA', 
    title: 'Human-Chimp Split', 
    desc: 'Last common ancestor. Chromosome 2 fusion occurs later.', 
    type: 'science', 
    category: 'human',
    he: { title: 'פיצול אדם-שימפנזה', desc: 'אב קדמון משותף אחרון. איחוי כרומוזום 2 מתרחש מאוחר יותר.', displayDate: '6 מיליון שנה' }
  },
  { 
    id: 'stone-tools', 
    year: -3300000, 
    displayDate: '3.3 MYA', 
    title: 'First Stone Tools', 
    desc: 'Lomekwi tools used by Australopithecus or Kenyanthropus.', 
    type: 'science', 
    category: 'human',
    he: { title: 'כלי אבן ראשונים', desc: 'כלי לומיקווי בשימוש על ידי אוסטרלופיתקוס.', displayDate: '3.3 מיליון שנה' }
  },
  { 
    id: 'fire', 
    year: -1500000, 
    displayDate: '1.5 MYA', 
    title: 'Control of Fire', 
    desc: 'Homo erectus learns to control fire.', 
    type: 'science', 
    category: 'human',
    he: { title: 'שליטה באש', desc: 'הומו ארקטוס לומד לשלוט באש.', displayDate: '1.5 מיליון שנה' }
  },
  { 
    id: 'sapiens', 
    year: -300000, 
    displayDate: '300 KYA', 
    title: 'Homo Sapiens', 
    desc: 'Anatomically modern humans emerge in Africa.', 
    type: 'science', 
    category: 'human',
    he: { title: 'הומו סאפיינס', desc: 'בני אדם מודרניים אנטומית מופיעים באפריקה.', displayDate: '300 אלף שנה' }
  },
  { 
    id: 'cognitive', 
    year: -70000, 
    displayDate: '70 KYA', 
    title: 'Cognitive Revolution', 
    desc: 'Emergence of complex language and abstract thought.', 
    type: 'science', 
    category: 'human',
    he: { title: 'המהפכה הלשונית', desc: 'הופעת שפה מורכבת וחשיבה מופשטת.', displayDate: '70 אלף שנה' }
  },
  { 
    id: 'agriculture', 
    year: -10000, 
    displayDate: '10,000 BCE', 
    title: 'Agricultural Revolution', 
    desc: 'Farming begins. Predates biblical creation.', 
    type: 'science', 
    category: 'human', 
    conflict: true,
    he: { title: 'המהפכה החקלאית', desc: 'ראשית החקלאות. קודמת לבריאה המקראית.', displayDate: '10,000 לפנה"ס' }
  },
  { 
    id: 'writing', 
    year: -3400, 
    displayDate: '3400 BCE', 
    title: 'Invention of Writing', 
    desc: 'Cuneiform in Sumer and Hieroglyphs in Egypt.', 
    type: 'history', 
    category: 'human',
    he: { title: 'המצאת הכתב', desc: 'כתב יתדות בשומר והירוגליפים במצרים.', displayDate: '3400 לפנה"ס' }
  },

  // --- BIBLICAL & HISTORICAL (The Conflict Zone) ---
  { 
    id: 'biblical-creation', 
    year: -3761, 
    displayDate: '3761 BCE', 
    title: 'Biblical Creation', 
    desc: 'Traditional date for Adam (Year 0).', 
    type: 'biblical', 
    category: 'history', 
    conflict: true,
    he: { title: 'בריאת העולם (מקראי)', desc: 'התאריך המסורתי לאדם הראשון.', displayDate: '3761 לפנה"ס' }
  },
  { 
    id: 'pyramids', 
    year: -2560, 
    displayDate: '2560 BCE', 
    title: 'Great Pyramid', 
    desc: 'Built for Khufu. Standing during the supposed Flood.', 
    type: 'history', 
    category: 'history',
    he: { title: 'הפירמידה הגדולה', desc: 'נבנתה עבור ח\'ופו. עמדה בזמן המבול הנטען.', displayDate: '2560 לפנה"ס' }
  },
  { 
    id: 'biblical-flood', 
    year: -2348, 
    displayDate: '2348 BCE', 
    title: 'The Flood (Biblical)', 
    desc: 'Global flood destroys all life.', 
    type: 'biblical', 
    category: 'history', 
    conflict: true,
    he: { title: 'המבול (מקראי)', desc: 'מבול עולמי משמיד את כל החיים.', displayDate: '2348 לפנה"ס' }
  },
  { 
    id: 'hammurabi', 
    year: -1750, 
    displayDate: '1750 BCE', 
    title: 'Code of Hammurabi', 
    desc: 'Babylonian law code. Predates Moses.', 
    type: 'history', 
    category: 'history',
    he: { title: 'חוקי חמורבי', desc: 'קובץ חוקים בבלי. קודם למשה.', displayDate: '1750 לפנה"ס' }
  },
  { 
    id: 'patriarchs', 
    year: -1700, 
    displayDate: 'c. 1700 BCE', 
    title: 'Patriarchal Age', 
    desc: 'Abraham, Isaac, Jacob (Biblical dating).', 
    type: 'biblical', 
    category: 'history',
    he: { title: 'תקופת האבות', desc: 'אברהם, יצחק, יעקב (תארוך מקראי).', displayDate: 'כ-1700 לפנה"ס' }
  },
  { 
    id: 'exodus', 
    year: -1446, 
    displayDate: '1446 BCE', 
    title: 'The Exodus', 
    desc: 'Traditional date. No archaeological evidence.', 
    type: 'biblical', 
    category: 'history', 
    conflict: true,
    he: { title: 'יציאת מצרים', desc: 'התאריך המסורתי. אין ראיות ארכיאולוגיות.', displayDate: '1446 לפנה"ס' }
  },
  { 
    id: 'merneptah', 
    year: -1208, 
    displayDate: '1208 BCE', 
    title: 'Merneptah Stele', 
    desc: 'First historical mention of "Israel" in Canaan.', 
    type: 'history', 
    category: 'history',
    he: { title: 'מצבת מרנפתח', desc: 'אזכור היסטורי ראשון של "ישראל" בכנען.', displayDate: '1208 לפנה"ס' }
  },
  { 
    id: 'david', 
    year: -1000, 
    displayDate: '1000 BCE', 
    title: 'King David', 
    desc: 'House of David (Tel Dan Stele). Local kingdom.', 
    type: 'history', 
    category: 'history',
    he: { title: 'המלך דוד', desc: 'בית דוד (כתובת תל דן). ממלכה מקומית.', displayDate: '1000 לפנה"ס' }
  },
  { 
    id: 'assyrian', 
    year: -722, 
    displayDate: '722 BCE', 
    title: 'Fall of Israel', 
    desc: 'Assyria conquers the Northern Kingdom.', 
    type: 'history', 
    category: 'history',
    he: { title: 'חורבן ישראל', desc: 'אשור כובשת את הממלכה הצפונית.', displayDate: '722 לפנה"ס' }
  },
  { 
    id: 'babylonian', 
    year: -586, 
    displayDate: '586 BCE', 
    title: 'Fall of Judah', 
    desc: 'Babylon destroys Jerusalem and the Temple.', 
    type: 'history', 
    category: 'history',
    he: { title: 'חורבן יהודה', desc: 'בבל מחריבה את ירושלים והמקדש.', displayDate: '586 לפנה"ס' }
  },
  { 
    id: 'jesus', 
    year: -4, 
    displayDate: '4 BCE', 
    title: 'Birth of Jesus', 
    desc: 'Historical estimate for the birth of Jesus of Nazareth.', 
    type: 'biblical', 
    category: 'history',
    he: { title: 'הולדת ישו', desc: 'הערכה היסטורית להולדת ישו מנצרת.', displayDate: '4 לפנה"ס' }
  },
  { 
    id: 'second-temple', 
    year: 70, 
    displayDate: '70 CE', 
    title: 'Temple Destroyed', 
    desc: 'Romans destroy the Second Temple.', 
    type: 'history', 
    category: 'history',
    he: { title: 'חורבן בית שני', desc: 'הרומאים מחריבים את בית המקדש השני.', displayDate: '70 לספירה' }
  },
  { 
    id: 'present', 
    year: 2024, 
    displayDate: '2024 CE', 
    title: 'Present Day', 
    desc: 'You are here.', 
    type: 'science', 
    category: 'history',
    he: { title: 'ימינו', desc: 'אתה נמצא כאן.', displayDate: '2024 לספירה' }
  }
];

export const MasterTimeline = ({ onClose, t, isRtl }: { onClose: () => void, t: any, isRtl: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const sortedEvents = [...MASTER_EVENTS].sort((a, b) => a.year - b.year);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-[#050505] text-white flex flex-col"
    >
      {/* Header */}
      <div className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-[#050505]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Clock className="text-emerald-primary" size={18} />
          <h2 className="text-sm font-bold font-mono tracking-widest uppercase">
            {isRtl ? 'ציר הזמן המאסטר' : 'MASTER TIMELINE'}
          </h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-0.5 bg-white/10 w-full">
        <motion.div className="h-full bg-emerald-primary origin-left" style={{ scaleX }} />
      </div>

      {/* Scrollable Content */}
      <div ref={containerRef} className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth">
        <div className="max-w-5xl mx-auto px-4 py-20 relative min-h-[200vh]">
          
          {/* Central Axis */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />

          {/* Labels for Sides */}
          <div className="fixed top-20 left-0 right-0 max-w-5xl mx-auto px-4 pointer-events-none flex justify-between text-[10px] font-mono uppercase tracking-widest opacity-50 z-40">
            <div className="text-emerald-400">{isRtl ? 'מדע והיסטוריה' : 'SCIENCE & HISTORY'}</div>
            <div className="text-red-400">{isRtl ? 'נרטיב מקראי' : 'BIBLICAL NARRATIVE'}</div>
          </div>

          {sortedEvents.map((event, index) => {
            // Force sides: Biblical on RIGHT, Science/History on LEFT
            // In RTL, we might want to flip this visually, but let's stick to the user's request:
            // "Right side... Biblical"
            const isBiblical = event.type === 'biblical';
            const isRight = isBiblical; 
            
            const title = (isRtl && event.he?.title) ? event.he.title : event.title;
            const desc = (isRtl && event.he?.desc) ? event.he.desc : event.desc;
            const displayDate = (isRtl && event.he?.displayDate) ? event.he.displayDate : event.displayDate;
            
            // Icons based on category
            const Icon = event.category === 'cosmos' ? Atom : 
                         event.category === 'life' ? Dna :
                         event.category === 'human' ? Skull :
                         event.type === 'biblical' ? Scroll : Landmark;

            return (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                className={`flex items-center mb-8 relative w-full ${isRight ? 'justify-end' : 'justify-start'}`}
              >
                {/* Connector Line */}
                <div className={`absolute top-1/2 w-1/2 h-px bg-white/10 ${isRight ? 'right-1/2 origin-right' : 'left-1/2 origin-left'}`} />
                
                {/* Dot on Axis */}
                <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full z-10 
                  ${event.type === 'biblical' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'}`} 
                />

                {/* Card */}
                <div className={`w-[45%] ${isRight ? 'pl-8' : 'pr-8'}`}>
                  <div className={`
                    p-3 rounded border transition-all duration-300 relative overflow-hidden group hover:scale-[1.02]
                    ${event.type === 'biblical' 
                      ? 'bg-red-950/20 border-red-500/20 hover:border-red-500/40' 
                      : 'bg-emerald-950/20 border-emerald-500/20 hover:border-emerald-500/40'
                    }
                  `}>
                    <div className={`flex items-center justify-between mb-1`}>
                      <div className={`font-mono text-[10px] font-bold tracking-wider flex items-center gap-1.5
                        ${event.type === 'biblical' ? 'text-red-400' : 'text-emerald-400'}
                      `}>
                        <Icon size={10} />
                        {displayDate}
                      </div>
                      {event.conflict && (
                        <AlertTriangle size={10} className="text-red-500 animate-pulse" />
                      )}
                    </div>
                    
                    <h3 className={`text-sm font-bold mb-1 leading-tight ${isRtl ? 'text-right' : 'text-left'}`}>{title}</h3>
                    <p className={`font-serif text-xs text-gray-400 leading-snug ${isRtl ? 'text-right' : 'text-left'}`}>
                      {desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
          
          <div className="h-32" />
        </div>
      </div>
    </motion.div>
  );
};

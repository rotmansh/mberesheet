import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Telescope, Clock, Zap, Info, AlertTriangle, ArrowRight, Star, Activity, Search } from 'lucide-react';

interface SimulatorTab {
  id: 'zoom' | 'starlight' | 'dating';
  label: string;
  icon: React.ElementType;
}

export const DeepTimeSimulator = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => {
  const [activeTab, setActiveTab] = useState<'zoom' | 'starlight' | 'dating'>('zoom');
  
  // Zoom State
  const [zoomLevel, setZoomLevel] = useState(0);
  
  // Starlight State
  const [lightProgress, setLightProgress] = useState(0);
  
  // Dating State
  const [halfLives, setHalfLives] = useState(0);

  const TABS: SimulatorTab[] = [
    { id: 'zoom', label: isRtl ? 'זום-אאוט קוסמי' : 'Cosmic Zoom-Out', icon: Clock },
    { id: 'starlight', label: isRtl ? 'אור כוכבים כראיה' : 'Starlight Evidence', icon: Telescope },
    { id: 'dating', label: isRtl ? 'תיארוך רדיומטרי' : 'Radiometric Dating', icon: Zap },
  ];

  const ZOOM_STAGES = [
    {
      scaleMax: 10000,
      label: isRtl ? '10,000 שנה' : '10,000 Years',
      title: isRtl ? 'היסטוריה אנושית קרובה' : 'Recent Human History',
      desc: isRtl ? 'בציר זמן של 10,000 שנה, 6,000 השנים של התנ"ך תופסות יותר מחצי מההיסטוריה. זה נראה הגיוני לאדם הקדמון שלא הכיר את העבר הרחוק.' : 'On a 10,000-year scale, the 6,000 biblical years take up more than half of history.',
      color: 'bg-amber-500',
      events: [
        { years: 6000, label: isRtl ? 'בריאת העולם (מקרא)' : 'Biblical Creation', pos: 'top' },
        { years: 10000, label: isRtl ? 'המהפכה החקלאית' : 'Agriculture', pos: 'bottom' }
      ]
    },
    {
      scaleMax: 300000,
      label: isRtl ? '300,000 שנה' : '300,000 Years',
      title: isRtl ? 'הופעת האדם' : 'Dawn of Humanity',
      desc: isRtl ? 'כשאנחנו מתרחקים ל-300,000 שנה, אנחנו רואים את הופעת ההומו סאפיינס. פתאום, כל ההיסטוריה המקראית נדחסת לקצה הימני של הציר, כמעט בלתי נראית.' : 'Zooming out to 300,000 years, we see the emergence of Homo sapiens. Suddenly, all biblical history is crushed against the right edge.',
      color: 'bg-emerald-500',
      events: [
        { years: 6000, label: isRtl ? 'בריאת העולם' : 'Creation', pos: 'top' },
        { years: 300000, label: isRtl ? 'הומו סאפיינס' : 'Homo Sapiens', pos: 'bottom' }
      ]
    },
    {
      scaleMax: 65000000,
      label: isRtl ? '65 מיליון שנה' : '65 Million Years',
      title: isRtl ? 'עידן הדינוזאורים' : 'Age of Dinosaurs',
      desc: isRtl ? 'בזום-אאוט ל-65 מיליון שנה, ההיסטוריה האנושית כולה נעלמת לתוך פיקסל אחד. הדינוזאורים שלטו בכדור הארץ עשרות מיליוני שנים לפנינו.' : 'At 65 million years, all human history vanishes into a single pixel. Dinosaurs ruled Earth for tens of millions of years before us.',
      color: 'bg-red-500',
      events: [
        { years: 300000, label: isRtl ? 'האדם הראשון' : 'First Humans', pos: 'top' },
        { years: 65000000, label: isRtl ? 'הכחדת הדינוזאורים' : 'Dino Extinction', pos: 'bottom' }
      ]
    },
    {
      scaleMax: 4500000000,
      label: isRtl ? '4.5 מיליארד שנה' : '4.5 Billion Years',
      title: isRtl ? 'היווצרות כדור הארץ' : 'Earth Formation',
      desc: isRtl ? 'כדור הארץ נוצר לפני 4.5 מיליארד שנים. חיים פשוטים התחילו זמן קצר לאחר מכן. התנ"ך מפספס 99.9999% מההיסטוריה של כוכב הלכת שלנו.' : 'Earth formed 4.5 billion years ago. The Bible misses 99.9999% of our planet\'s history.',
      color: 'bg-blue-500',
      events: [
        { years: 65000000, label: isRtl ? 'דינוזאורים' : 'Dinosaurs', pos: 'top' },
        { years: 4500000000, label: isRtl ? 'כדור הארץ נוצר' : 'Earth Forms', pos: 'bottom' }
      ]
    },
    {
      scaleMax: 13800000000,
      label: isRtl ? '13.8 מיליארד שנה' : '13.8 Billion Years',
      title: isRtl ? 'המפץ הגדול' : 'The Big Bang',
      desc: isRtl ? 'התמונה המלאה. היקום קיים 13.8 מיליארד שנה. לטעון שהכל נברא לפני 6,000 שנה זה כמו לטעון שהמרחק מתל אביב לניו יורק הוא 4 מטרים.' : 'The full picture. The universe is 13.8B years old. Claiming it was all created 6,000 years ago is like claiming the distance from NY to London is 4 meters.',
      color: 'bg-purple-500',
      events: [
        { years: 4500000000, label: isRtl ? 'כדור הארץ' : 'Earth', pos: 'top' },
        { years: 13800000000, label: isRtl ? 'המפץ הגדול' : 'Big Bang', pos: 'bottom' }
      ]
    }
  ];

  const currentZoom = ZOOM_STAGES[zoomLevel];

  // Auto-animate starlight
  useEffect(() => {
    if (activeTab === 'starlight') {
      const interval = setInterval(() => {
        setLightProgress(p => (p >= 100 ? 0 : p + 0.5));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-[#050505] text-white flex flex-col font-sans selection:bg-purple-500/30"
    >
      {/* Header */}
      <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#0a0a0a] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center border border-purple-500/50">
            <Clock className="text-purple-400" size={18} />
          </div>
          <h2 className="text-xl font-bold font-mono tracking-widest uppercase text-gray-100">
            {isRtl ? 'סימולטור גיל היקום' : 'DEEP TIME SIMULATOR'}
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
            className={`flex-1 py-4 flex items-center justify-center gap-2 transition-colors relative ${activeTab === tab.id ? 'text-purple-400 bg-purple-500/5' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
          >
            <tab.icon size={16} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div layoutId="activeDeepTimeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#10051a] via-[#050505] to-[#000]">
        <div className="max-w-6xl mx-auto">
          
          {/* ================= ZOOM TAB ================= */}
          {activeTab === 'zoom' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
              
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-purple-400 flex items-center gap-2">
                  <Search size={24} /> {isRtl ? 'זום-אאוט קוסמי' : 'Cosmic Zoom-Out'}
                </h3>
              </div>
              
              {/* Main Visualizer - Horizontal Timeline */}
              <div className="relative w-full h-[300px] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex items-center px-12">
                {/* Background Grid */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:24px_24px]" />
                
                {/* Main Axis */}
                <div className="relative w-full h-3 bg-gray-800 rounded-full z-10">
                  
                  {/* Bible Highlight (6000 years) */}
                  <motion.div 
                    className="absolute right-0 top-0 bottom-0 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)]"
                    animate={{ width: `${Math.max(0.2, (6000 / currentZoom.scaleMax) * 100)}%` }}
                    transition={{ duration: 0.8, type: 'spring' }}
                  />

                  {/* Present Marker */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 flex flex-col items-center">
                    <div className="w-5 h-5 bg-white rounded-full border-4 border-black z-20 shadow-[0_0_15px_white]" />
                    <div className="absolute top-6 text-sm font-bold text-white bg-black/80 px-2 py-1 rounded border border-white/20">{isRtl ? 'היום' : 'Present'}</div>
                  </div>

                  {/* Dynamic Events */}
                  <AnimatePresence mode="popLayout">
                    {currentZoom.events.map((event, i) => {
                      const rightPercent = (event.years / currentZoom.scaleMax) * 100;
                      return (
                        <motion.div
                          key={event.label + zoomLevel}
                          initial={{ opacity: 0, scale: 0.5, y: event.pos === 'top' ? 20 : -20 }}
                          animate={{ opacity: 1, scale: 1, right: `${rightPercent}%`, y: 0 }}
                          exit={{ opacity: 0, scale: 0.5 }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="absolute top-1/2 -translate-y-1/2 translate-x-1/2 flex flex-col items-center z-10"
                        >
                          <div className={`w-4 h-4 ${currentZoom.color} rounded-full border-4 border-black shadow-[0_0_10px_currentColor]`} />
                          
                          {/* Connecting Line */}
                          <div className={`absolute ${event.pos === 'top' ? 'bottom-4 h-8' : 'top-4 h-8'} w-0.5 ${currentZoom.color.replace('bg-', 'bg-')}`} />

                          {/* Label Box */}
                          <div className={`absolute ${event.pos === 'top' ? 'bottom-12' : 'top-12'} whitespace-nowrap bg-black/90 px-4 py-2 rounded-xl border border-white/10 shadow-xl flex flex-col items-center`}>
                            <span className={`text-sm font-bold ${currentZoom.color.replace('bg-', 'text-')}`}>{event.label}</span>
                            <span className="text-xs text-gray-400 font-mono mt-1">
                              {event.years >= 1000000000 
                                ? `${(event.years / 1000000000).toFixed(1)} ${isRtl ? 'מיליארד' : 'Billion'}` 
                                : event.years >= 1000000 
                                  ? `${(event.years / 1000000).toFixed(1)} ${isRtl ? 'מיליון' : 'Million'}`
                                  : event.years.toLocaleString()} {isRtl ? 'שנים' : 'Yrs'}
                            </span>
                          </div>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                </div>

                {/* Bible Indicator Text when too small */}
                {currentZoom.scaleMax >= 65000000 && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute right-12 top-8 text-xs text-amber-500/80 font-mono bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20"
                  >
                    {isRtl ? '* 6,000 שנות המקרא קטנות מפיקסל אחד בקנה מידה זה' : '* 6,000 biblical years are smaller than a pixel at this scale'}
                  </motion.div>
                )}
              </div>

              {/* Slider / Controls */}
              <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5 max-w-3xl mx-auto w-full">
                <div className="flex justify-between mb-2">
                  {ZOOM_STAGES.map((s, i) => (
                    <button 
                      key={i}
                      onClick={() => setZoomLevel(i)}
                      className={`w-4 h-4 rounded-full transition-all ${zoomLevel === i ? s.color + ' scale-150 shadow-[0_0_10px_currentColor]' : 'bg-gray-700 hover:bg-gray-500'}`}
                      title={s.label}
                    />
                  ))}
                </div>
                <div className="relative w-full h-1 bg-gray-800 rounded-full mt-4">
                  <motion.div 
                    className={`absolute top-0 left-0 h-full rounded-full ${currentZoom.color}`}
                    animate={{ width: `${(zoomLevel / (ZOOM_STAGES.length - 1)) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-4 text-xs font-mono text-gray-400">
                  {ZOOM_STAGES.map((s, i) => (
                    <span key={i} className={`transition-colors ${zoomLevel === i ? 'text-white font-bold' : ''}`}>{s.label}</span>
                  ))}
                </div>
              </div>

              {/* Explanations Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                  <h4 className={`font-bold mb-3 uppercase tracking-wider text-xl ${currentZoom.color.replace('bg-', 'text-')}`}>
                    {currentZoom.title}
                  </h4>
                  <p className="text-sm text-gray-300 font-serif leading-relaxed">
                    {currentZoom.desc}
                  </p>
                </div>

                <div className="bg-purple-950/20 border border-purple-500/20 rounded-xl p-6 flex flex-col justify-center">
                  <h4 className="font-bold text-purple-300 mb-3 text-lg flex items-center gap-2">
                    <Clock size={20} />
                    {isRtl ? 'לוח השנה הקוסמי' : 'The Cosmic Calendar'}
                  </h4>
                  <p className="text-sm text-gray-300 font-serif leading-relaxed mb-4">
                    {isRtl 
                      ? 'אם נדחס את כל 13.8 מיליארד השנים של היקום לשנה קלנדרית אחת (1 בינואר עד 31 בדצמבר):' 
                      : 'If we compress all 13.8 billion years of the universe into a single calendar year:'}
                  </p>
                  <ul className="space-y-2 text-xs font-mono text-gray-400">
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>{isRtl ? 'המפץ הגדול' : 'Big Bang'}</span> <span className="text-purple-400">1 Jan, 00:00</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>{isRtl ? 'כדור הארץ' : 'Earth Forms'}</span> <span className="text-blue-400">2 Sep</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>{isRtl ? 'הכחדת דינוזאורים' : 'Dino Extinction'}</span> <span className="text-red-400">30 Dec, 06:24</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>{isRtl ? 'הומו סאפיינס' : 'Homo Sapiens'}</span> <span className="text-emerald-400">31 Dec, 23:48</span></li>
                    <li className="flex justify-between font-bold text-amber-400 mt-2 pt-1"><span>{isRtl ? 'בריאת העולם (מקרא)' : 'Biblical Creation'}</span> <span>31 Dec, 23:59:46</span></li>
                  </ul>
                  <div className="mt-3 text-xs text-amber-500/80 italic text-center">
                    {isRtl ? '* רק 14 שניות לפני חצות!' : '* Just 14 seconds before midnight!'}
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* ================= STARLIGHT TAB ================= */}
          {activeTab === 'starlight' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-blue-400 flex items-center gap-2">
                    <Telescope size={24} /> {isRtl ? 'אור כוכבים כראיה' : 'Starlight as Evidence'}
                  </h3>
                </div>

                <div className="relative h-[450px] bg-[#05050a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center p-4">
                  {/* Concentric Circles */}
                  <div className="absolute w-[800px] h-[800px] rounded-full border border-white/5 border-dashed" /> {/* 13.4B */}
                  <div className="absolute w-[500px] h-[500px] rounded-full border border-white/10 border-dashed" /> {/* 2.5M */}
                  <div className="absolute w-[200px] h-[200px] rounded-full border border-white/20 border-dashed" /> {/* 100K */}
                  
                  {/* 6000 Year Limit Circle - Highlighted */}
                  <div className="absolute w-[40px] h-[40px] rounded-full border-2 border-red-500 bg-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.4)] z-10 flex items-center justify-center">
                     <div className="w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_blue]" /> {/* Earth */}
                  </div>

                  {/* Labels & Markers */}
                  <div className="absolute top-1/2 left-1/2 -translate-y-[40px] translate-x-4 text-[10px] text-blue-400 font-bold z-20">{isRtl ? 'כדור הארץ' : 'Earth'}</div>
                  
                  <div className="absolute top-1/2 left-1/2 translate-y-[20px] -translate-x-[40px] text-[10px] text-red-400 font-bold whitespace-nowrap z-20">
                    ← {isRtl ? 'גבול 6,000 שנות אור' : '6,000 LY Limit'}
                  </div>

                  {/* Milky Way Edge */}
                  <div className="absolute top-1/2 left-1/2 -translate-y-[80px] -translate-x-[100px] flex flex-col items-center gap-1">
                     <div className="w-2 h-2 bg-purple-400 rounded-full" />
                     <div className="text-[10px] text-purple-300 font-mono bg-black/80 px-2 py-0.5 rounded border border-purple-500/30 whitespace-nowrap">{isRtl ? 'קצה שביל החלב (100K)' : 'Milky Way Edge (100K)'}</div>
                  </div>

                  {/* Andromeda */}
                  <div className="absolute top-1/2 left-1/2 translate-y-[80px] -translate-x-[250px] flex flex-col items-center gap-1">
                     <div className="w-3 h-3 bg-orange-400 rounded-full shadow-[0_0_10px_orange]" />
                     <div className="text-[10px] text-orange-300 font-mono bg-black/80 px-2 py-0.5 rounded border border-orange-500/30 whitespace-nowrap">{isRtl ? 'אנדרומדה (2.5M)' : 'Andromeda (2.5M)'}</div>
                  </div>

                  {/* Furthest Galaxy */}
                  <div className="absolute top-1/2 left-1/2 -translate-y-[120px] -translate-x-[350px] flex flex-col items-center gap-1">
                     <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_10px_emerald]" />
                     <div className="text-[10px] text-emerald-300 font-mono bg-black/80 px-2 py-0.5 rounded border border-emerald-500/30 whitespace-nowrap">{isRtl ? 'גלקסיית GN-z11 (13.4B)' : 'GN-z11 (13.4B)'}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                    {isRtl ? 'מהירות האור לא משקרת' : 'The Speed of Light Does Not Lie'}
                  </h4>
                  <div className="space-y-4 text-sm text-gray-300 font-serif">
                    <p>
                      {isRtl 
                        ? 'שנת אור היא המרחק שאור עובר בשנה אחת. גלקסיית אנדרומדה (שאפשר לראות בעין בלתי מזוינת) נמצאת במרחק של 2.5 מיליון שנות אור מאיתנו. המשמעות היא שלוקח לאור בדיוק 2.5 מיליון שנים להגיע אלינו, ולכן האור שאנחנו רואים היום יצא לדרכו לפני 2.5 מיליון שנים.' 
                        : 'A light-year is the distance light travels in one year. The Andromeda Galaxy (visible to the naked eye) is 2.5 million light-years away. This means it takes light exactly 2.5 million years to reach us, so the light we see today started its journey 2.5 million years ago.'}
                    </p>
                    <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-500/20 text-xs">
                      <strong className="text-blue-400 block mb-1">{isRtl ? 'כמה זמן ייקח לנו להגיע לשם?' : 'How long to get there?'}</strong>
                      {isRtl 
                        ? 'החללית המהירה ביותר שיצר האדם (Parker Solar Probe) טסה במהירות של כ-700,000 קמ"ש. במהירות הזו, ייקח לה בערך 3.8 מיליארד שנים להגיע לאנדרומדה!' 
                        : 'The fastest human-made spacecraft (Parker Solar Probe) travels at ~700,000 km/h. At this speed, it would take about 3.8 billion years to reach Andromeda!'}
                    </div>
                    <p>
                      {isRtl 
                        ? 'אם היקום היה קיים רק 6,000 שנה, האור מאנדרומדה עדיין לא היה מספיק להגיע אלינו. למעשה, היינו יכולים לראות רק כוכבים שנמצאים ברדיוס של 6,000 שנות אור (שבריר קטן מתוך שביל החלב שלנו). שאר השמיים היו חשוכים לחלוטין.' 
                        : 'If the universe were only 6,000 years old, the light from Andromeda would not have had time to reach us yet. In fact, we would only be able to see stars within a 6,000 light-year radius (a tiny fraction of our Milky Way). The rest of the sky would be completely dark.'}
                    </p>
                  </div>
                </div>

                <div className="bg-red-950/20 border border-red-500/20 rounded-xl p-5 flex gap-4 items-start">
                  <AlertTriangle className="text-red-400 shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-red-400 mb-1 text-sm">{isRtl ? 'התירוץ הדתי: "אור נברא בתנועה"' : 'The Religious Excuse: "Light Created in Transit"'}</h4>
                    <p className="text-xs text-gray-300 font-serif leading-relaxed">
                      {isRtl 
                        ? 'מחזירים בתשובה טוענים שאלוהים ברא את האור "כבר בדרך" לכדור הארץ. אבל זה יוצר בעיה תיאולוגית אדירה: אנחנו רואים כוכבים מתפוצצים (סופרנובות) במרחק מיליוני שנות אור. אם האור נברא בדרך, זה אומר שהכוכב מעולם לא היה קיים ומעולם לא התפוצץ! אלוהים בעצם יצר "סרט וידאו" מזויף של היסטוריה שלא קרתה מעולם רק כדי לרמות אותנו. האם אלוהים הוא רמאי?' 
                        : 'Apologists claim God created the light "already in transit" to Earth. But this creates a massive theological problem: we see stars exploding (supernovae) millions of light-years away. If the light was created in transit, it means the star never existed and never exploded! God essentially created a fake "video" of a history that never happened just to trick us. Is God a deceiver?'}
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* ================= DATING TAB ================= */}
          {activeTab === 'dating' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
                    <Zap size={24} /> {isRtl ? 'תיארוך רדיומטרי' : 'Radiometric Dating'}
                  </h3>
                </div>

                <div className="relative h-[450px] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col p-8">
                  
                  <div className="text-center mb-6">
                    <div className="text-sm text-gray-400 uppercase tracking-wider mb-2">{isRtl ? 'דעיכת אורניום-238 לעופרת-206' : 'Uranium-238 decay to Lead-206'}</div>
                    <div className="text-xs text-gray-500">{isRtl ? 'זמן מחצית חיים: 4.5 מיליארד שנה' : 'Half-life: 4.5 Billion Years'}</div>
                  </div>

                  {/* Visualizer */}
                  <div className="flex-1 flex items-end justify-center gap-8 pb-8">
                    
                    {/* Parent Isotope (Uranium) */}
                    <div className="flex flex-col items-center w-24">
                      <div className="text-emerald-400 font-bold mb-2 font-mono">{(100 / Math.pow(2, halfLives)).toFixed(1)}%</div>
                      <motion.div 
                        className="w-full bg-emerald-500 rounded-t-lg shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                        animate={{ height: `${100 / Math.pow(2, halfLives)}%` }}
                        transition={{ duration: 0.5 }}
                        style={{ minHeight: '4px' }}
                      />
                      <div className="mt-4 text-xs font-bold text-gray-300">{isRtl ? 'אורניום' : 'Uranium'}</div>
                      <div className="text-[10px] text-gray-500">(Parent)</div>
                    </div>

                    {/* Daughter Isotope (Lead) */}
                    <div className="flex flex-col items-center w-24">
                      <div className="text-gray-400 font-bold mb-2 font-mono">{(100 - (100 / Math.pow(2, halfLives))).toFixed(1)}%</div>
                      <motion.div 
                        className="w-full bg-gray-600 rounded-t-lg"
                        animate={{ height: `${100 - (100 / Math.pow(2, halfLives))}%` }}
                        transition={{ duration: 0.5 }}
                        style={{ minHeight: '4px' }}
                      />
                      <div className="mt-4 text-xs font-bold text-gray-300">{isRtl ? 'עופרת' : 'Lead'}</div>
                      <div className="text-[10px] text-gray-500">(Daughter)</div>
                    </div>

                  </div>

                  {/* Slider */}
                  <div className="bg-gray-900 p-4 rounded-xl border border-white/5">
                    <label className="flex justify-between text-xs font-mono text-gray-400 uppercase mb-4">
                      <span>{isRtl ? 'זמן יצירת הסלע (0)' : 'Rock Formation (0)'}</span>
                      <span className="text-emerald-400 font-bold">{isRtl ? '4.5 מיליארד שנה' : '4.5 Billion Years'}</span>
                    </label>
                    <input 
                      type="range" min="0" max="1" step="0.01" value={halfLives} 
                      onChange={(e) => setHalfLives(parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                  </div>

                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                    {isRtl ? 'איך השעון עובד?' : 'How the Clock Works'}
                  </h4>
                  <div className="space-y-4 text-sm text-gray-300 font-serif">
                    <p>
                      {isRtl 
                        ? 'יסודות רדיואקטיביים (כמו אורניום) הם לא יציבים. הם דועכים והופכים ליסודות אחרים (כמו עופרת) בקצב קבוע ומדויק לחלוטין, שנקרא "זמן מחצית חיים". קצב זה לא מושפע מחום, לחץ, או כימיקלים - הוא חוק פיזיקלי בסיסי.' 
                        : 'Radioactive elements (like Uranium) are unstable. They decay into other elements (like Lead) at a completely constant and precise rate, called a "half-life". This rate is unaffected by heat, pressure, or chemicals - it is a fundamental law of physics.'}
                    </p>
                    <p>
                      {isRtl 
                        ? 'כאשר לבה מתקררת והופכת לסלע, היא נועלת בתוכה אורניום, אך דוחה עופרת. לכן, סלע חדש מכיל 100% אורניום ו-0% עופרת. על ידי מדידת היחס בין האורניום שנשאר לעופרת שהצטברה, מדענים יכולים לחשב בדיוק מתי הסלע נוצר.' 
                        : 'When lava cools into rock, it locks in Uranium but rejects Lead. Therefore, a new rock contains 100% Uranium and 0% Lead. By measuring the ratio of remaining Uranium to accumulated Lead, scientists can calculate exactly when the rock formed.'}
                    </p>
                  </div>
                </div>

                <div className="bg-[#0a0a0a] border border-white/5 p-5 rounded-lg">
                  <h5 className="text-sm font-bold text-emerald-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Search size={16} /> {isRtl ? 'הממצאים בשטח ומגבלות פחמן-14' : 'Findings & Carbon-14 Limits'}
                  </h5>
                  <ul className="space-y-3 text-sm text-gray-400 font-serif">
                    <li className="flex gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>{isRtl ? 'סלעים בכדור הארץ תוארכו לגיל של עד 4.4 מיליארד שנה באמצעות שיטות כמו אורניום-עופרת.' : 'Earth rocks have been dated up to 4.4 billion years old using methods like Uranium-Lead.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>{isRtl ? 'מטאוריטים שנפלו מהחלל מתוארכים בעקביות ל-4.56 מיליארד שנה.' : 'Meteorites fallen from space consistently date to 4.56 billion years.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>
                        <strong className="text-white">{isRtl ? 'ההבדל מפחמן-14: ' : 'The difference from Carbon-14: '}</strong>
                        {isRtl 
                          ? 'פחמן-14 משמש לתיארוך חומרים אורגניים (עצמות, עץ) ויש לו זמן מחצית חיים קצר של 5,730 שנה. לכן הוא יעיל רק לתיארוך של עד כ-50,000 שנה אחורה. כדי לתארך סלעים בני מיליוני או מיליארדי שנים, מדענים משתמשים ביסודות עם זמן מחצית חיים ארוך בהרבה (כמו אורניום, אשלגן-ארגון, או רובידיום-סטרונציום).' 
                          : 'Carbon-14 is used to date organic materials (bones, wood) and has a short half-life of 5,730 years. Therefore, it is only effective for dating up to ~50,000 years ago. To date rocks millions or billions of years old, scientists use elements with much longer half-lives (like Uranium, Potassium-Argon, or Rubidium-Strontium).'}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-5 mt-6">
                  <h4 className="font-bold text-emerald-400 mb-2 text-sm">{isRtl ? 'הטעות הנפוצה: "פחמן 14 לא מדויק"' : 'Common Fallacy: "Carbon-14 is inaccurate"'}</h4>
                  <p className="text-xs text-gray-300 font-serif leading-relaxed mb-2">
                    {isRtl 
                      ? 'מחזירים בתשובה טוענים שאי אפשר לתארך סלעים בני מיליוני שנים כי "פחמן 14 נעלם אחרי 50,000 שנה". הם צודקים בעובדה, אבל טועים במסקנה!' 
                      : 'Apologists claim we can\'t date rocks millions of years old because "Carbon-14 disappears after 50,000 years". They are right about the fact, but wrong about the conclusion!'}
                  </p>
                  <p className="text-xs text-gray-300 font-serif leading-relaxed">
                    {isRtl 
                      ? 'מדענים לא משתמשים בפחמן 14 כדי לתארך דינוזאורים או את כדור הארץ. פחמן 14 משמש רק לשרידים אורגניים צעירים (כמו מגילות ים המלח). כדי לתארך סלעים עתיקים, משתמשים ביסודות אחרים לגמרי (כמו אורניום-עופרת או אשלגן-ארגון) שיש להם זמן מחצית חיים של מיליארדי שנים. זה כמו להשתמש בסרגל כדי למדוד שולחן, וב-GPS כדי למדוד מרחק בין ערים. לכל טווח יש את הכלי המדויק שלו.' 
                      : 'Scientists do not use Carbon-14 to date dinosaurs or the Earth. Carbon-14 is only used for young organic remains. To date ancient rocks, completely different elements are used (like Uranium-Lead) which have half-lives of billions of years. It\'s like using a ruler to measure a table, and GPS to measure the distance between cities. Each range has its precise tool.'}
                  </p>
                </div>
              </div>

            </motion.div>
          )}

        </div>
      </div>
    </motion.div>
  );
};

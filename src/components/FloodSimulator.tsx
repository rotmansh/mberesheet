import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Droplets, Thermometer, Wind, Map as MapIcon, Ship, AlertTriangle, Info, Skull, Waves, Zap, Globe, CloudRain, Activity, ArrowRight } from 'lucide-react';

interface SimulatorTab {
  id: 'physics' | 'logistics' | 'migration';
  label: string;
  icon: React.ElementType;
}

export const FloodSimulator = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => {
  const [activeTab, setActiveTab] = useState<'physics' | 'logistics' | 'migration'>('physics');
  
  // Physics State
  const [waterLevel, setWaterLevel] = useState(0); // 0 to 100% (Everest)
  
  // Logistics State
  const [animalMultiplier, setAnimalMultiplier] = useState(1); // 1 to 10
  
  // Migration State
  const [selectedAnimalId, setSelectedAnimalId] = useState('koala');

  const TABS: SimulatorTab[] = [
    { id: 'physics', label: isRtl ? 'פיזיקה גלובלית' : 'Global Physics', icon: Globe },
    { id: 'logistics', label: isRtl ? 'לוגיסטיקה וביולוגיה' : 'Ark Logistics', icon: Ship },
    { id: 'migration', label: isRtl ? 'אתגר הנדידה' : 'Migration Challenge', icon: MapIcon },
  ];

  // --- PHYSICS CALCULATIONS ---
  const rainRate = (waterLevel / 100) * 9.2; // m/hr (to reach 8848m in 40 days)
  const tempIncrease = (waterLevel / 100) * 6000; // degrees C (Latent heat of condensation)
  const pressure = 1 + (waterLevel / 100) * 884; // atm (1 atm per ~10m of water)
  const waterVolumeBillionKm3 = (waterLevel / 100) * 4.5; // Earth surface * 8.8km
  const isStormy = waterLevel > 20;
  const isHypercane = waterLevel > 60;

  // --- LOGISTICS CALCULATIONS ---
  const baseAnimals = 16000; // Creationist minimum "kinds" estimate
  const actualAnimals = baseAnimals * Math.pow(animalMultiplier, 1.5); // Scale up towards actual species
  
  // Daily needs per animal (averages)
  const foodPerDayKg = 2.5;
  const waterPerDayLiters = 5;
  const wastePerDayKg = 3;
  const methanePerDayLiters = 15; // Ruminants produce a lot

  const totalFoodTons = (actualAnimals * foodPerDayKg * 365) / 1000;
  const totalWaterTons = (actualAnimals * waterPerDayLiters * 365) / 1000;
  const dailyWasteTons = (actualAnimals * wastePerDayKg) / 1000;
  const dailyMethaneM3 = (actualAnimals * methanePerDayLiters) / 1000;

  const arkVolumeM3 = 40000; // Approx volume of biblical ark
  const volumeUsedPercent = ((actualAnimals * 1.5) / arkVolumeM3) * 100; // Assume 1.5m3 per animal + cage avg

  // --- MIGRATION DATA ---
  const MIGRATION_ANIMALS = [
    { 
      id: 'koala', 
      name: isRtl ? 'קואלה' : 'Koala', 
      dest: isRtl ? 'אוסטרליה' : 'Australia', 
      distance: 12000, 
      speed: 0.3, 
      obstacles: isRtl ? 'האוקיינוס ההודי, מדבריות' : 'Indian Ocean, Deserts', 
      icon: '🐨',
      x: '85%', y: '75%',
      desc: isRtl ? 'אוכלת רק אקליפטוס. איך שרדה מסע של אלפי קילומטרים ללא מזון מתאים?' : 'Eats only eucalyptus. How did it survive a multi-thousand km journey without its specific food source?'
    },
    { 
      id: 'sloth', 
      name: isRtl ? 'עצלן' : 'Sloth', 
      dest: isRtl ? 'דרום אמריקה' : 'South America', 
      distance: 14000, 
      speed: 0.15, 
      obstacles: isRtl ? 'האוקיינוס האטלנטי' : 'Atlantic Ocean', 
      icon: '🦥',
      x: '25%', y: '65%',
      desc: isRtl ? 'החיה האיטית בעולם. מסע לדרום אמריקה היה לוקח לה מאות שנים, תוך חציית אוקיינוס.' : 'The slowest mammal. A journey to South America would take centuries, requiring an ocean crossing.'
    },
    { 
      id: 'lemur', 
      name: isRtl ? 'למור' : 'Lemur', 
      dest: isRtl ? 'מדגסקר' : 'Madagascar', 
      distance: 6000, 
      speed: 1.5, 
      obstacles: isRtl ? 'תעלת מוזמביק' : 'Mozambique Channel', 
      icon: '🐒',
      x: '62%', y: '70%',
      desc: isRtl ? 'נמצאים אך ורק במדגסקר. אין שום מאובן שלהם בשום מקום אחר לאורך מסלול הנדידה.' : 'Found exclusively in Madagascar. Zero fossil evidence exists anywhere along their supposed migration route.'
    },
    { 
      id: 'penguin', 
      name: isRtl ? 'פינגווין קיסרי' : 'Emperor Penguin', 
      dest: isRtl ? 'אנטארקטיקה' : 'Antarctica', 
      distance: 13000, 
      speed: 2.0, 
      obstacles: isRtl ? 'מדבריות חמים, מים טרופיים' : 'Hot Deserts, Tropical Waters', 
      icon: '🐧',
      x: '50%', y: '90%',
      desc: isRtl ? 'מותאמים לקור קיצוני. מסע רגלי דרך המזרח התיכון ואפריקה היה הורג אותם ממכת חום.' : 'Adapted for extreme cold. Walking through the Middle East and Africa would be instantly fatal due to heatstroke.'
    },
  ];

  const selectedAnimal = MIGRATION_ANIMALS.find(a => a.id === selectedAnimalId) || MIGRATION_ANIMALS[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-[#050505] text-white flex flex-col font-sans selection:bg-blue-500/30"
    >
      {/* Header */}
      <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#0a0a0a] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center border border-blue-500/50">
            <Waves className="text-blue-400" size={18} />
          </div>
          <h2 className="text-xl font-bold font-mono tracking-widest uppercase text-gray-100">
            {isRtl ? 'סימולטור המבול' : 'FLOOD SIMULATOR'}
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
            className={`flex-1 py-4 flex items-center justify-center gap-2 transition-colors relative ${activeTab === tab.id ? 'text-blue-400 bg-blue-500/5' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
          >
            <tab.icon size={16} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div layoutId="activeSimTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#111] via-[#050505] to-[#000]">
        <div className="max-w-6xl mx-auto">
          
          {/* ================= PHYSICS TAB ================= */}
          {activeTab === 'physics' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              {/* Left Column: Interactive Visual */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-blue-400 flex items-center gap-2">
                    <Globe size={24} /> {isRtl ? 'עליית מפלס הים' : 'Sea Level Rise'}
                  </h3>
                  <div className="text-right">
                    <div className="text-3xl font-mono font-black text-white">{Math.round((waterLevel / 100) * 8848).toLocaleString()}m</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest">{isRtl ? 'גובה נוכחי' : 'Current Elevation'}</div>
                  </div>
                </div>
                
                {/* Main Visualizer */}
                <div className="relative h-[400px] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                  {/* Background Mountains */}
                  <motion.div 
                    style={{ scale: 1 - (waterLevel / 300) }}
                    className="absolute bottom-0 left-0 right-0 h-full bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-bottom opacity-40 transition-transform duration-700" 
                  />
                  
                  {/* Storm Effects */}
                  {isStormy && (
                    <motion.div 
                      animate={{ opacity: [0, 0.1, 0] }}
                      transition={{ duration: 0.1, repeat: Infinity, repeatDelay: Math.random() * 3 }}
                      className="absolute inset-0 bg-white z-20 pointer-events-none"
                    />
                  )}
                  {isHypercane && (
                    <div className="absolute inset-0 z-20 pointer-events-none">
                      <Zap className="absolute top-10 left-1/4 text-yellow-400 animate-pulse" size={64} />
                      <Zap className="absolute bottom-32 right-1/4 text-blue-400 animate-pulse" size={48} />
                    </div>
                  )}

                  {/* Water Layer */}
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 z-30 overflow-hidden border-t border-blue-400/50"
                    style={{ height: `${waterLevel}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-500/80 via-blue-800/90 to-blue-950 backdrop-blur-sm" />
                    
                    {/* Surface Waves */}
                    <div className="absolute -top-12 left-0 right-0 h-24 flex justify-around opacity-40">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <motion.div key={i} animate={{ y: [0, -20, 0], x: [-10, 10, -10] }} transition={{ duration: 1.5 + Math.random(), repeat: Infinity, delay: i * 0.2 }}>
                          <Waves size={80} className="text-blue-200" />
                        </motion.div>
                      ))}
                    </div>

                    {/* The Ark */}
                    <motion.div 
                      animate={isHypercane ? { rotate: [0, 30, -30, 0], y: [0, -40, 0] } : isStormy ? { rotate: [0, 10, -10, 0], y: [0, -10, 0] } : { y: [0, -5, 0] }}
                      transition={{ duration: isHypercane ? 1 : 2, repeat: Infinity }}
                      className="absolute -top-16 left-1/2 -translate-x-1/2 z-50"
                    >
                      <Ship size={64} className={`${isHypercane ? 'text-red-500' : 'text-orange-400'} drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]`} />
                    </motion.div>
                  </motion.div>

                  {/* Extinction Alert */}
                  <AnimatePresence>
                    {waterLevel > 15 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                        className="absolute bottom-6 left-6 z-40 bg-black/60 p-3 rounded-lg backdrop-blur-md border border-red-500/30 flex items-center gap-3"
                      >
                        <Skull className="text-red-500 animate-pulse" size={24} />
                        <div>
                          <div className="text-xs font-bold text-red-400 uppercase">{isRtl ? 'הכחדה ימית' : 'Marine Extinction'}</div>
                          <div className="text-[10px] text-gray-400">{isRtl ? 'הלם מליחות ולחץ' : 'Salinity & Pressure Shock'}</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Slider */}
                <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                  <label className="flex justify-between text-xs font-mono text-gray-400 uppercase mb-4">
                    <span>{isRtl ? 'היום ה-1 (0 מטר)' : 'Day 1 (0m)'}</span>
                    <span className="text-blue-400 font-bold">{isRtl ? 'היום ה-40 (8,848 מטר)' : 'Day 40 (8,848m)'}</span>
                  </label>
                  <input 
                    type="range" min="0" max="100" value={waterLevel} 
                    onChange={(e) => setWaterLevel(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500 shadow-inner"
                  />
                </div>
              </div>

              {/* Right Column: Data & Explanations */}
              <div className="space-y-6">
                {/* Biblical Verse */}
                <div className="bg-blue-950/30 border-l-4 border-blue-500 p-5 rounded-r-lg italic text-gray-300 text-sm shadow-lg">
                  {isRtl ? (
                    <>
                      "בַּיּוֹם הַזֶּה נִבְקְעוּ כָּל-מַעְיְנֹת תְּהוֹם רַבָּה, וַאֲרֻבֹּת הַשָּׁמַיִם נִפְתָּחוּ. וַיְהִי הַגֶּשֶׁם עַל-הָאָרֶץ, אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה."
                      <span className="text-blue-400 font-bold not-italic text-xs mt-3 block">- בראשית ז', י"א-י"ב</span>
                    </>
                  ) : (
                    <>
                      "On that day all the springs of the great deep burst forth, and the floodgates of the heavens were opened. And rain fell on the earth forty days and forty nights."
                      <span className="text-blue-400 font-bold not-italic text-xs mt-3 block">- Genesis 7:11-12</span>
                    </>
                  )}
                </div>

                {/* Live Telemetry Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <StatCard 
                    icon={CloudRain} label={isRtl ? 'קצב גשם' : 'Rain Rate'} 
                    value={`${rainRate.toFixed(1)} m/h`} 
                    desc={isRtl ? 'גשם רגיל: 0.01 מ/ש' : 'Normal heavy rain: 0.01 m/h'}
                    alert={rainRate > 0.5}
                  />
                  <StatCard 
                    icon={Thermometer} label={isRtl ? 'טמפרטורת אוויר' : 'Air Temp'} 
                    value={`+${Math.round(tempIncrease)}°C`} 
                    desc={isRtl ? 'חום כמוס משתחרר' : 'Latent heat release'}
                    danger={tempIncrease > 60}
                  />
                  <StatCard 
                    icon={Wind} label={isRtl ? 'לחץ אטמוספרי' : 'Pressure'} 
                    value={`${pressure.toFixed(0)} atm`} 
                    desc={isRtl ? '1 atm = לחץ רגיל' : '1 atm = Normal sea level'}
                    danger={pressure > 5}
                  />
                  <StatCard 
                    icon={Droplets} label={isRtl ? 'נפח מים נדרש' : 'Water Volume'} 
                    value={`${waterVolumeBillionKm3.toFixed(1)}B km³`} 
                    desc={isRtl ? 'כל האוקיינוסים = 1.3B' : 'All oceans today = 1.3B'}
                    alert={waterVolumeBillionKm3 > 1.3}
                  />
                </div>

                {/* Scientific Breakdown */}
                <div className="bg-red-950/20 border border-red-500/20 rounded-xl p-6">
                  <h4 className="text-red-400 font-bold mb-4 flex items-center gap-2 uppercase tracking-wider text-sm">
                    <AlertTriangle size={18} /> {isRtl ? 'כשלים פיזיקליים קריטיים' : 'Critical Physical Failures'}
                  </h4>
                  <div className="space-y-4 text-sm text-gray-300 font-serif">
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 font-mono text-xs">1</div>
                      <p><strong className="text-white">{isRtl ? 'בעיית החום הכמוס:' : 'The Latent Heat Problem:'}</strong> {isRtl ? 'כדי שיירד כל כך הרבה גשם, המים חייבים להתאדות קודם. התעבות של 4.5 מיליארד קמ"ק מים משחררת אנרגיה שתרתיח את האטמוספירה לאלפי מעלות. התיבה הייתה נשרפת באוויר.' : 'Condensing 4.5 billion km³ of water releases enough latent energy to boil the atmosphere to thousands of degrees. The Ark would incinerate.'}</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 font-mono text-xs">2</div>
                      <p><strong className="text-white">{isRtl ? 'מאיפה המים הגיעו ולאן נעלמו?' : 'The Missing Water:'}</strong> {isRtl ? 'כדי לכסות את האוורסט נדרשת כמות מים הגדולה פי 3.4 מכל האוקיינוסים בכדור הארץ יחד. אין מספיק מים במערכת הסגורה של כדור הארץ, ואין לאן לנקז אותם אחרי המבול.' : 'Covering Everest requires 3.4x more water than exists in all oceans combined. Earth does not have this water, nor a place to drain it afterwards.'}</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 font-mono text-xs">3</div>
                      <p><strong className="text-white">{isRtl ? 'היפרקאנים (סופות-על) וגלי ענק:' : 'Hypercanes & Mega-Tsunamis:'}</strong> {isRtl ? 'כפי שניתן לראות בסימולציה (ברקים וגלים), החום העצום יוצר סופות אדירות. רוחות של 800 קמ"ש וגלי ענק היו הופכים ומרסקים את תיבת העץ חסרת המנוע וההיגוי תוך דקות ספורות.' : 'As seen in the simulation (lightning and waves), the immense heat creates super-storms. 800 km/h winds and mega-tsunamis would capsize and shatter the unpowered wooden ark in minutes.'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= LOGISTICS TAB ================= */}
          {activeTab === 'logistics' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
                    <Ship size={24} /> {isRtl ? 'הנדסה ולוגיסטיקה' : 'Engineering & Logistics'}
                  </h3>
                </div>

                {/* Ark Blueprint Visual */}
                <div className="bg-[#0a192f] p-6 rounded-2xl border border-blue-500/30 relative overflow-hidden shadow-2xl">
                  {/* Blueprint Grid Background */}
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#3b82f6_1px,transparent_1px),linear-gradient(90deg,#3b82f6_1px,transparent_1px)] bg-[size:20px_20px]" />
                  
                  <div className="relative z-10">
                    <div className="flex justify-between text-blue-300 font-mono text-xs mb-4 uppercase tracking-widest border-b border-blue-500/30 pb-2">
                      <span>{isRtl ? 'חתך צד - תיבת נח' : 'ARK CROSS-SECTION'}</span>
                      <span>{Math.round(volumeUsedPercent)}% {isRtl ? 'תפוסה' : 'CAPACITY'}</span>
                    </div>

                    <div className="space-y-2">
                      {/* Deck 3 */}
                      <div className="h-16 bg-blue-950/50 border border-blue-400/50 rounded flex items-center px-4 relative overflow-hidden">
                        <div className="absolute left-2 top-1 text-[8px] text-blue-300/50 font-mono">DECK 3: BIRDS & SMALL</div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {Array.from({ length: Math.min(actualAnimals / 500, 50) }).map((_, i) => <span key={i} className="text-xs">🕊️</span>)}
                        </div>
                      </div>
                      {/* Deck 2 */}
                      <div className="h-16 bg-blue-950/50 border border-blue-400/50 rounded flex items-center px-4 relative overflow-hidden">
                        <div className="absolute left-2 top-1 text-[8px] text-blue-300/50 font-mono">DECK 2: MAMMALS & REPTILES</div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {Array.from({ length: Math.min(actualAnimals / 1000, 40) }).map((_, i) => <span key={i} className="text-sm">🦒</span>)}
                        </div>
                      </div>
                      {/* Deck 1 */}
                      <div className="h-20 bg-blue-950/50 border border-blue-400/50 rounded flex items-center px-4 relative overflow-hidden">
                        <div className="absolute left-2 top-1 text-[8px] text-blue-300/50 font-mono">DECK 1: HEAVY & WASTE</div>
                        <div className="flex flex-wrap gap-1 mt-2 z-10">
                          {Array.from({ length: Math.min(actualAnimals / 2000, 20) }).map((_, i) => <span key={i} className="text-lg">🐘</span>)}
                        </div>
                        {/* Waste filling up */}
                        <motion.div 
                          className="absolute bottom-0 left-0 right-0 bg-yellow-900/60 border-t border-yellow-700/50"
                          animate={{ height: `${Math.min(volumeUsedPercent / 3, 100)}%` }}
                        />
                      </div>
                    </div>

                    {volumeUsedPercent > 100 && (
                      <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-red-900/80 backdrop-blur-sm flex flex-col items-center justify-center border-2 border-red-500 rounded-lg"
                      >
                        <AlertTriangle size={48} className="text-white mb-2 animate-bounce" />
                        <div className="text-2xl font-black text-white tracking-widest">{isRtl ? 'קריסה מבנית' : 'STRUCTURAL FAILURE'}</div>
                        <div className="text-red-200 font-mono text-sm">{isRtl ? 'חריגה מנפח מקסימלי' : 'Maximum volume exceeded'}</div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Interactive Multiplier */}
                <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                  <label className="block text-xs font-mono text-gray-400 uppercase mb-4">
                    {isRtl ? 'כמות בעלי חיים (מ"מינים" למינים ביולוגיים)' : 'Animal Count ("Kinds" vs Biological Species)'}
                  </label>
                  <input 
                    type="range" min="1" max="10" step="0.1" value={animalMultiplier} 
                    onChange={(e) => setAnimalMultiplier(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-2">
                    <span>{isRtl ? '16,000 (מינימום בריאתני)' : '16K (Creationist Min)'}</span>
                    <span>{isRtl ? 'מיליונים (מציאות)' : 'Millions (Reality)'}</span>
                  </div>
                </div>

                {/* Biological Reality Info Box */}
                <div className="bg-blue-950/20 border border-blue-500/20 rounded-xl p-5 flex gap-4 items-start">
                  <Info className="text-blue-400 shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-blue-300 mb-1 text-sm">{isRtl ? 'המציאות הביולוגית' : 'Biological Reality'}</h4>
                    <p className="text-xs text-gray-300 font-serif leading-relaxed">
                      {isRtl 
                        ? 'כיום מוכרים למדע כ-2 מיליון מיני בעלי חיים (מתוך כ-8.7 מיליון מוערכים). הבריאתנים טוענים שנח העלה רק "מינים בסיסיים" (Kinds) כדי לפתור את בעיית המקום, אך אבולוציה מהירה כזו מ-16,000 למיליונים תוך 4,000 שנה סותרת את המדע לחלוטין.' 
                        : 'Science recognizes ~2 million animal species today (out of an estimated 8.7 million). Creationists claim Noah only brought basic "Kinds" to save space, but such hyper-evolution from 16,000 to millions in 4,000 years completely contradicts science.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Biblical Verse */}
                <div className="bg-emerald-950/30 border-l-4 border-emerald-500 p-5 rounded-r-lg italic text-gray-300 text-sm shadow-lg">
                  {isRtl ? (
                    <>
                      "וּמִכָּל-הָחַי מִכָּל-בָּשָׂר שְׁנַיִם מִכֹּל, תָּבִיא אֶל-הַתֵּבָה... וְאַתָּה קַח-לְךָ מִכָּל-מַאֲכָל אֲשֶׁר יֵאָכֵל."
                      <span className="text-emerald-400 font-bold not-italic text-xs mt-3 block">- בראשית ו', י"ט-כ"א</span>
                    </>
                  ) : (
                    <>
                      "You are to bring into the ark two of all living creatures... You are to take every kind of food that is to be eaten."
                      <span className="text-emerald-400 font-bold not-italic text-xs mt-3 block">- Genesis 6:19-21</span>
                    </>
                  )}
                </div>

                {/* Logistics Data Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-900 p-4 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{isRtl ? 'סה"כ חיות' : 'Total Animals'}</div>
                    <div className="text-2xl font-bold text-white">{Math.round(actualAnimals).toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-900 p-4 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{isRtl ? 'מזון ומים (לשנה)' : 'Food & Water (1 Yr)'}</div>
                    <div className="text-2xl font-bold text-orange-400">{Math.round(totalFoodTons + totalWaterTons).toLocaleString()} <span className="text-sm">Tons</span></div>
                  </div>
                </div>

                {/* The Waste & Methane Crisis */}
                <div className="bg-yellow-950/20 border border-yellow-500/20 rounded-xl p-6">
                  <h4 className="text-yellow-500 font-bold mb-4 flex items-center gap-2 uppercase tracking-wider text-sm">
                    <Activity size={18} /> {isRtl ? 'משבר התחזוקה והרעילות' : 'Maintenance & Toxicity Crisis'}
                  </h4>
                  
                  <div className="space-y-5">
                    <div>
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>{isRtl ? 'פסולת יומית לפינוי' : 'Daily Waste to Shovel'}</span>
                        <span className="text-yellow-400 font-mono">{Math.round(dailyWasteTons)} Tons/Day</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-yellow-500" style={{ width: `${Math.min((dailyWasteTons / 100) * 100, 100)}%` }} />
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1">
                        {isRtl ? '* 8 אנשים צריכים לפנות כמות השווה ל-10 משאיות זבל כל יום, ללא ביוב.' : '* 8 people must manually shovel 10 garbage trucks worth of waste daily.'}
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>{isRtl ? 'הצטברות גז מתאן' : 'Methane Gas Buildup'}</span>
                        <span className="text-green-400 font-mono">{Math.round(dailyMethaneM3)} m³/Day</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-green-500" style={{ width: `${Math.min((dailyMethaneM3 / 500) * 100, 100)}%` }} />
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1">
                        {isRtl ? '* ללא מערכת אוורור מודרנית, התיבה הסגורה הייתה הופכת לתא גזים רעיל ודליק תוך ימים.' : '* Without modern HVAC, the closed wooden ark becomes a toxic, explosive gas chamber in days.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= MIGRATION TAB ================= */}
          {activeTab === 'migration' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              
              {/* Left: Animal Selector */}
              <div className="xl:col-span-1 space-y-4">
                <h3 className="text-xl font-bold text-purple-400 flex items-center gap-2 mb-6">
                  <MapIcon size={24} /> {isRtl ? 'בחר חיה לניתוח' : 'Select Subject'}
                </h3>
                
                <div className="flex flex-col gap-3">
                  {MIGRATION_ANIMALS.map(animal => (
                    <button
                      key={animal.id}
                      onClick={() => setSelectedAnimalId(animal.id)}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                        selectedAnimalId === animal.id 
                          ? 'bg-purple-900/30 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                          : 'bg-gray-900/50 border-white/5 hover:bg-gray-800'
                      }`}
                    >
                      <div className="text-3xl bg-black/30 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                        {animal.icon}
                      </div>
                      <div>
                        <div className="font-bold text-white">{animal.name}</div>
                        <div className="text-xs text-gray-400 font-mono">{isRtl ? 'יעד:' : 'Dest:'} {animal.dest}</div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Biblical Verse */}
                <div className="bg-purple-950/30 border-l-4 border-purple-500 p-4 rounded-r-lg italic text-gray-300 text-sm mt-8">
                  {isRtl ? (
                    <>
                      "כָּל-הַחַיָּה, כָּל-הָרֶמֶשׂ וְכָל-הָעוֹף... לְמִשְׁפְּחֹתֵיהֶם, יָצְאוּ מִן-הַתֵּבָה."
                      <span className="text-purple-400 font-bold not-italic text-xs mt-2 block">- בראשית ח', י"ט</span>
                    </>
                  ) : (
                    <>
                      "All the animals and all the creatures... came out of the ark, one kind after another."
                      <span className="text-purple-400 font-bold not-italic text-xs mt-2 block">- Genesis 8:19</span>
                    </>
                  )}
                </div>
              </div>

              {/* Right: Map & Analysis */}
              <div className="xl:col-span-2 space-y-6">
                {/* Interactive Map */}
                <div className="relative h-[350px] bg-[#050b14] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                  {/* World Map Background */}
                  <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-contain bg-no-repeat bg-center" />
                  
                  {/* Ararat Marker (Start) */}
                  <div className="absolute top-[40%] left-[55%] flex flex-col items-center -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]" />
                    <span className="text-[10px] font-mono font-bold mt-1 bg-black/50 px-1 rounded">{isRtl ? 'הר אררט' : 'Mt. Ararat'}</span>
                  </div>

                  {/* Destination Marker */}
                  <div 
                    className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-1000"
                    style={{ top: selectedAnimal.y, left: selectedAnimal.x }}
                  >
                    <div className="text-2xl bg-purple-500/20 w-8 h-8 rounded-full flex items-center justify-center border border-purple-500 animate-pulse">
                      {selectedAnimal.icon}
                    </div>
                    <span className="text-[10px] font-mono font-bold mt-1 text-purple-300 bg-black/50 px-1 rounded">{selectedAnimal.dest}</span>
                  </div>

                  {/* Animated Path */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                    <motion.line 
                      key={selectedAnimal.id}
                      x1="55%" y1="40%" 
                      x2={selectedAnimal.x} y2={selectedAnimal.y}
                      stroke="#a855f7" strokeWidth="2" strokeDasharray="5,5"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.6 }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                    />
                    {/* Moving dot along path */}
                    <motion.circle 
                      key={`${selectedAnimal.id}-dot`}
                      r="4" fill="#fff"
                      initial={{ cx: "55%", cy: "40%" }}
                      animate={{ cx: selectedAnimal.x, cy: selectedAnimal.y }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    />
                  </svg>
                </div>

                {/* Analysis Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-900 p-5 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{isRtl ? 'מרחק מסע' : 'Journey Distance'}</div>
                    <div className="text-2xl font-mono font-bold text-white">{selectedAnimal.distance.toLocaleString()} <span className="text-sm">km</span></div>
                  </div>
                  <div className="bg-gray-900 p-5 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{isRtl ? 'זמן משוער (הליכה)' : 'Est. Travel Time'}</div>
                    <div className="text-2xl font-mono font-bold text-orange-400">
                      {(() => {
                        const years = selectedAnimal.distance / (selectedAnimal.speed * 24 * 365);
                        if (years < 1) {
                          const months = Math.round(years * 12);
                          return <>{months} <span className="text-sm">{isRtl ? 'חודשים' : 'Months'}</span></>;
                        }
                        return <>{years.toFixed(1)} <span className="text-sm">{isRtl ? 'שנים' : 'Years'}</span></>;
                      })()}
                    </div>
                  </div>
                  <div className="bg-gray-900 p-5 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{isRtl ? 'מכשולים גיאוגרפיים' : 'Geographic Obstacles'}</div>
                    <div className="text-sm font-bold text-red-400">{selectedAnimal.obstacles}</div>
                  </div>
                </div>

                {/* The Paradox Explanation */}
                <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-5 flex gap-4 items-start">
                  <Info className="text-purple-400 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-purple-300 mb-1">{isRtl ? 'הפרדוקס הביוגיאוגרפי' : 'The Biogeographical Paradox'}</h4>
                    <p className="text-sm text-gray-300 font-serif leading-relaxed">
                      {selectedAnimal.desc} {isRtl ? 'היעדר מוחלט של מאובנים לאורך מסלול הנדידה מוכיח שחיות אלו מעולם לא חצו את היבשות מאזור המזרח התיכון.' : 'The complete absence of fossils along the migration route proves these animals never crossed continents from the Middle East.'}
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

const StatCard = ({ icon: Icon, label, value, desc, alert, danger }: any) => (
  <div className={`p-5 rounded-xl border transition-colors ${danger ? 'bg-red-950/30 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : alert ? 'bg-orange-950/30 border-orange-500/50' : 'bg-gray-900/50 border-white/5'}`}>
    <div className="flex items-center gap-2 mb-3">
      <Icon size={18} className={danger ? 'text-red-500' : alert ? 'text-orange-500' : 'text-blue-400'} />
      <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">{label}</span>
    </div>
    <div className={`text-2xl font-black font-mono tracking-tight mb-1 ${danger ? 'text-red-400' : alert ? 'text-orange-400' : 'text-white'}`}>{value}</div>
    <div className="text-[10px] text-gray-500 font-mono">{desc}</div>
  </div>
);

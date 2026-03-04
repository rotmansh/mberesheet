import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Droplets, Utensils, Footprints, Truck, AlertTriangle, MapPin, ArrowRight, Mountain, Coins, Skull } from 'lucide-react';

interface ExodusTab {
  id: 'column' | 'water' | 'food' | 'waste' | 'mountain' | 'gold' | 'graves';
  label: string;
  icon: React.ElementType;
}

export const ExodusSimulator = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => {
  const [activeTab, setActiveTab] = useState<'column' | 'water' | 'food' | 'waste' | 'mountain' | 'gold' | 'graves'>('column');
  const [peopleCount, setPeopleCount] = useState(2500000); // 600k men + women + children + mixed multitude ~ 2.5M
  const [rowsWidth, setRowsWidth] = useState(50); // How many people walk side-by-side

  // --- CALCULATIONS ---
  // Source: "The Logistics of the Exodus" analysis
  
  // 1. Column Length
  // Assumes 1 meter per person depth (including space)
  // Length = (Total People / Width) * 1 meter
  const columnLengthKm = (peopleCount / rowsWidth) / 1000;
  // Distance from Rameses (Egypt) to Mt. Sinai (Traditional) is ~350-400km
  // If column is > 350km, the front arrives before the back leaves!

  // 2. Water Needs
  // Min survival in desert: 4-5 liters/day per person + animals
  // Animals (sheep/cattle) need ~20-50 liters/day. Assuming 1 animal per 5 people?
  // Let's be conservative: 10 liters/day avg per capita (including their animals)
  const waterLitersPerDay = peopleCount * 10;
  const waterTankers = Math.ceil(waterLitersPerDay / 20000); // Standard 20,000L tanker truck
  const freightTrainCars = Math.ceil(waterLitersPerDay / 100000); // 100,000L rail car

  // 3. Manna (Food)
  // 1.5 kg per person/day (food + packaging/waste)
  const mannaTonsPerDay = (peopleCount * 1.5) / 1000;
  const c130Hercules = Math.ceil(mannaTonsPerDay / 20); // 20 tons payload

  // 4. Waste (Poop)
  // 0.5 kg solid waste per person/day
  const wasteTonsPerDay = (peopleCount * 0.5) / 1000;
  // Area needed to bury it (Deut 23:13): 0.1 m^2 per person?
  const latrineAreaSqKm = (peopleCount * 0.1) / 1000000;

  // 5. Mountain Camp Area
  // Density: Modern refugee camps ~30-40 m^2 per person (very crowded)
  // Ancient camp with livestock: Need at least 50 m^2 per person
  const campAreaSqKm = (peopleCount * 50) / 1000000;
  // Mt Sinai (Jebel Musa) plateau area is very small (< 4 sq km suitable for camping)

  // 6. Gold Weight
  // Exodus 38:24: "All the gold... was 29 talents and 730 shekels"
  // 1 Talent ~ 34kg. 29 Talents ~ 1000kg (1 Ton) of Gold!
  // Silver: 100 talents ~ 3400kg (3.4 Tons)
  // Bronze: 70 talents ~ 2400kg (2.4 Tons)
  // Total metal weight ~ 7 Tons. 
  // Plus wood, skins, fabrics for Tabernacle.
  const goldWeightKg = 1000;
  const silverWeightKg = 3400;
  const bronzeWeightKg = 2400;
  const totalMetalWeightKg = goldWeightKg + silverWeightKg + bronzeWeightKg;

  // 7. Graves
  // Numbers 14:29-33: Everyone 20+ years old dies in desert over 40 years.
  // Approx 1.2 million adults die in 40 years.
  // Deaths per year = 1,200,000 / 40 = 30,000
  // Deaths per day = 30,000 / 365 = ~82
  const deathsPerDay = Math.ceil((peopleCount * 0.5) / (40 * 365)); // Assuming 50% were adults

  const TABS: ExodusTab[] = [
    { id: 'column', label: isRtl ? 'אורך השיירה' : 'Column Length', icon: Footprints },
    { id: 'water', label: isRtl ? 'אספקת מים' : 'Water Supply', icon: Droplets },
    { id: 'food', label: isRtl ? 'מזון (מן)' : 'Food (Manna)', icon: Utensils },
    { id: 'waste', label: isRtl ? 'סניטציה' : 'Sanitation', icon: AlertTriangle },
    { id: 'mountain', label: isRtl ? 'ההר המעשן' : 'The Mountain', icon: Mountain },
    { id: 'gold', label: isRtl ? 'משקל הזהב' : 'Weight of Gold', icon: Coins },
    { id: 'graves', label: isRtl ? 'בית הקברות' : 'Giant Graveyard', icon: Skull },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-[#050505] text-white flex flex-col font-sans"
    >
      {/* Header */}
      <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#050505]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Footprints className="text-orange-500" />
          <h2 className="text-xl font-bold font-mono tracking-widest uppercase">
            {isRtl ? 'אתגר יציאת מצרים' : 'THE EXODUS LOGISTICS'}
          </h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-white/5 overflow-x-auto">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-4 px-4 min-w-[120px] flex items-center justify-center gap-2 transition-colors relative ${activeTab === tab.id ? 'text-orange-400' : 'text-gray-400 hover:text-white'}`}
          >
            <tab.icon size={18} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div layoutId="activeExodusTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12">
        <div className="max-w-6xl mx-auto">
          
          {/* Controls */}
          <div className="bg-gray-900/50 border border-white/10 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                  {isRtl ? 'מספר האנשים (כולל נשים, ילדים וערב רב)' : 'Total People (Men, Women, Children)'}
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="600000" 
                    max="3000000" 
                    step="100000"
                    value={peopleCount} 
                    onChange={(e) => setPeopleCount(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                  />
                  <span className="font-mono text-xl font-bold text-orange-400 w-24 text-right">
                    {(peopleCount / 1000000).toFixed(1)}M
                  </span>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                  {isRtl ? 'רוחב השיירה (אנשים בשורה)' : 'Column Width (People abreast)'}
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    step="5"
                    value={rowsWidth} 
                    onChange={(e) => setRowsWidth(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                  />
                  <span className="font-mono text-xl font-bold text-orange-400 w-24 text-right">
                    {rowsWidth}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* --- COLUMN LENGTH TAB --- */}
          {activeTab === 'column' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-gray-900 rounded-xl p-8 border border-white/10 relative overflow-hidden min-h-[300px] flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-2 text-orange-400">{isRtl ? 'פרדוקס המרחק' : 'The Distance Paradox'}</h3>
                  
                  {/* Biblical Verse */}
                  <div className="bg-orange-900/10 border-l-4 border-orange-500 p-4 mb-6 italic text-gray-300 text-sm">
                    {isRtl ? (
                      <>
                        "וַיִּסְעוּ בְנֵי-יִשְׂרָאֵל מֵרַעְמְסֵס, סֻכֹּתָה, כְּשֵׁשׁ-מֵאוֹת אֶלֶף רַגְלִי הַגְּבָרִים, לְבַד מִטָּף. וְגַם-עֵרֶב רַב, עָלָה אִתָּם, וְצֹאן וּבָקָר, מִקְנֶה כָּבֵד מְאֹד."
                        <br/>
                        <span className="text-orange-400 font-bold not-italic text-xs mt-2 block">- שמות י"ב, ל"ז-ל"ח</span>
                      </>
                    ) : (
                      <>
                        "The Israelites journeyed from Rameses to Succoth. There were about six hundred thousand men on foot, besides women and children. Many other people went up with them, and also large droves of livestock..."
                        <br/>
                        <span className="text-orange-400 font-bold not-italic text-xs mt-2 block">- Exodus 12:37-38</span>
                      </>
                    )}
                  </div>

                  <p className="text-gray-400 mb-8 font-serif">
                    {isRtl 
                      ? `600,000 גברים + נשים + ילדים + ערב רב = כ-2.5 מיליון איש. אם הם הולכים בטור של ${rowsWidth} לרוחב, השיירה נמתחת לאורך של ${Math.round(columnLengthKm)} ק"מ.`
                      : `600,000 men + women + children + mixed multitude = ~2.5 million people. If they walk ${rowsWidth} abreast, the column stretches for ${Math.round(columnLengthKm)} km.`}
                  </p>

                  {/* Improved Map Visualization */}
                  <div className="relative h-32 bg-gray-800 rounded-lg overflow-hidden mb-4 border border-white/10">
                    {/* Background Map Texture */}
                    <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Sinai_Peninsula_Topography.png/640px-Sinai_Peninsula_Topography.png')] bg-cover bg-center" />
                    
                    {/* Route Line (Base) */}
                    <div className="absolute top-1/2 left-4 right-4 h-1 bg-gray-600 rounded-full" />
                    
                    {/* Points */}
                    <div className="absolute top-1/2 left-4 -translate-y-1/2 w-3 h-3 bg-white rounded-full z-10" />
                    <div className="absolute top-1/2 right-4 -translate-y-1/2 w-3 h-3 bg-white rounded-full z-10" />
                    
                    {/* Labels */}
                    <div className="absolute top-[60%] left-4 text-[10px] font-bold text-white uppercase">{isRtl ? 'רעמסס' : 'Rameses'}</div>
                    <div className="absolute top-[60%] right-4 text-[10px] font-bold text-white uppercase">{isRtl ? 'הר סיני' : 'Mt. Sinai'}</div>
                    
                    {/* The Column (Animated) */}
                    <motion.div 
                      className="absolute top-1/2 left-4 h-2 bg-orange-500 rounded-full -translate-y-1/2 z-20 shadow-[0_0_10px_rgba(249,115,22,0.8)]"
                      style={{ width: `calc(${Math.min((columnLengthKm / 400) * 100, 100)}% - 2rem)` }}
                    />
                    
                    {/* Distance Marker */}
                    <div className="absolute top-4 right-4 bg-black/50 px-2 py-1 rounded text-xs font-mono text-orange-400 border border-orange-500/30">
                      {Math.round(columnLengthKm)} km
                    </div>
                  </div>

                  {columnLengthKm > 350 && (
                    <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg flex items-start gap-3 animate-pulse">
                      <AlertTriangle className="text-red-500 shrink-0" />
                      <div className="text-sm text-red-200">
                        <strong>{isRtl ? 'בלתי אפשרי גיאומטרית!' : 'Geometrically Impossible!'}</strong><br/>
                        {isRtl 
                          ? 'הראשונים יגיעו להר סיני לפני שהאחרונים בכלל יצאו ממצרים! השיירה ארוכה יותר מכל המסלול.'
                          : 'The first people would arrive at Mt. Sinai before the last people even left Egypt! The column is longer than the entire route.'}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                <h3 className="text-lg font-bold mb-4 text-white">{isRtl ? 'נתונים בזמן אמת' : 'Real-time Stats'}</h3>
                <div className="grid grid-cols-1 gap-4">
                  <StatRow 
                    label={isRtl ? 'אורך השיירה' : 'Column Length'} 
                    value={`${Math.round(columnLengthKm)} km`} 
                    sub={isRtl ? 'מרחק תל אביב - אילת: 350 ק"מ' : 'Distance NYC to DC: 360 km'}
                  />
                  <StatRow 
                    label={isRtl ? 'זמן חציית ים סוף' : 'Red Sea Crossing Time'} 
                    value={`~${Math.round(columnLengthKm / 3)} hours`} 
                    sub={isRtl ? 'בהנחה של 3 קמ"ש (בלתי אפשרי בלילה אחד)' : 'At 3 km/h (Impossible in one night)'}
                  />
                </div>
              </div>
            </div>
          )}

          {/* --- WATER TAB --- */}
          {activeTab === 'water' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-blue-900/10 rounded-xl p-8 border border-blue-500/30">
                  <h3 className="text-2xl font-bold mb-2 text-blue-400">{isRtl ? 'משבר המים' : 'The Water Crisis'}</h3>
                  <p className="text-gray-400 mb-6 font-serif">
                    {isRtl 
                      ? 'במדבר, אדם צריך 4-5 ליטר ביום. עם בעלי חיים, הממוצע הוא כ-10 ליטר לאדם ליום.'
                      : 'In the desert, a human needs 4-5 liters/day. With livestock, the average is ~10 liters per capita/day.'}
                  </p>

                  <div className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-blue-500 mb-2">
                        {(waterLitersPerDay / 1000000).toFixed(1)}M
                      </div>
                      <div className="text-sm font-mono uppercase text-blue-300 tracking-widest">
                        {isRtl ? 'ליטרים ביום' : 'LITERS PER DAY'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                  <h4 className="font-bold text-white mb-4">{isRtl ? 'מה זה אומר בפועל?' : 'What does this look like?'}</h4>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-4">
                      <Truck className="text-gray-400" />
                      <div>
                        <span className="block text-xl font-bold text-white">{waterTankers.toLocaleString()}</span>
                        <span className="text-xs text-gray-500 uppercase">{isRtl ? 'משאיות מיכלית (20,000 ליטר) ביום' : 'Tanker Trucks (20k L) per day'}</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded bg-blue-500/20 flex items-center justify-center text-blue-500 font-bold text-xs">R</div>
                      <div>
                        <span className="block text-xl font-bold text-white">{freightTrainCars.toLocaleString()}</span>
                        <span className="text-xs text-gray-500 uppercase">{isRtl ? 'קרונות רכבת משא ביום' : 'Freight Train Cars per day'}</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-900 p-6 rounded-xl border border-white/10">
                <h3 className="text-lg font-bold mb-4 text-white">{isRtl ? 'מקורות מים במדבר' : 'Desert Water Sources'}</h3>
                <p className="text-gray-400 font-serif text-sm leading-relaxed mb-4">
                  {isRtl 
                    ? 'באר טיפוסית במדבר סיני מספקת כמה מאות ליטרים ביום. נחל אכזב יכול לספק יותר לזמן קצר.'
                    : 'A typical well in the Sinai desert provides a few hundred liters a day. A wadi flash flood can provide more for a short time.'}
                </p>
                <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-sm text-red-200">
                  {isRtl 
                    ? 'כדי להשקות 2.5 מיליון איש + צאן ובקר, משה היה צריך למצוא "מוביל ארצי" זורם במדבר כל יום מחדש במשך 40 שנה.'
                    : 'To water 2.5 million people + livestock, Moses would need to find a flowing river comparable to a national carrier every single day for 40 years.'}
                </div>
              </div>
            </div>
          )}

          {/* --- FOOD TAB --- */}
          {activeTab === 'food' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-orange-900/10 rounded-xl p-8 border border-orange-500/30">
                  <h3 className="text-2xl font-bold mb-2 text-orange-400">{isRtl ? 'לוגיסטיקת המן' : 'Manna Logistics'}</h3>
                  <p className="text-gray-400 mb-6 font-serif">
                    {isRtl 
                      ? 'לפי המקרא, הם אכלו מן במשך 40 שנה. כמה אוכל זה?'
                      : 'According to the Bible, they ate Manna for 40 years. How much food is that?'}
                  </p>

                  <div className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-orange-500 mb-2">
                        {mannaTonsPerDay.toLocaleString()}
                      </div>
                      <div className="text-sm font-mono uppercase text-orange-300 tracking-widest">
                        {isRtl ? 'טון ביום' : 'TONS PER DAY'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                  <h4 className="font-bold text-white mb-4">{isRtl ? 'שווה ערך ל...' : 'Equivalent to...'}</h4>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded bg-orange-500/20 flex items-center justify-center text-orange-500 font-bold text-xs">✈️</div>
                      <div>
                        <span className="block text-xl font-bold text-white">{c130Hercules.toLocaleString()}</span>
                        <span className="text-xs text-gray-500 uppercase">{isRtl ? 'מטוסי הרקולס (מלאים) ביום' : 'C-130 Hercules (Full Payload) per day'}</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded bg-orange-500/20 flex items-center justify-center text-orange-500 font-bold text-xs">🚂</div>
                      <div>
                        <span className="block text-xl font-bold text-white">{Math.ceil(mannaTonsPerDay / 100).toLocaleString()}</span>
                        <span className="text-xs text-gray-500 uppercase">{isRtl ? 'קרונות משא (100 טון) ביום' : 'Freight Cars (100 tons) per day'}</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* --- WASTE TAB --- */}
          {activeTab === 'waste' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-yellow-900/10 rounded-xl p-8 border border-yellow-500/30">
                  <h3 className="text-2xl font-bold mb-2 text-yellow-400">{isRtl ? 'סכנה ביולוגית' : 'Biohazard'}</h3>
                  <p className="text-gray-400 mb-6 font-serif">
                    {isRtl 
                      ? 'דברים פרק כ"ג דורש לצאת "מחוץ למחנה" לעשיית צרכים. במחנה של 2.5 מיליון איש, "מחוץ למחנה" זה מרחק של קילומטרים.'
                      : 'Deuteronomy 23 requires going "outside the camp" for latrine duty. In a camp of 2.5M people, "outside" is kilometers away.'}
                  </p>

                  <div className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-yellow-500 mb-2">
                        {wasteTonsPerDay.toLocaleString()}
                      </div>
                      <div className="text-sm font-mono uppercase text-yellow-300 tracking-widest">
                        {isRtl ? 'טון צואה ביום' : 'TONS OF WASTE / DAY'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                  <h4 className="font-bold text-white mb-4">{isRtl ? 'ההליכה לשירותים' : 'The Latrine Commute'}</h4>
                  <p className="text-sm text-gray-300 mb-4">
                    {isRtl 
                      ? `אם המחנה הוא ריבוע צפוף, הרדיוס שלו הוא כ-5 ק"מ. אדם שצריך לשירותים צריך ללכת 10 ק"מ הלוך-חזור.`
                      : `If the camp is a dense square, its radius is ~5km. A person needing the toilet must walk 10km round trip.`}
                  </p>
                  <div className="flex items-center gap-4 p-4 bg-gray-900 rounded border border-white/10">
                    <Footprints className="text-yellow-500" />
                    <div>
                      <span className="block text-xl font-bold text-white">~2-3 {isRtl ? 'שעות' : 'hours'}</span>
                      <span className="text-xs text-gray-500 uppercase">{isRtl ? 'זמן הליכה לשירותים' : 'Walking time for toilet'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* --- MOUNTAIN TAB --- */}
          {activeTab === 'mountain' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-gray-900 rounded-xl p-8 border border-white/10 relative overflow-hidden min-h-[300px] flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-2 text-gray-200">{isRtl ? 'המחנה למרגלות ההר' : 'The Camp at the Mountain'}</h3>
                  
                  {/* Biblical Verse */}
                  <div className="bg-gray-800 border-l-4 border-gray-500 p-4 mb-6 italic text-gray-300 text-sm">
                    {isRtl ? (
                      <>
                        "וַיִּחַן-שָׁם יִשְׂרָאֵל, נֶגֶד הָהָר."
                        <br/>
                        <span className="text-gray-400 font-bold not-italic text-xs mt-2 block">- שמות י"ט, ב'</span>
                      </>
                    ) : (
                      <>
                        "...and Israel camped there in front of the mountain."
                        <br/>
                        <span className="text-gray-400 font-bold not-italic text-xs mt-2 block">- Exodus 19:2</span>
                      </>
                    )}
                  </div>

                  <p className="text-gray-400 mb-8 font-serif">
                    {isRtl 
                      ? `כדי לשכן ${peopleCount.toLocaleString()} איש + צאן ובקר בצפיפות של מחנה פליטים, נדרש שטח של כ-${Math.round(campAreaSqKm)} קמ"ר.`
                      : `To house ${peopleCount.toLocaleString()} people + livestock at refugee camp density, you need an area of ~${Math.round(campAreaSqKm)} sq km.`}
                  </p>

                  <div className="flex items-center justify-center gap-8">
                    <div className="text-center">
                      <div className="w-32 h-32 rounded-full border-4 border-dashed border-gray-600 flex items-center justify-center relative mx-auto mb-2">
                        <div className="absolute inset-0 bg-gray-800 rounded-full opacity-50"></div>
                        <span className="relative z-10 text-2xl font-bold text-white">4 km²</span>
                      </div>
                      <span className="text-xs text-gray-500 uppercase">{isRtl ? 'שטח פנוי בסיני (ג\'בל מוסא)' : 'Available Area (Jebel Musa)'}</span>
                    </div>
                    
                    <ArrowRight className="text-red-500" size={32} />

                    <div className="text-center">
                      <div className="w-40 h-40 rounded-full border-4 border-red-500 bg-red-900/20 flex items-center justify-center relative mx-auto mb-2">
                        <span className="text-3xl font-bold text-red-500">{Math.round(campAreaSqKm)} km²</span>
                      </div>
                      <span className="text-xs text-gray-500 uppercase">{isRtl ? 'שטח נדרש למחנה' : 'Required Camp Area'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                <h3 className="text-lg font-bold mb-4 text-white">{isRtl ? 'המציאות הגיאוגרפית' : 'Geographic Reality'}</h3>
                <p className="text-gray-400 font-serif text-sm leading-relaxed mb-4">
                  {isRtl 
                    ? 'המישור הגדול ביותר מול ג\'בל מוסא (א-רחא) הוא בשטח של כ-2 קמ"ר בלבד. אין שום דרך פיזית להכניס לשם 2.5 מיליון איש, גם אם הם עומדים צפופים כמו בהופעה, ובוודאי שלא עם אוהלים וצאן.'
                    : 'The largest plain facing Jebel Musa (er-Rahah) is only about 2 sq km. There is no physical way to fit 2.5 million people there, even standing like a concert crowd, let alone with tents and livestock.'}
                </p>
                <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-sm text-red-200">
                  {isRtl 
                    ? 'המחנה היה צריך להתפרס על פני עשרות קילומטרים לתוך הוואדיות הצרים, מה שהופך את תיאור "העם רואה את הקולות" לבלתי אפשרי עבור הרוב המוחלט.'
                    : 'The camp would have had to stretch for tens of kilometers into narrow wadis, making the description of "the people seeing the thunder" impossible for the vast majority.'}
                </div>
              </div>
            </div>
          )}

          {/* --- GOLD TAB --- */}
          {activeTab === 'gold' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-yellow-900/10 rounded-xl p-8 border border-yellow-500/30">
                  <h3 className="text-2xl font-bold mb-2 text-yellow-400">{isRtl ? 'משקל הזהב' : 'The Weight of Gold'}</h3>
                  
                  {/* Biblical Verse */}
                  <div className="bg-yellow-900/20 border-l-4 border-yellow-500 p-4 mb-6 italic text-gray-300 text-sm">
                    {isRtl ? (
                      <>
                        "כָּל-הַזָּהָב, הֶעָשׂוּי לַמְּלָאכָה... תֵּשַׁע וְעֶשְׂרִים כִּכָּר, וּשְׁבַע מֵאוֹת וּשְׁלֹשִׁים שֶׁקֶל."
                        <br/>
                        <span className="text-yellow-400 font-bold not-italic text-xs mt-2 block">- שמות ל"ח, כ"ד</span>
                      </>
                    ) : (
                      <>
                        "All the gold that was used for the work... was 29 talents and 730 shekels."
                        <br/>
                        <span className="text-yellow-400 font-bold not-italic text-xs mt-2 block">- Exodus 38:24</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-center py-8 gap-8">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-yellow-500 mb-2">
                        ~{(totalMetalWeightKg / 1000).toFixed(1)}
                      </div>
                      <div className="text-sm font-mono uppercase text-yellow-300 tracking-widest">
                        {isRtl ? 'טון מתכות יקרות' : 'TONS OF PRECIOUS METALS'}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-center font-serif text-sm">
                    {isRtl 
                      ? 'זהב, כסף ונחושת בלבד. לא כולל עצי שיטים, עורות ובדים.'
                      : 'Gold, silver, and bronze only. Excluding acacia wood, skins, and fabrics.'}
                  </p>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                  <h4 className="font-bold text-white mb-4">{isRtl ? 'מאיפה הכסף?' : 'Where did it come from?'}</h4>
                  <ul className="space-y-4 text-sm text-gray-300">
                    <li className="flex gap-3">
                      <div className="min-w-[4px] bg-yellow-500 rounded-full" />
                      <p>
                        {isRtl 
                          ? 'קבוצת עבדים נמלטת סחבה איתה טונות של זהב וכסף במדבר?'
                          : 'A group of escaping slaves carried tons of gold and silver through the desert?'}
                      </p>
                    </li>
                    <li className="flex gap-3">
                      <div className="min-w-[4px] bg-yellow-500 rounded-full" />
                      <p>
                        {isRtl 
                          ? 'המקור המקראי הוא "ביזת מצרים". היסטורית, מצרים הייתה בשיא כוחה ולא הייתה נותנת לזה לקרות.'
                          : 'The biblical source is "plundering the Egyptians". Historically, Egypt was at its peak power and wouldn\'t allow this.'}
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* --- GRAVES TAB --- */}
          {activeTab === 'graves' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-gray-900 rounded-xl p-8 border border-white/10">
                  <h3 className="text-2xl font-bold mb-2 text-gray-400">{isRtl ? 'בית הקברות הנעלם' : 'The Missing Graveyard'}</h3>
                  
                  {/* Biblical Verse */}
                  <div className="bg-gray-800 border-l-4 border-gray-600 p-4 mb-6 italic text-gray-300 text-sm">
                    {isRtl ? (
                      <>
                        "בַּמִּדְבָּר הַזֶּה יִפְּלוּ פִגְרֵיכֶם וְכָל-פְּקֻדֵיכֶם... מִבֶּן עֶשְׂרִים שָׁנָה וָמָעְלָה."
                        <br/>
                        <span className="text-gray-500 font-bold not-italic text-xs mt-2 block">- במדבר י"ד, כ"ט</span>
                      </>
                    ) : (
                      <>
                        "In this wilderness your bodies will fall—every one of you twenty years old or more..."
                        <br/>
                        <span className="text-gray-500 font-bold not-italic text-xs mt-2 block">- Numbers 14:29</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-center py-4">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-gray-200 mb-2">
                        {deathsPerDay.toLocaleString()}
                      </div>
                      <div className="text-sm font-mono uppercase text-gray-500 tracking-widest">
                        {isRtl ? 'לוויות ביום (במשך 40 שנה)' : 'FUNERALS PER DAY (FOR 40 YEARS)'}
                      </div>
                    </div>
                  </div>

                  {/* Map of Death Visualization */}
                  <div className="relative h-80 bg-[#0a0a0a] rounded-lg overflow-hidden border border-white/10 mb-4">
                    {/* Background Map Texture */}
                    <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Sinai_Peninsula_Topography.png/640px-Sinai_Peninsula_Topography.png')] bg-cover bg-center" />
                    
                    {/* Region Labels */}
                    <div className="absolute top-6 left-6 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-2 py-1 rounded border border-white/10">
                      {isRtl ? 'מצרים (גושן)' : 'EGYPT (GOSHEN)'}
                    </div>
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-2 py-1 rounded border border-white/10">
                      {isRtl ? 'הר סיני' : 'MT. SINAI'}
                    </div>
                    <div className="absolute top-6 right-6 text-xs font-bold text-emerald-500 uppercase tracking-widest bg-black/50 px-2 py-1 rounded border border-emerald-500/30">
                      {isRtl ? 'כנען (ישראל)' : 'CANAAN (ISRAEL)'}
                    </div>

                    {/* Route Line */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      <path 
                        d="M 50 80 Q 150 250 200 280 T 350 80" 
                        fill="none" 
                        stroke="rgba(255,255,255,0.1)" 
                        strokeWidth="30" 
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Death Dots - Distributed along the route */}
                    <div className="absolute inset-0">
                      {Array.from({ length: 300 }).map((_, i) => {
                        // Distribution logic:
                        // 0-40%: Egypt to Sinai (South)
                        // 40-80%: Sinai to Kadesh (North) - Wandering
                        // 80-100%: Entry to Canaan
                        
                        const r = Math.random();
                        let left, top;

                        if (r < 0.4) {
                          // Leg 1: Going South
                          const t = r / 0.4;
                          left = 10 + t * 40; // 10% to 50%
                          top = 20 + t * 70;  // 20% to 90%
                        } else if (r < 0.8) {
                          // Leg 2: Going North (Wandering)
                          const t = (r - 0.4) / 0.4;
                          left = 50 + t * 30; // 50% to 80%
                          top = 90 - t * 70;  // 90% to 20%
                        } else {
                          // Leg 3: Entry
                          const t = (r - 0.8) / 0.2;
                          left = 80 + t * 10; // 80% to 90%
                          top = 20 - t * 10;  // 20% to 10%
                        }

                        // Add scatter
                        left += (Math.random() * 10 - 5);
                        top += (Math.random() * 10 - 5);

                        return (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: [0, 0.8, 0.2], scale: [0.5, 1.5, 1] }}
                            transition={{ duration: 3, delay: Math.random() * 5, repeat: Infinity }}
                            className="absolute w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_5px_rgba(239,68,68,0.8)]"
                            style={{ left: `${left}%`, top: `${top}%` }}
                          />
                        );
                      })}
                    </div>

                    {/* Legend */}
                    <div className="absolute bottom-2 right-2 bg-black/80 px-3 py-2 rounded-lg border border-red-500/30 text-right backdrop-blur-md">
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">{isRtl ? 'מקרא' : 'LEGEND'}</div>
                      <div className="flex items-center justify-end gap-2 text-xs text-red-400 font-bold">
                        <span>{isRtl ? '6,000 קברים' : '6,000 Graves'}</span>
                        <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_5px_red]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                  <h4 className="font-bold text-white mb-4">{isRtl ? 'דרך העצמות' : 'The Road of Bones'}</h4>
                  <p className="text-gray-400 font-serif text-sm leading-relaxed mb-6">
                    {isRtl 
                      ? 'המרחק ממצרים לישראל הוא כ-400 ק"מ. אם 1.2 מיליון איש מתו בדרך, המשמעות היא צפיפות מחרידה של קברים.'
                      : 'The distance from Egypt to Israel is ~400 km. If 1.2 million people died on the way, it means a horrific density of graves.'}
                  </p>
                  
                  {/* Graves per Meter Visualization */}
                  <div className="relative h-32 bg-[#1a1a1a] rounded-lg overflow-hidden border border-white/10 flex flex-col items-center justify-center mb-2">
                    {/* Road Surface */}
                    <div className="absolute top-0 left-0 right-0 h-8 bg-[#2a2a2a] border-b border-white/5 flex items-center justify-center">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        {isRtl ? 'מקטע כביש של 1 מטר' : '1 Meter Road Segment'}
                      </span>
                    </div>
                    
                    {/* Underground Graves */}
                    <div className="mt-8 flex gap-4 items-center justify-center">
                      <div className="flex flex-col items-center gap-1">
                        <Skull size={24} className="text-gray-500" />
                        <div className="w-8 h-12 border-2 border-gray-700 rounded-t-full border-b-0" />
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <Skull size={24} className="text-gray-500" />
                        <div className="w-8 h-12 border-2 border-gray-700 rounded-t-full border-b-0" />
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <Skull size={24} className="text-gray-500" />
                        <div className="w-8 h-12 border-2 border-gray-700 rounded-t-full border-b-0" />
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <span className="text-3xl font-bold text-white">3</span>
                    <span className="text-sm text-gray-400 ml-2 mr-2">
                      {isRtl ? 'קברים על כל מטר של הדרך' : 'Graves for every single meter'}
                    </span>
                  </div>
                </div>

                <div className="bg-red-900/10 border border-red-500/30 p-4 rounded-xl">
                  <div className="flex gap-3">
                    <AlertTriangle className="text-red-500 shrink-0" size={20} />
                    <p className="text-sm text-red-200 leading-relaxed">
                      {isRtl 
                        ? 'ארכיאולוגים חפרו בסיני במשך עשרות שנים. הם מצאו מחנות קטנים, כלי אבן ואפילו עצמות בודדות מלפני 5,000 שנה. אבל "בית הקברות" הענק הזה של 1.2 מיליון שלדים? נעלם כאילו לא היה.'
                        : 'Archaeologists have excavated Sinai for decades. They found small camps, stone tools, and even individual bones from 5,000 years ago. But this massive graveyard of 1.2 million skeletons? Vanished without a trace.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </motion.div>
  );
};

const StatRow = ({ label, value, sub }: any) => (
  <div className="flex justify-between items-center p-3 bg-gray-900 rounded border border-white/5">
    <span className="text-gray-400 text-sm font-mono">{label}</span>
    <div className="text-right">
      <div className="text-white font-bold">{value}</div>
      <div className="text-[10px] text-gray-500">{sub}</div>
    </div>
  </div>
);

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Dna, Bone, Info, AlertTriangle, ArrowRight, Activity, Search } from 'lucide-react';

interface SimulatorTab {
  id: 'chromosome' | 'skulls';
  label: string;
  icon: React.ElementType;
}

export const EvolutionSimulator = ({ onClose, isRtl }: { onClose: () => void, isRtl: boolean }) => {
  const [activeTab, setActiveTab] = useState<'chromosome' | 'skulls'>('chromosome');
  
  // Chromosome State
  const [fusionProgress, setFusionProgress] = useState(0); // 0 to 100
  
  // Skulls State
  const [skullIndex, setSkullIndex] = useState(0);

  const TABS: SimulatorTab[] = [
    { id: 'chromosome', label: isRtl ? 'כרומוזום 2 (אקדח מעשן)' : 'Chromosome 2 (Smoking Gun)', icon: Dna },
    { id: 'skulls', label: isRtl ? 'עץ משפחה גולגולתי' : 'Cranial Family Tree', icon: Bone },
  ];

  const HOMINIDS = [
    {
      name: 'Australopithecus afarensis',
      time: '3.9 - 2.9 Million Years Ago',
      brain: 450,
      jaw: 'Very Prognathic (Ape-like)',
      desc: isRtl ? 'הולך על שתיים, אך עם מוח בגודל של שימפנזה ולסת בולטת מאוד. המעבר הראשון להליכה זקופה.' : 'Bipedal, but with a chimp-sized brain and a very protruding jaw. The first major transition to upright walking.',
      color: 'text-orange-400',
      bg: 'bg-orange-500'
    },
    {
      name: 'Homo habilis',
      time: '2.4 - 1.4 Million Years Ago',
      brain: 600,
      jaw: 'Moderately Prognathic',
      desc: isRtl ? 'ה"אדם המוכשר". עלייה משמעותית בנפח המוח והשימוש הראשון בכלים עשויים אבן.' : 'The "Handy Man". Significant increase in brain volume and the first use of stone tools.',
      color: 'text-yellow-400',
      bg: 'bg-yellow-500'
    },
    {
      name: 'Homo erectus',
      time: '1.9 Million - 110,000 Years Ago',
      brain: 900,
      jaw: 'Slightly Prognathic',
      desc: isRtl ? 'הראשון שעזב את אפריקה, שלט באש, ובעל פרופורציות גוף מודרניות. מוח כפול בגודלו מהאוסטרלופיתקוס.' : 'First to leave Africa, control fire, and have modern body proportions. Brain size double that of Australopithecus.',
      color: 'text-green-400',
      bg: 'bg-green-500'
    },
    {
      name: 'Homo neanderthalensis',
      time: '400,000 - 40,000 Years Ago',
      brain: 1450,
      jaw: 'Retracted, heavy brow ridge',
      desc: isRtl ? 'קרובי המשפחה הקרובים ביותר שלנו. מוח גדול משלנו, אך מבנה גולגולת שונה. התרבו עם הומו סאפיינס.' : 'Our closest extinct relatives. Brains larger than ours, but different cranial shape. Interbred with Homo sapiens.',
      color: 'text-blue-400',
      bg: 'bg-blue-500'
    },
    {
      name: 'Homo sapiens',
      time: '300,000 Years Ago - Present',
      brain: 1350,
      jaw: 'Flat (Orthognathic), distinct chin',
      desc: isRtl ? 'אנחנו. פנים שטוחות, סנטר בולט, ומוח מאורגן לחשיבה מופשטת ושפה מורכבת.' : 'Us. Flat faces, distinct chins, and brains organized for abstract thought and complex language.',
      color: 'text-purple-400',
      bg: 'bg-purple-500'
    }
  ];

  const currentSkull = HOMINIDS[skullIndex];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-[#050505] text-white flex flex-col font-sans selection:bg-emerald-500/30"
    >
      {/* Header */}
      <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#0a0a0a] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center border border-emerald-500/50">
            <Dna className="text-emerald-400" size={18} />
          </div>
          <h2 className="text-xl font-bold font-mono tracking-widest uppercase text-gray-100">
            {isRtl ? 'סימולטור אבולוציה' : 'EVOLUTION SIMULATOR'}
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
            className={`flex-1 py-4 flex items-center justify-center gap-2 transition-colors relative ${activeTab === tab.id ? 'text-emerald-400 bg-emerald-500/5' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
          >
            <tab.icon size={16} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div layoutId="activeEvoTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0a1510] via-[#050505] to-[#000]">
        <div className="max-w-6xl mx-auto">
          
          {/* ================= CHROMOSOME TAB ================= */}
          {activeTab === 'chromosome' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              {/* Left Column: Interactive Visual */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
                    <Dna size={24} /> {isRtl ? 'המיזוג הגנטי' : 'The Genetic Fusion'}
                  </h3>
                </div>
                
                {/* Main Visualizer */}
                <div className="relative h-[500px] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#10b981_1px,transparent_1px),linear-gradient(90deg,#10b981_1px,transparent_1px)] bg-[size:20px_20px]" />
                  
                  <div className="relative w-full max-w-md h-[400px] flex items-center justify-center">
                    
                    {/* Chimp Chromosome 2A */}
                    <motion.div 
                      className="absolute w-12 bg-gray-600 rounded-full border-2 border-gray-400 flex flex-col items-center justify-between py-2 z-10"
                      style={{ 
                        height: '180px',
                        top: '10px',
                        x: `calc(-50px + ${fusionProgress * 0.5}px)`,
                        opacity: fusionProgress === 100 ? 0 : 1
                      }}
                    >
                      <div className="w-8 h-2 bg-red-400 rounded-full" title="Telomere" />
                      <div className="w-10 h-4 bg-blue-400 rounded-full" title="Centromere" />
                      <div className="w-8 h-2 bg-red-400 rounded-full" title="Telomere" />
                      <span className="absolute -left-20 top-1/2 -translate-y-1/2 text-xs font-mono text-gray-400 text-right">
                        {isRtl ? 'כרומוזום קוף 2A' : 'Chimp 2A'}
                      </span>
                    </motion.div>

                    {/* Chimp Chromosome 2B */}
                    <motion.div 
                      className="absolute w-12 bg-gray-600 rounded-full border-2 border-gray-400 flex flex-col items-center justify-between py-2 z-10"
                      style={{ 
                        height: '160px',
                        bottom: '10px',
                        x: `calc(-50px + ${fusionProgress * 0.5}px)`,
                        opacity: fusionProgress === 100 ? 0 : 1
                      }}
                    >
                      <div className="w-8 h-2 bg-red-400 rounded-full" title="Telomere" />
                      <div className="w-10 h-4 bg-blue-400 rounded-full" title="Centromere" />
                      <div className="w-8 h-2 bg-red-400 rounded-full" title="Telomere" />
                      <span className="absolute -left-20 top-1/2 -translate-y-1/2 text-xs font-mono text-gray-400 text-right">
                        {isRtl ? 'כרומוזום קוף 2B' : 'Chimp 2B'}
                      </span>
                    </motion.div>

                    {/* Human Chromosome 2 (Fused) */}
                    <motion.div 
                      className="absolute w-14 bg-emerald-900 rounded-full border-2 border-emerald-500 flex flex-col items-center py-2 z-20 shadow-[0_0_30px_rgba(16,185,129,0.4)]"
                      style={{ 
                        height: '360px',
                        x: `calc(50px - ${(100 - fusionProgress) * 0.5}px)`,
                        opacity: fusionProgress / 100
                      }}
                    >
                      <div className="w-10 h-2 bg-red-500 rounded-full mt-1" title="Active Telomere" />
                      
                      <div className="w-12 h-4 bg-blue-500 rounded-full mt-12" title="Active Centromere" />
                      
                      {/* Fused Telomeres in the middle! */}
                      <div className="w-10 h-4 bg-red-500/80 rounded-full mt-20 border border-red-300 animate-pulse" title="Vestigial Telomeres" />
                      
                      {/* Inactive Centromere */}
                      <div className="w-12 h-4 bg-blue-500/40 rounded-full mt-20 border border-blue-300/50" title="Vestigial Centromere" />
                      
                      <div className="w-10 h-2 bg-red-500 rounded-full mt-auto mb-1" title="Active Telomere" />
                      
                      <span className="absolute -right-24 top-1/2 -translate-y-1/2 text-xs font-mono text-emerald-400 font-bold text-left">
                        {isRtl ? 'כרומוזום אנושי 2' : 'Human 2'}
                      </span>
                    </motion.div>

                  </div>
                </div>

                {/* Slider */}
                <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                  <label className="flex justify-between text-xs font-mono text-gray-400 uppercase mb-4">
                    <span>{isRtl ? 'אב קדמון משותף (24 זוגות)' : 'Common Ancestor (24 Pairs)'}</span>
                    <span className="text-emerald-400 font-bold">{isRtl ? 'אדם מודרני (23 זוגות)' : 'Modern Human (23 Pairs)'}</span>
                  </label>
                  <input 
                    type="range" min="0" max="100" value={fusionProgress} 
                    onChange={(e) => setFusionProgress(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 shadow-inner"
                  />
                </div>
              </div>

              {/* Right Column: Explanations */}
              <div className="space-y-6">
                <div className="bg-emerald-950/30 border-l-4 border-emerald-500 p-5 rounded-r-lg shadow-lg">
                  <h4 className="text-emerald-400 font-bold mb-2 uppercase tracking-wider text-sm flex items-center gap-2">
                    <Search size={18} /> {isRtl ? 'התעלומה הגנטית' : 'The Genetic Mystery'}
                  </h4>
                  <p className="text-sm text-gray-300 font-serif leading-relaxed">
                    {isRtl 
                      ? 'לכל קופי האדם (שימפנזות, גורילות, אורנגאוטנים) יש 24 זוגות כרומוזומים. לבני אדם יש 23 זוגות. אם אנחנו חולקים אב קדמון משותף, לאן נעלם כרומוזום שלם? המדע חזה שאם האבולוציה נכונה, שני כרומוזומים היו חייבים להתמזג לאחד במהלך האבולוציה האנושית.'
                      : 'All great apes (chimps, gorillas, orangutans) have 24 pairs of chromosomes. Humans have 23. If we share a common ancestor, where did the missing chromosome go? Science predicted that if evolution is true, two chromosomes must have fused together during human evolution.'}
                  </p>
                </div>

                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                  <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
                    {isRtl ? 'הממצא המכריע: כרומוזום 2' : 'The Smoking Gun: Chromosome 2'}
                  </h4>
                  <div className="space-y-4 text-sm text-gray-400 font-serif">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-gray-500 mt-1.5 shrink-0" />
                      <p><strong className="text-gray-200">{isRtl ? 'מה זה Chimp 2A ו-2B?' : 'What are Chimp 2A and 2B?'}</strong> {isRtl ? 'לקופי אדם (כמו שימפנזות) יש שני כרומוזומים נפרדים שנקראים 2A ו-2B. אצלנו, בני האדם, הם חסרים. במקומם יש לנו כרומוזום אחד ענק - כרומוזום 2.' : 'Great apes (like chimps) have two separate chromosomes called 2A and 2B. In humans, these are missing. Instead, we have one giant chromosome - Chromosome 2.'}</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                      <p><strong className="text-gray-200">{isRtl ? 'טלומרים באמצע:' : 'Telomeres in the middle:'}</strong> {isRtl ? 'טלומרים (מסומנים באדום) הם ה"פקקים" בקצוות של כל כרומוזום (כמו פלסטיק בקצה שרוך). בכרומוזום 2 האנושי, מצאנו רצפי טלומרים בדיוק באמצע, במקום שבו שני הכרומוזומים התחברו (מסומן באדום מהבהב). זה כמו למצוא שני שרוכים קשורים יחד עם הפלסטיק תקוע באמצע.' : 'Telomeres (marked in red) are the "caps" at the ends of every chromosome (like the plastic on a shoelace). In human chromosome 2, we found telomere sequences right in the middle, exactly where the two chromosomes joined (marked in pulsing red). It\'s like finding two shoelaces tied together with the plastic stuck in the middle.'}</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                      <p><strong className="text-gray-200">{isRtl ? 'שני צנטרומרים:' : 'Two Centromeres:'}</strong> {isRtl ? 'צנטרומר (מסומן בכחול) הוא מרכז השליטה של הכרומוזום. לכרומוזום רגיל יש רק אחד. לכרומוזום 2 שלנו יש שניים! אחד פעיל, והשני הוא שריד מנוון (Vestigial) של הכרומוזום השני שהתמזג.' : 'A centromere (marked in blue) is the control center of the chromosome. A normal chromosome has only one. Our chromosome 2 has two! One is active, and the other is a mutated, inactive vestigial remnant of the second fused chromosome.'}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-red-950/20 border border-red-500/20 rounded-xl p-5 flex gap-4 items-start">
                  <AlertTriangle className="text-red-400 shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-red-400 mb-1 text-sm">{isRtl ? 'המסקנה הפורנזית' : 'Forensic Conclusion'}</h4>
                    <p className="text-xs text-gray-300 font-serif leading-relaxed">
                      {isRtl 
                        ? 'זהו אינו "דמיון אקראי". זוהי צלקת גנטית פיזית שמוכיחה מעבר לכל ספק סביר שבני אדם ושימפנזות חולקים אב קדמון משותף. אי אפשר להסביר את השרידים האלה על ידי "עיצוב תבוני" או בריאה נפרדת מאבק.' 
                        : 'This is not "random similarity". It is a physical genetic scar that proves beyond a reasonable doubt that humans and chimps share a common ancestor. These remnants cannot be explained by "intelligent design" or separate creation from dust.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= SKULLS TAB ================= */}
          {activeTab === 'skulls' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              {/* Left Column: Interactive Timeline */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
                    <Bone size={24} /> {isRtl ? 'התפתחות הגולגולת' : 'Cranial Evolution'}
                  </h3>
                </div>

                {/* Main Visualizer */}
                <div className="relative h-[400px] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col items-center justify-center p-8">
                  
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={skullIndex}
                      initial={{ opacity: 0, scale: 0.8, x: 50 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.8, x: -50 }}
                      transition={{ duration: 0.3 }}
                      className="flex-1 flex flex-col items-center justify-center w-full"
                    >
                      {/* Abstract Skull Representation based on brain size and jaw */}
                      <div className="relative w-64 h-64 flex items-center justify-center">
                        {/* Cranial Vault (Brain Case) */}
                        <motion.div 
                          className={`absolute top-4 rounded-t-[4rem] rounded-b-[2rem] opacity-90 border-t-4 border-white/20 shadow-inner ${currentSkull.bg}`}
                          animate={{ 
                            width: 120 + (currentSkull.brain / 12), 
                            height: 100 + (currentSkull.brain / 12),
                            y: -(currentSkull.brain / 40) // Move up as it gets bigger
                          }}
                          transition={{ duration: 0.8, type: "spring" }}
                        >
                          {/* Brow Ridge (gets smaller over time) */}
                          <motion.div 
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-4 bg-black/30 rounded-full"
                            animate={{
                              width: 80 + (4 - skullIndex) * 10,
                              opacity: 0.8 - (skullIndex * 0.15)
                            }}
                          />
                        </motion.div>
                        
                        {/* Face and Jaw */}
                        <motion.div 
                          className="absolute bottom-8 w-32 h-24 bg-gray-800 rounded-b-3xl rounded-t-xl border-b-4 border-white/10 flex flex-col items-center justify-end pb-2"
                          animate={{ 
                            x: skullIndex === 0 ? 40 : skullIndex === 1 ? 30 : skullIndex === 2 ? 15 : skullIndex === 3 ? 5 : 0, // Prognathism (jutting forward)
                            width: 120 - (skullIndex * 8),
                            height: 100 - (skullIndex * 5)
                          }}
                          transition={{ duration: 0.8, type: "spring" }}
                        >
                          {/* Teeth/Mouth area */}
                          <div className="w-16 h-4 flex gap-1 justify-center opacity-50">
                            {[...Array(6)].map((_, i) => (
                              <div key={i} className="w-2 h-full bg-white rounded-sm" />
                            ))}
                          </div>
                        </motion.div>
                        
                        {/* Eye Sockets */}
                        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-6 z-10">
                          <motion.div 
                            className="w-10 h-10 bg-black rounded-full shadow-inner"
                            animate={{ scale: 1 - (skullIndex * 0.05) }}
                          />
                          <motion.div 
                            className="w-10 h-10 bg-black rounded-full shadow-inner"
                            animate={{ scale: 1 - (skullIndex * 0.05) }}
                          />
                        </div>
                        
                        {/* Nasal Cavity */}
                        <motion.div 
                          className="absolute top-[60%] left-1/2 -translate-x-1/2 w-6 h-8 bg-black rounded-t-full rounded-b-md z-10 opacity-80"
                          animate={{ y: skullIndex * 2 }}
                        />
                      </div>
                      
                      <div className={`text-2xl font-bold mt-8 ${currentSkull.color}`}>{currentSkull.name}</div>
                      <div className="text-sm font-mono text-gray-400 mt-2">{currentSkull.time}</div>
                    </motion.div>
                  </AnimatePresence>

                </div>

                {/* Timeline Controls */}
                <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                  <div className="flex justify-between mb-2">
                    {HOMINIDS.map((h, i) => (
                      <button 
                        key={i}
                        onClick={() => setSkullIndex(i)}
                        className={`w-4 h-4 rounded-full transition-all ${skullIndex === i ? h.bg + ' scale-150 shadow-[0_0_10px_currentColor]' : 'bg-gray-700 hover:bg-gray-500'}`}
                        title={h.name}
                      />
                    ))}
                  </div>
                  <div className="relative w-full h-1 bg-gray-800 rounded-full mt-4">
                    <motion.div 
                      className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full"
                      animate={{ width: `${(skullIndex / (HOMINIDS.length - 1)) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-4 uppercase">
                    <span>{isRtl ? 'עבר רחוק' : 'Distant Past'}</span>
                    <span>{isRtl ? 'הווה' : 'Present'}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Data */}
              <div className="space-y-6">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-900 p-5 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{isRtl ? 'נפח מוח (סמ"ק)' : 'Brain Volume (cc)'}</div>
                    <div className={`text-3xl font-mono font-bold ${currentSkull.color}`}>{currentSkull.brain} <span className="text-sm text-gray-500">cc</span></div>
                  </div>
                  <div className="bg-gray-900 p-5 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{isRtl ? 'מבנה לסת' : 'Jaw Structure'}</div>
                    <div className={`text-sm font-bold ${currentSkull.color}`}>{currentSkull.jaw}</div>
                  </div>
                </div>

                <div className="bg-gray-900 border border-white/10 rounded-xl p-6">
                  <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-sm">
                    {isRtl ? 'ניתוח מורפולוגי' : 'Morphological Analysis'}
                  </h4>
                  <p className="text-sm text-gray-300 font-serif leading-relaxed">
                    {currentSkull.desc}
                  </p>
                </div>

                <div className="bg-blue-950/20 border border-blue-500/20 rounded-xl p-5 flex gap-4 items-start">
                  <Info className="text-blue-400 shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-blue-300 mb-1 text-sm">{isRtl ? 'הפרכת "האדם הראשון"' : 'Debunking the "First Human"'}</h4>
                    <p className="text-xs text-gray-300 font-serif leading-relaxed">
                      {isRtl 
                        ? 'רצף המאובנים מראה שינוי הדרגתי ורציף לחלוטין. אין שום נקודה שבה אפשר להצביע ולומר "זה הקוף האחרון וזה האדם הראשון". המעבר היה איטי ולקח מיליוני שנים, מה שסותר לחלוטין את סיפור הבריאה הפתאומית מעפר.' 
                        : 'The fossil record shows a completely gradual and continuous change. There is no single point where one can point and say "this is the last ape and this is the first human". The transition was slow and took millions of years, completely contradicting the story of sudden creation from dust.'}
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

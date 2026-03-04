import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  X, 
  ArrowLeft, 
  Plus, 
  MessageSquare, 
  Download, 
  Copy, 
  ExternalLink,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Info,
  Globe,
  Clock,
  Droplets,
  Footprints,
  Dna,
  Landmark,
  ScrollText
} from 'lucide-react';
import { MODULES, Module, Card, Rebuttal, GlossaryItem } from './data/modules';
import ReactMarkdown from 'react-markdown';
import { TimelineView } from './components/TimelineView';
import { ArtifactViewer } from './components/ArtifactViewer';
import { ArchaeologicalMap } from './components/ArchaeologicalMap';
import { MasterTimeline } from './components/MasterTimeline';
import { FloodSimulator } from './components/FloodSimulator';
import { ExodusSimulator } from './components/ExodusSimulator';
import { EvolutionSimulator } from './components/EvolutionSimulator';
import { GodEvolutionSimulator } from './components/GodEvolutionSimulator';
import { DeepTimeSimulator } from './components/DeepTimeSimulator';
import { ComparativeMythology } from './components/ComparativeMythology';
import { GoogleGenAI } from "@google/genai";

// --- Translations ---
const TRANSLATIONS = {
  en: {
    brand: "MBERESHEET",
    tagline: "Where Science Meets Scripture — Evidence Always Wins",
    description: "A senior academic dissection of Biblical narratives against the cumulative, peer-reviewed evidence of modern cosmology, geology, genetics, and archaeology.",
    searchPlaceholder: "Search across all modules...",
    searchHint: "Search across all modules — try 'CMB', 'Chromosome 2', 'Gilgamesh'...",
    openModule: "OPEN MODULE →",
    back: "BACK",
    evidence: "Evidence",
    rebuttals: "Rebuttals",
    glossary: "Glossary",
    verdict: "Verdict",
    finalVerdict: "FINAL VERDICT",
    aiAssistant: "AI RESEARCH ASSISTANT",
    researcher: "Researcher",
    aiName: "Mberesheet AI",
    askPlaceholder: "Ask about any evidence or argument...",
    quoteGen: "QUOTE GENERATOR",
    download: "DOWNLOAD",
    copy: "COPY",
    style: "STYLE",
    text: "TEXT",
    source: "SOURCE",
    foundResults: "FOUND {n} RESULTS FOR \"{q}\"",
    noResults: "No forensic matches found in current database.",
    typeToSearch: "TYPE AT LEAST 3 CHARACTERS TO SEARCH",
    footerQuote: "\"The first principle is that you must not fool yourself, and you are the easiest person to fool.\" — Richard Feynman",
    copyright: "MBERESHEET // FORENSIC BIBLICAL ANALYSIS // © 2024",
    claim: "THE CLAIM",
    reality: "SCIENTIFIC REALITY",
    deepDive: "DEEP DIVE",
    sources: "SOURCES",
    reflection: "CRITICAL REFLECTION",
    commonClaim: "COMMON APOLOGETIC CLAIM",
    fallacy: "LOGICAL FALLACY",
    biblicalClaim: "Biblical Claim",
    scientificReality: "Scientific Reality",
    discrepancy: "Discrepancy",
    status: "Status",
    forensicCards: "FORENSIC EVIDENCE CARDS",
    cumulativeEvidence: "Cumulative Evidence",
    evidenceDesc: "Each card represents a distinct line of empirical evidence that falsifies the Biblical claim. Click to expand for technical deep dives and peer-reviewed sources.",
    apologeticRebuttals: "APOLOGETIC REBUTTALS",
    deconstructingDefenses: "Deconstructing Defenses",
    rebuttalsDesc: "Analyzing common religious responses and identifying the logical fallacies and factual errors within them.",
    technicalGlossary: "TECHNICAL GLOSSARY",
    terminologyConcepts: "Terminology & Concepts",
    glossaryDesc: "Key scientific, archaeological, and theological terms used in this module's forensic analysis.",
    complete: "COMPLETE",
    copied: "Copied to clipboard!",
    aiInitial: "I have full access to the forensic database. Ask me anything about the science, archaeology, or biblical claims covered here.",
    aiError: "Error connecting to research database. Please try again.",
    aiNoProcess: "I'm sorry, I couldn't process that request.",
    forensics: "FORENSICS",
    textualParallelism: "Textual Parallelism",
    chronologicalAnalysis: "Chronological Analysis",
    physicalEvidence: "Physical Evidence",
    academicSources: "Academic Sources",
    biblical: "Biblical",
    timeline: "Timeline",
    timelineDesc: "Interactive comparison of Biblical chronology versus scientific and historical records.",
    artifacts: "Artifacts",
    artifactsDesc: "Primary archaeological and scientific evidence gallery.",
    dating: "Dating",
    location: "Location",
    credit: "Credit",
    forensicAnalysis: "Forensic Analysis",
    map: "Map",
    mapDesc: "Interactive archaeological map of biblical sites vs. historical reality."
  },
  he: {
    brand: "מִבְּרֵאשִׁית",
    tagline: "כשמדע פוגש כתובים — הראיות תמיד מנצחות",
    description: "ניתוח אקדמי בכיר של נרטיבים מקראיים אל מול הראיות המצטברות של הקוסמולוגיה, הגיאולוגיה, הגנטיקה והארכיאולוגיה המודרנית.",
    searchPlaceholder: "חיפוש בכל המודולים...",
    searchHint: "חיפוש בכל המודולים — נסו 'קרינת רקע', 'כרומוזום 2', 'גלגמש'...",
    openModule: "פתח מודול ←",
    back: "חזרה",
    evidence: "ראיות",
    rebuttals: "הפרכות",
    glossary: "מילון מונחים",
    verdict: "פסק דין",
    finalVerdict: "פסק דין סופי",
    aiAssistant: "עוזר מחקר AI",
    researcher: "חוקר",
    aiName: "מִבְּרֵאשִׁית AI",
    askPlaceholder: "שאל על כל ראיה או טיעון...",
    quoteGen: "מחולל ציטוטים",
    download: "הורדה",
    copy: "העתקה",
    style: "סגנון",
    text: "טקסט",
    foundResults: "נמצאו {n} תוצאות עבור \"{q}\"",
    noResults: "לא נמצאו התאמות פורנזיות במסד הנתונים.",
    typeToSearch: "הקלד לפחות 3 תווים לחיפוש",
    footerQuote: "\"העיקרון הראשון הוא שאסור לך לרמות את עצמך, ואתה האדם שהכי קל לרמות.\" — ריצ'רד פיינמן",
    copyright: "מִבְּרֵאשִׁית // ניתוח מקראי פורנזי // © 2024",
    claim: "הטענה",
    reality: "המציאות המדעית",
    deepDive: "צלילה לעומק",
    sources: "מקורות",
    reflection: "רפלקציה ביקורתית",
    commonClaim: "טענה אפולוגטית נפוצה",
    fallacy: "כשל לוגי",
    biblicalClaim: "טענה מקראית",
    scientificReality: "מציאות מדעית",
    discrepancy: "סתירה",
    status: "סטטוס",
    forensicCards: "כרטיסי ראיות פורנזיות",
    cumulativeEvidence: "ראיות מצטברות",
    evidenceDesc: "כל כרטיס מייצג קו נפרד של ראיות אמפיריות המפריכות את הטענה המקראית. לחץ להרחבה לצלילה טכנית ומקורות שעברו ביקורת עמיתים.",
    apologeticRebuttals: "הפרכות אפולוגטיות",
    deconstructingDefenses: "פירוק הגנות",
    rebuttalsDesc: "ניתוח תגובות דתיות נפוצות וזיהוי הכשלים הלוגיים והטעויות העובדתיות שבהן.",
    technicalGlossary: "מילון מונחים טכני",
    terminologyConcepts: "טרמינולוגיה ומושגים",
    glossaryDesc: "מונחים מדעיים, ארכיאולוגיים ותיאולוגיים מרכזיים המשמשים בניתוח הפורנזי של מודול זה.",
    complete: "הושלם",
    copied: "הועתק ללוח!",
    aiInitial: "יש לי גישה מלאה למסד הנתונים הפורנזי. שאל אותי כל דבר על המדע, הארכיאולוגיה או הטענות המקראיות המכוסות כאן.",
    aiError: "שגיאה בחיבור למסד נתוני המחקר. אנא נסה שוב.",
    aiNoProcess: "אני מצטער, לא הצלחתי לעבד את הבקשה הזו.",
    forensics: "ניתוח פורנזי",
    textualParallelism: "השוואה טקסטואלית",
    chronologicalAnalysis: "ניתוח כרונולוגי",
    physicalEvidence: "ראיות פיזיות",
    academicSources: "מקורות אקדמיים",
    sourceLabel: "מקור חיצוני",
    biblicalLabel: "מקרא",
    timeline: "ציר זמן",
    timelineDesc: "השוואה אינטראקטיבית בין הכרונולוגיה המקראית לבין הרשומות המדעיות וההיסטוריות.",
    artifacts: "ממצאים",
    artifactsDesc: "גלריית ראיות ארכיאולוגיות ומדעיות ראשוניות.",
    dating: "תארוך",
    location: "מיקום",
    credit: "קרדיט / רישיון",
    forensicAnalysis: "ניתוח פורנזי",
    map: "מפה",
    mapDesc: "מפה ארכיאולוגית אינטראקטיבית של אתרים מקראיים מול המציאות ההיסטורית."
  }
};

// --- Components ---

const ProgressBar = ({ activeTab, accent, t, isRtl, hasForensics, hasTimeline, hasArtifacts, hasMap, onTabChange }: { activeTab: string; accent: 'em' | 'bl'; t: any; isRtl: boolean; hasForensics: boolean; hasTimeline: boolean; hasArtifacts: boolean; hasMap: boolean; onTabChange: (tab: string) => void }) => {
  const steps = ['Evidence', 'Rebuttals'];
  if (hasForensics) steps.push('Forensics');
  if (hasTimeline) steps.push('Timeline');
  if (hasMap) steps.push('Map');
  if (hasArtifacts) steps.push('Artifacts');
  steps.push('Glossary', 'Verdict');
  const activeIndex = steps.indexOf(activeTab);
  const progress = ((activeIndex + 1) / steps.length) * 100;

  return (
    <div className="sticky top-14 z-40 bg-bg/95 backdrop-blur-md border-b border-white/5">
      <div className="h-0.5 bg-white/5 w-full">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={`h-full ${accent === 'em' ? 'bg-emerald-primary' : 'bg-blue-primary'} ${isRtl ? 'float-right' : 'float-left'}`}
        />
      </div>
      <div className={`flex items-center px-6 py-2 overflow-x-auto no-scrollbar gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
        {steps.map((step, i) => (
          <div 
            key={step} 
            onClick={() => onTabChange(step)}
            className="flex items-center gap-2 shrink-0 cursor-pointer group"
          >
            <div className={`w-2 h-2 rounded-full border transition-all duration-300 ${i <= activeIndex ? (accent === 'em' ? 'bg-emerald-primary border-emerald-primary shadow-[0_0_8px_rgba(0,232,162,0.5)]' : 'bg-blue-primary border-blue-primary shadow-[0_0_8px_rgba(90,180,255,0.5)]') : 'border-text-4 group-hover:border-text-2'}`} />
            <span className={`font-mono text-[10px] font-bold tracking-widest uppercase transition-colors ${i <= activeIndex ? (accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary') : 'text-text-3 group-hover:text-text-1'}`}>
              {t[step.charAt(0).toLowerCase() + step.slice(1)] || t[step.toLowerCase()] || step}
            </span>
            {i < steps.length - 1 && <div className="w-6 h-px bg-white/5 mx-2" />}
          </div>
        ))}
        <div className={`${isRtl ? 'mr-auto' : 'ml-auto'} font-mono text-[10px] text-text-3 tracking-widest uppercase`}>
          {Math.round(progress)}% {t.complete}
        </div>
      </div>
    </div>
  );
};

const QuoteGenerator = ({ isOpen, onClose, initialText, source, t }: { isOpen: boolean; onClose: () => void; initialText: string; source: string; t: any }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [text, setText] = useState(initialText);
  const [style, setStyle] = useState<'dark' | 'emerald' | 'blue'>('dark');

  useEffect(() => {
    if (isOpen) {
      setText(initialText);
      renderCanvas();
    }
  }, [isOpen, initialText, text, style]);

  const renderCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = style === 'dark' ? '#020206' : (style === 'emerald' ? '#001a12' : '#000d1a');
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid
    ctx.strokeStyle = style === 'emerald' ? 'rgba(0, 232, 162, 0.05)' : (style === 'blue' ? 'rgba(90, 180, 255, 0.05)' : 'rgba(255, 255, 255, 0.03)');
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 60) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
    }

    // Border
    ctx.strokeStyle = style === 'emerald' ? '#00e8a2' : (style === 'blue' ? '#5ab4ff' : '#ffffff20');
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px Assistant, Syne, sans-serif';
    ctx.textAlign = 'center';
    
    const words = text.split(' ');
    let line = '';
    let y = 300;
    const maxWidth = canvas.width - 200;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line, canvas.width / 2, y);
        line = words[n] + ' ';
        y += 60;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, canvas.width / 2, y);

    // Source
    ctx.fillStyle = style === 'emerald' ? '#00e8a2' : (style === 'blue' ? '#5ab4ff' : '#8e9ab8');
    ctx.font = '300 24px IBM Plex Mono, monospace';
    ctx.fillText(`// ${t.source.toUpperCase()}: ${source}`, canvas.width / 2, canvas.height - 150);
    
    // Logo
    ctx.font = 'bold 32px Syne, sans-serif';
    ctx.fillText(t.brand.toUpperCase(), canvas.width / 2, 120);
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `mberesheet-quote-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1100] bg-bg/95 backdrop-blur-xl flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-bg-2 border border-emerald-primary/30 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl"
      >
        <div className="p-4 bg-bg-3 border-b border-white/5 flex items-center justify-between">
          <div className="font-mono text-[10px] text-emerald-primary tracking-widest uppercase">{t.quoteGen}</div>
          <button onClick={onClose} className="text-text-3 hover:text-text-1"><X size={18} /></button>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <canvas ref={canvasRef} width={1080} height={1080} className="w-full aspect-square rounded-lg shadow-inner bg-black" />
          </div>
          <div className="space-y-6">
            <div>
              <label className="block font-mono text-[10px] text-text-3 mb-2 uppercase">{t.style}</label>
              <div className="flex gap-2">
                {['dark', 'emerald', 'blue'].map(s => (
                  <button 
                    key={s} 
                    onClick={() => setStyle(s as any)}
                    className={`px-3 py-1.5 rounded font-mono text-[10px] border transition-all ${style === s ? 'bg-emerald-primary/10 border-emerald-primary text-emerald-primary' : 'bg-bg-3 border-white/5 text-text-3'}`}
                  >
                    {s.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block font-mono text-[10px] text-text-3 mb-2 uppercase">{t.text}</label>
              <textarea 
                className="w-full bg-bg-3 border border-white/5 rounded p-3 text-sm font-serif h-32 outline-none focus:border-emerald-primary/50"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <button onClick={downloadImage} className="flex-1 bg-emerald-primary text-bg font-bold py-3 rounded flex items-center justify-center gap-2 hover:bg-emerald-secondary transition-colors">
                <Download size={18} /> {t.download}
              </button>
              <button 
                onClick={() => { navigator.clipboard.writeText(text); alert(t.copied); }}
                className="px-4 bg-bg-3 border border-white/5 rounded text-text-1 hover:border-emerald-primary/30 transition-colors"
              >
                <Copy size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={`inline-block font-mono text-xs tracking-wider px-2 py-1 rounded-sm border ${className}`}>
    {children}
  </span>
);

const SectionHeader = ({ ey, title, desc, accent }: { ey: string; title: string; desc?: string; accent: 'em' | 'bl' }) => (
  <div className="mb-12">
    <div className={`font-mono text-xs font-bold tracking-[0.2em] uppercase mb-3 flex items-center gap-3 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>
      {ey}
      <div className={`flex-1 max-w-[80px] h-px ${accent === 'em' ? 'bg-emerald-primary/20' : 'bg-blue-primary/20'}`} />
    </div>
    <h2 className="text-2xl md:text-5xl font-extrabold leading-tight mb-4">{title}</h2>
    {desc && <p className="font-serif text-text-2 text-sm md:text-base max-w-xl leading-relaxed">{desc}</p>}
  </div>
);

const EvidenceCard = ({ card, accent, onQuote, t, isRtl }: { card: Card; accent: 'em' | 'bl'; onQuote: (text: string, source: string) => void; t: any; isRtl: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`bg-bg-2 border border-white/5 rounded-lg overflow-hidden transition-colors duration-300 ${isOpen ? (accent === 'em' ? 'border-emerald-primary/30' : 'border-blue-primary/30') : ''}`}>
      <div 
        className={`flex flex-col md:flex-row items-start justify-between gap-4 md:gap-6 p-4 md:p-6 bg-bg-3/50 cursor-pointer hover:bg-bg-4 transition-colors select-none ${isRtl ? 'md:flex-row-reverse' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={`w-full md:flex-1 ${isRtl ? 'text-right' : 'text-left'} mb-2 md:mb-0`}>
          <div className="font-mono text-[10px] text-text-2 mb-1 tracking-widest uppercase">{card.id}</div>
          <h3 className="text-base md:text-lg font-bold leading-tight">{card.title}</h3>
        </div>
        <div className={`flex flex-row md:flex-col w-full md:w-auto justify-between md:justify-start ${isRtl ? 'md:items-start' : 'md:items-end'} gap-2 shrink-0`}>
          <Badge className={card.bc}>{card.badge}</Badge>
          <motion.div 
            animate={{ rotate: isOpen ? 45 : 0 }}
            className={`text-2xl font-mono leading-none w-6 text-center ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}
          >
            <Plus size={20} />
          </motion.div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className={`grid grid-cols-1 md:grid-cols-2 border-t border-white/5 ${isRtl ? 'md:grid-cols-reverse' : ''}`}>
              <div className={`p-6 md:p-8 bg-bg-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className={`font-mono text-xs font-bold tracking-widest uppercase text-red-primary mb-4 flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-1.5 h-1.5 rounded-full bg-red-primary" /> {t.claim}
                </div>
                <div className="font-serif text-sm text-text-2 leading-relaxed">
                  <div className="markdown-body">
                    <ReactMarkdown>{card.myth}</ReactMarkdown>
                  </div>
                </div>
              </div>
              <div className={`p-6 md:p-8 bg-bg-1 border-t md:border-t-0 ${isRtl ? 'md:border-r-2' : 'md:border-l-2'} ${accent === 'em' ? 'border-emerald-primary' : 'border-blue-primary'} ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className={`font-mono text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'} ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${accent === 'em' ? 'bg-emerald-primary' : 'bg-blue-primary'}`} /> {t.reality}
                </div>
                <div className="font-serif text-sm text-text-2 leading-relaxed">
                  <div className="markdown-body">
                    <ReactMarkdown>{card.reality}</ReactMarkdown>
                  </div>
                </div>
                
                {card.dd && (
                  <div className={`mt-6 p-5 bg-bg-4 rounded ${isRtl ? 'border-l-2' : 'border-r-2'} ${accent === 'em' ? 'border-emerald-primary' : 'border-blue-primary'}`}>
                    <div className={`font-mono text-xs font-bold tracking-widest uppercase mb-3 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>{t.deepDive}</div>
                    <div className="font-serif text-[13px] text-text-2 leading-relaxed">
                      <div className="markdown-body">
                        <ReactMarkdown>{card.dd}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className={`mt-6 p-4 bg-bg-5 rounded-sm ${isRtl ? 'border-r-2' : 'border-l-2'} ${accent === 'em' ? 'border-emerald-dark' : 'border-blue-primary/30'}`}>
                  <div className={`font-mono text-[10px] font-bold tracking-widest uppercase mb-2 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>{t.sources}</div>
                  <ul className="space-y-1">
                    {card.sources.map((src, i) => (
                      <li key={i} className={`font-mono text-[10px] text-text-3 flex items-start gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <span className={accent === 'em' ? 'text-emerald-dark' : 'text-blue-primary/40'}>{isRtl ? '←' : '→'}</span>
                        <div className="markdown-source">
                          <ReactMarkdown components={{
                            p: 'span',
                            a: ({node, ...props}) => <a {...props} className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer" />
                          }}>
                            {src}
                          </ReactMarkdown>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            <div className={`p-6 border-t border-white/5 bg-gradient-to-r ${accent === 'em' ? 'from-emerald-primary/5' : 'from-blue-primary/5'} to-transparent flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className={`flex-1 ${isRtl ? 'ml-4 text-right' : 'mr-4 text-left'}`}>
                <div className={`font-mono text-xs font-bold tracking-widest uppercase mb-2 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>{t.reflection}</div>
                <p className="font-serif text-sm text-text-1 italic leading-relaxed">"{card.reflection}"</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onQuote(card.reflection, card.id); }}
                className={`p-3 rounded-full border border-white/10 hover:border-emerald-primary/30 transition-all ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}
                title={t.quoteGen}
              >
                <Download size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const RebuttalCard = ({ rebuttal, accent, t, isRtl }: { rebuttal: Rebuttal; accent: 'em' | 'bl'; t: any; isRtl: boolean }) => (
  <div className={`bg-bg-3 border border-white/5 rounded-lg overflow-hidden hover:border-emerald-primary/30 transition-all duration-300 group ${isRtl ? 'text-right' : 'text-left'}`}>
    <div className="p-6 bg-bg-4 border-b border-white/5">
      <div className={`font-mono text-xs font-bold text-red-primary tracking-widest uppercase mb-2`}>{t.commonClaim}</div>
      <h4 className="text-base font-bold leading-tight">{rebuttal.claim}</h4>
    </div>
    <div className="p-6">
      <ul className="space-y-4">
        {rebuttal.pts.map((pt, i) => (
          <li key={i} className={`font-serif text-sm text-text-2 leading-relaxed flex gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <span className="font-mono text-[11px] font-bold text-emerald-primary bg-emerald-primary/10 rounded-sm w-6 h-6 flex items-center justify-center shrink-0">
              {i + 1}
            </span>
            <div className="markdown-body">
              <ReactMarkdown>{pt}</ReactMarkdown>
            </div>
          </li>
        ))}
      </ul>
      <div className={`mt-6 p-4 bg-bg-5 ${isRtl ? 'border-r-2' : 'border-l-2'} border-amber-primary rounded-sm`}>
        <div className="font-mono text-[9px] text-amber-primary tracking-widest uppercase mb-1">{t.fallacy}</div>
        <div className="text-sm font-bold">{rebuttal.fallacy}</div>
      </div>
    </div>
  </div>
);

const GlossaryCard = ({ item, accent, isRtl }: { item: GlossaryItem; accent: 'em' | 'bl'; isRtl: boolean }) => (
  <div className={`bg-bg-2 border border-white/5 rounded-lg p-7 hover:border-emerald-primary/30 transition-all duration-300 ${isRtl ? 'text-right' : 'text-left'}`}>
    <h4 className={`font-mono text-lg mb-1 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>{item.term}</h4>
    <div className="font-mono text-xs text-text-2 mb-4 tracking-wider uppercase">{item.sub}</div>
    <div className="font-serif text-sm text-text-2 leading-relaxed">
      <div className="markdown-body">
        <ReactMarkdown>{item.def}</ReactMarkdown>
      </div>
    </div>
  </div>
);

const ForensicAnalysisView = ({ forensics, accent, t, isRtl }: { forensics: any; accent: 'em' | 'bl'; t: any; isRtl: boolean }) => {
  if (!forensics) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`space-y-16 pb-20 ${accent === 'em' ? 'em-accent' : 'bl-accent'}`}>
      {/* Textual Parallelism */}
      <section>
        <SectionHeader 
          ey={t.forensics} 
          title={t.textualParallelism} 
          desc={isRtl ? "השוואה לשונית ותמטית ישירה בין מקורות חיצוניים לטקסטים מקראיים." : "Direct linguistic and thematic comparison between external sources and biblical texts."}
          accent={accent}
        />
        <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-bg-2">
          {/* Header - Hidden on mobile */}
          <div className={`hidden md:grid grid-cols-2 bg-bg-3 font-mono text-xs font-bold uppercase tracking-widest text-text-1 border-b border-white/10 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`px-6 py-4 ${isRtl ? 'border-l' : 'border-r'} border-white/5`}>
              {isRtl ? 'מקור חיצוני קדום' : 'Ancient External Source'}
            </div>
            <div className="px-6 py-4">
              {isRtl ? 'טקסט מקראי מאוחר' : 'Later Biblical Text'}
            </div>
          </div>
          
          {/* Body */}
          <div className="divide-y divide-white/5">
            {forensics.parallelism.map((p: any, i: number) => (
              <div key={i} className={`grid grid-cols-1 md:grid-cols-2 hover:bg-white/5 transition-colors group ${isRtl ? 'text-right' : 'text-left'}`}>
                {/* Source Column */}
                <div className={`px-6 py-6 md:${isRtl ? 'border-l' : 'border-r'} border-b md:border-b-0 border-white/5`}>
                  <div className={`flex items-center justify-between mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className={`font-medium ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>{p.source}</span>
                    {p.sourceDate && (
                      <span className="font-mono text-xs font-bold text-text-2 bg-white/5 px-2 py-1 rounded">{p.sourceDate}</span>
                    )}
                  </div>
                  <p className="font-serif text-lg leading-relaxed italic text-text-2" dangerouslySetInnerHTML={{__html: `"${p.sourceText}"`}}></p>
                </div>
                
                {/* Biblical Column */}
                <div className="px-6 py-6 bg-bg-3/50 group-hover:bg-transparent transition-colors">
                  <div className={`flex items-center justify-between mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="font-medium text-amber-primary">{p.biblical}</span>
                    {p.biblicalDate && (
                      <span className="font-mono text-xs font-bold text-text-2 bg-white/5 px-2 py-1 rounded">{p.biblicalDate}</span>
                    )}
                  </div>
                  <p className="font-serif text-lg leading-relaxed text-text-1" dangerouslySetInnerHTML={{__html: `"${p.biblicalText}"`}}></p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-4">
          <span className="text-xs font-mono font-bold text-text-1 bg-bg-2 px-3 py-1.5 rounded border border-white/5 tracking-wider uppercase">
            {isRtl ? 'ניתוח בלשני מוכיח תלות ספרותית ישירה' : 'Linguistic analysis proves direct literary dependence'}
          </span>
        </div>
      </section>

      {/* Chronological Analysis */}
      <section>
        <div className={`font-mono text-xs font-bold tracking-[0.2em] uppercase mb-8 flex items-center gap-4 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'} ${isRtl ? 'flex-row-reverse' : ''}`}>
          {t.chronologicalAnalysis}
          <div className={`flex-1 h-px ${accent === 'em' ? 'bg-emerald-primary/20' : 'bg-blue-primary/20'}`} />
        </div>
        <div className="bg-white/5 p-8 rounded-xl border border-white/10">
          <p className="font-serif text-xl leading-relaxed text-text-2">{forensics.chronology}</p>
        </div>
      </section>

      {/* Physical Evidence */}
      <section>
        <div className={`font-mono text-xs font-bold tracking-[0.2em] uppercase mb-8 flex items-center gap-4 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'} ${isRtl ? 'flex-row-reverse' : ''}`}>
          {t.physicalEvidence}
          <div className={`flex-1 h-px ${accent === 'em' ? 'bg-emerald-primary/20' : 'bg-blue-primary/20'}`} />
        </div>
        <div className="bg-white/5 p-8 rounded-xl border border-white/10">
          <p className="font-serif text-xl leading-relaxed text-text-2">{forensics.physicalEvidence}</p>
        </div>
      </section>

      {/* Academic Sources */}
      <section>
        <div className={`font-mono text-xs font-bold tracking-[0.2em] uppercase mb-8 flex items-center gap-4 ${accent === 'em' ? 'text-emerald-primary' : 'text-blue-primary'} ${isRtl ? 'flex-row-reverse' : ''}`}>
          {t.academicSources}
          <div className={`flex-1 h-px ${accent === 'em' ? 'bg-emerald-primary/20' : 'bg-blue-primary/20'}`} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {forensics.additionalSources.map((src: string, i: number) => (
            <div key={i} className="p-4 bg-white/5 rounded-lg border border-white/5 font-mono text-xs text-text-3 hover:text-text-1 transition-colors markdown-source">
              <ReactMarkdown components={{
                p: 'span',
                a: ({node, ...props}) => <a {...props} className="text-emerald-primary hover:text-emerald-secondary underline" target="_blank" rel="noopener noreferrer" />
              }}>
                {src}
              </ReactMarkdown>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [currentModule, setCurrentModule] = useState<Module | null>(null);
  const [activeTab, setActiveTab] = useState('Evidence');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showMasterTimeline, setShowMasterTimeline] = useState(false);
  const [showFloodSimulator, setShowFloodSimulator] = useState(false);
  const [showExodusSimulator, setShowExodusSimulator] = useState(false);
  const [showEvolutionSimulator, setShowEvolutionSimulator] = useState(false);
  const [showGodEvolutionSimulator, setShowGodEvolutionSimulator] = useState(false);
  const [showDeepTimeSimulator, setShowDeepTimeSimulator] = useState(false);
  const [showComparativeMythology, setShowComparativeMythology] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteData, setQuoteData] = useState({ text: '', source: '' });
  const [lang, setLang] = useState<'en' | 'he'>('en');

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'he';

  useEffect(() => {
    if (chatMessages.length === 0) {
      setChatMessages([{ role: 'bot', text: t.aiInitial }]);
    }
  }, [lang]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const handleQuote = (text: string, source: string) => {
    setQuoteData({ text, source });
    setIsQuoteOpen(true);
  };

  const handleSendChat = async () => {
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const systemInstruction = lang === 'he' 
        ? `אתה עוזר המחקר "מִבְּרֵאשִׁית AI", פרויקט המנתח נרטיבים מקראיים אל מול ראיות מדעיות.
           השתמש בטון רשמי, אקדמי ופורנזי.
           בסס את תשובותיך על ההקשר של 8 המודולים המסופקים:
           1. בריאה (קוסמולוגיה, פיזיקה, גנטיקה)
           2. המבול (הנדסה, ביוגיאוגרפיה, גיאולוגיה)
           3. אבולוציה (ביולוגיה מולקולרית, פליאונטולוגיה)
           4. ארכיאולוגיה (יציאת מצרים, יריחו, אנכרוניזמים)
           5. בעיית הרוע (תיאודיציה, אפיקורוס)
           6. מוסר מקראי (עבדות, רצח עם)
           7. מקור הדת (פסיכולוגיה, סוציולוגיה)
           8. מיתולוגיה משווה (תלות ספרותית, המזרח הקדום).
           ציין תמיד לאיזה מודול או כרטיס ראיות המידע שלך מתייחס במידת האפשר.
           היה תמציתי אך יסודי. מודולים נוכחיים במסד הנתונים: ${JSON.stringify(MODULES.map(m => ({ id: m.id, title: m.he?.hero.title || m.hero.title })))}
           השב בשפה העברית.`
        : `You are Mberesheet AI, a forensic research assistant for a project that dissects Biblical narratives against scientific evidence. 
           Use a formal, academic, and forensic tone. 
           Base your answers on the context of the 8 modules provided: 
           1. Creation (Cosmology, Physics, Genetics)
           2. Flood (Engineering, Biogeography, Geology)
           3. Evolution (Molecular Biology, Paleontology)
           4. Archaeology (Exodus, Jericho, Anachronisms)
           5. Problem of Evil (Theodicy, Epicurus)
           6. Biblical Morality (Slavery, Genocide)
           7. Origin of Religion (Psychology, Sociology)
           8. Comparative Mythology (Literary dependency, Ancient Near East).
           Always cite which module or evidence card your information relates to if possible. 
           Be concise but thorough. Current modules in database: ${JSON.stringify(MODULES.map(m => ({ id: m.id, title: m.hero.title })))}
           Respond in English.`;

      const model = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: systemInstruction
        }
      });
      
      const response = await model;
      setChatMessages(prev => [...prev, { role: 'bot', text: response.text || t.aiNoProcess }]);
    } catch (error) {
      console.error(error);
      setChatMessages(prev => [...prev, { role: 'bot', text: t.aiError }]);
    } finally {
      setIsTyping(false);
    }
  };

  const filteredResults = searchQuery.length > 2 ? MODULES.flatMap(m => {
    const cards = m.cards.filter(c => 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.myth.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.reality.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const heCards = m.he?.cards.filter(c => 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.myth.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.reality.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];
    
    // Combine and deduplicate by card ID
    const foundCardIds = new Set([...cards.map(c => c.id), ...heCards.map(c => c.id)]);
    return Array.from(foundCardIds).map(id => {
      const card = m.cards.find(c => c.id === id)!;
      const heCard = m.he?.cards.find(c => c.id === id);
      return {
        module: m,
        card: (lang === 'he' && heCard) ? { ...card, ...heCard } : card
      };
    });
  }) : [];

  return (
    <div className={`min-h-screen bg-bg text-text-1 font-sans selection:bg-emerald-primary/30 selection:text-white ${isRtl ? 'font-hebrew' : ''}`}>
      
      {/* --- Atmospheric Elements --- */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 dg-grid opacity-20" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-primary/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-primary/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* --- Overlay Search --- */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-bg/95 backdrop-blur-xl overflow-y-auto"
          >
            <div className="sticky top-0 bg-bg/90 border-b border-white/5 p-6 flex items-center gap-6">
              <button onClick={() => setIsSearchOpen(false)} className="text-emerald-primary font-mono text-xs flex items-center gap-2 hover:opacity-60 transition-opacity">
                <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} /> {t.back}
              </button>
              <div className="flex-1 flex items-center bg-bg-3 border border-emerald-primary/30 rounded px-4 gap-3">
                <Search size={18} className="text-text-3" />
                <input 
                  autoFocus
                  className="flex-1 bg-transparent border-none outline-none py-3 font-mono text-sm"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto p-8">
              {searchQuery.length > 2 ? (
                <div className="space-y-4">
                  <div className="font-mono text-[10px] text-text-3 mb-6 uppercase tracking-widest">
                    {t.foundResults.replace('{n}', filteredResults.length.toString()).replace('{q}', searchQuery)}
                  </div>
                  {filteredResults.map((res, i) => (
                    <div 
                      key={i}
                      onClick={() => {
                        setCurrentModule(res.module);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="bg-bg-2 border border-white/5 p-6 rounded-lg cursor-pointer hover:border-emerald-primary/30 hover:translate-x-1 transition-all group relative overflow-hidden"
                    >
                      <div className={`absolute ${isRtl ? 'right-0' : 'left-0'} top-0 bottom-0 w-1 ${res.module.ac === 'em' ? 'bg-emerald-primary' : 'bg-blue-primary'}`} />
                      <div className={`font-mono text-[9px] mb-1 uppercase tracking-widest ${res.module.ac === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>
                        {(lang === 'he' && res.module.he) ? res.module.he.badge : res.module.badge}
                      </div>
                      <h4 className="text-lg font-bold mb-2">{res.card.title}</h4>
                      <p className="font-serif text-sm text-text-2 line-clamp-2 leading-relaxed">{res.card.reality.replace(/<[^>]*>/g, '')}</p>
                    </div>
                  ))}
                  {filteredResults.length === 0 && (
                    <div className="text-center py-20">
                      <div className="text-4xl mb-4 opacity-20">⌕</div>
                      <p className="text-text-3 font-serif italic">{t.noResults}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-20 opacity-30">
                  <p className="font-mono text-xs tracking-widest">{t.typeToSearch}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-xl border-b border-white/5 h-14 flex items-center px-6 gap-4">
        <button 
          onClick={() => setCurrentModule(null)}
          className={`font-mono text-[11px] text-emerald-primary tracking-wider ${isRtl ? 'border-l' : 'border-r'} border-white/5 ${isRtl ? 'pl-6 ml-2' : 'pr-6 mr-2'} hover:opacity-60 transition-opacity flex items-center gap-2`}
        >
          <ArrowLeft size={14} className={isRtl ? 'rotate-180' : ''} /> {t.brand}
        </button>
        
        {currentModule && (
          <>
            <Badge className={currentModule.ac === 'em' ? 'bg-emerald-primary/10 text-emerald-primary border-emerald-primary/20' : 'bg-blue-primary/10 text-blue-primary border-blue-primary/20'}>
              {currentModule.badge}
            </Badge>
            <div className="flex-1 flex items-center overflow-x-auto no-scrollbar">
              {['Evidence', 'Rebuttals', ...(currentModule.forensics || (currentModule.he && currentModule.he.forensics) ? ['Forensics'] : []), 'Glossary', 'Verdict'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 h-14 text-xs font-medium transition-colors relative shrink-0 ${activeTab === tab ? (currentModule.ac === 'em' ? 'text-emerald-primary' : 'text-blue-primary') : 'text-text-3 hover:text-text-1'}`}
                >
                  {t[tab.toLowerCase() as keyof typeof t]}
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="activeTab"
                      className={`absolute bottom-0 left-0 right-0 h-0.5 ${currentModule.ac === 'em' ? 'bg-emerald-primary' : 'bg-blue-primary'}`} 
                    />
                  )}
                </button>
              ))}
            </div>
          </>
        )}

        <button 
          onClick={() => setLang(lang === 'en' ? 'he' : 'en')}
          className="ml-auto px-3 py-1 rounded border border-white/10 text-[10px] font-mono hover:border-emerald-primary/30 transition-all flex items-center gap-2"
        >
          <Globe size={12} className="text-emerald-primary" />
          {lang === 'en' ? 'HE' : 'EN'}
        </button>
      </nav>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {!currentModule ? (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center p-4 md:p-8 text-center relative overflow-hidden"
            >
              <div className="relative z-10 max-w-4xl w-full">
                <Badge className="bg-emerald-primary/5 text-emerald-primary border-emerald-primary/20 mb-8 px-4 py-1.5">
                  {t.copyright}
                </Badge>
                
                <h1 className="text-4xl sm:text-5xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] md:leading-[0.85] mb-8 break-words max-w-full">
                  <span className="bg-gradient-to-br from-white via-white to-emerald-primary bg-clip-text text-transparent">
                    {t.brand}
                  </span>
                  <span className="block text-xl md:text-2xl font-normal font-serif text-text-2 mt-4 tracking-normal">
                    {t.tagline}
                  </span>
                </h1>
                
                <p className="text-text-2 font-serif text-lg max-w-xl mx-auto leading-relaxed mb-12">
                  {t.description}
                </p>

                <div 
                  onClick={() => setIsSearchOpen(true)}
                  className="max-w-lg mx-auto bg-bg-3 border border-white/5 rounded-lg p-4 flex items-center gap-4 cursor-text hover:border-emerald-primary/30 transition-all mb-8 group"
                >
                  <Search size={20} className="text-text-3 group-hover:text-emerald-primary transition-colors" />
                  <span className="text-text-3 font-mono text-sm">{t.searchHint}</span>
                </div>

                <div className="flex justify-center gap-4 mb-16 flex-wrap">
                  <button
                    onClick={() => setShowMasterTimeline(true)}
                    className="px-6 py-3 rounded-full border border-white/10 hover:border-emerald-primary/50 bg-bg-2 hover:bg-bg-3 transition-all flex items-center gap-3 group"
                  >
                    <Clock size={18} className="text-emerald-primary group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-text-2 group-hover:text-emerald-primary transition-colors">
                      {isRtl ? 'ציר הזמן המאסטר' : 'OPEN MASTER TIMELINE'}
                    </span>
                  </button>

                  <button
                    onClick={() => setShowFloodSimulator(true)}
                    className="px-6 py-3 rounded-full border border-white/10 hover:border-blue-500/50 bg-bg-2 hover:bg-bg-3 transition-all flex items-center gap-3 group"
                  >
                    <Droplets size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-text-2 group-hover:text-blue-500 transition-colors">
                      {isRtl ? 'סימולטור המבול' : 'FLOOD SIMULATOR'}
                    </span>
                  </button>

                  <button
                    onClick={() => setShowExodusSimulator(true)}
                    className="px-6 py-3 rounded-full border border-white/10 hover:border-orange-500/50 bg-bg-2 hover:bg-bg-3 transition-all flex items-center gap-3 group"
                  >
                    <Footprints size={18} className="text-orange-500 group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-text-2 group-hover:text-orange-500 transition-colors">
                      {isRtl ? 'אתגר יציאת מצרים' : 'EXODUS CHALLENGE'}
                    </span>
                  </button>

                  <button
                    onClick={() => setShowEvolutionSimulator(true)}
                    className="px-6 py-3 rounded-full border border-white/10 hover:border-emerald-500/50 bg-bg-2 hover:bg-bg-3 transition-all flex items-center gap-3 group"
                  >
                    <Dna size={18} className="text-emerald-500 group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-text-2 group-hover:text-emerald-500 transition-colors">
                      {isRtl ? 'סימולטור אבולוציה' : 'EVOLUTION SIMULATOR'}
                    </span>
                  </button>

                  <button
                    onClick={() => setShowGodEvolutionSimulator(true)}
                    className="px-6 py-3 rounded-full border border-white/10 hover:border-amber-500/50 bg-bg-2 hover:bg-bg-3 transition-all flex items-center gap-3 group"
                  >
                    <Landmark size={18} className="text-amber-500 group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-text-2 group-hover:text-amber-500 transition-colors">
                      {isRtl ? 'האבולוציה של אלוהים' : 'EVOLUTION OF GOD'}
                    </span>
                  </button>

                  <button
                    onClick={() => setShowDeepTimeSimulator(true)}
                    className="px-6 py-3 rounded-full border border-white/10 hover:border-purple-500/50 bg-bg-2 hover:bg-bg-3 transition-all flex items-center gap-3 group"
                  >
                    <Clock size={18} className="text-purple-500 group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-text-2 group-hover:text-purple-500 transition-colors">
                      {isRtl ? 'סימולטור גיל היקום' : 'DEEP TIME SIMULATOR'}
                    </span>
                  </button>

                  <button
                    onClick={() => setShowComparativeMythology(true)}
                    className="px-6 py-3 rounded-full border border-white/10 hover:border-pink-500/50 bg-bg-2 hover:bg-bg-3 transition-all flex items-center gap-3 group"
                  >
                    <ScrollText size={18} className="text-pink-500 group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-text-2 group-hover:text-pink-500 transition-colors">
                      {isRtl ? 'מכונת הזמן של המיתולוגיות' : 'COMPARATIVE MYTHOLOGY'}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                  {MODULES.map(mod => {
                    const m = (lang === 'he' && mod.he) ? { ...mod, ...mod.he, hero: { ...mod.hero, ...mod.he.hero } } : mod;
                    return (
                      <motion.div
                        key={mod.id}
                        whileHover={{ y: -5 }}
                        onClick={() => setCurrentModule(mod)}
                        className={`bg-bg-2 border border-white/5 p-8 rounded-lg cursor-pointer hover:border-${mod.ac === 'em' ? 'emerald' : 'blue'}-primary/30 transition-all group relative overflow-hidden`}
                      >
                        <div className={`absolute top-0 left-0 right-0 h-1 ${mod.ac === 'em' ? 'bg-emerald-primary' : 'bg-blue-primary'}`} />
                        <div className={`font-mono text-[10px] tracking-widest mb-2 ${mod.ac === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>
                          // {mod.id.toUpperCase()}
                        </div>
                        <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">{m.hero.title.replace(/<[^>]*>/g, '')}</h3>
                        <p className="text-text-2 font-serif text-sm leading-relaxed mb-6 line-clamp-3">{m.hero.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {m.hero.stats.slice(0, 2).map((s, i) => (
                            <Badge key={i} className={mod.ac === 'em' ? 'bg-emerald-primary/5 text-emerald-primary border-emerald-primary/10' : 'bg-blue-primary/5 text-blue-primary border-blue-primary/10'}>
                              {s.n} {s.l}
                            </Badge>
                          ))}
                        </div>
                        <div className={`absolute bottom-8 ${isRtl ? 'left-8' : 'right-8'} text-xs font-bold font-mono tracking-widest opacity-60 group-hover:opacity-100 transition-all group-hover:translate-x-2`}>
                          {t.openModule}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (() => {
            const m = (lang === 'he' && currentModule.he) ? { 
              ...currentModule, 
              ...currentModule.he, 
              hero: { ...currentModule.hero, ...currentModule.he.hero },
              cards: currentModule.cards.map(c => ({ ...c, ...(currentModule.he?.cards.find(hc => hc.id === c.id) || {}) })),
              rebuttals: currentModule.rebuttals.map(r => ({ ...r, ...(currentModule.he?.rebuttals.find(hr => hr.id === r.id) || {}) })),
              glossary: currentModule.he.glossary || currentModule.glossary,
              verdict: { ...currentModule.verdict, ...currentModule.he.verdict },
              forensics: currentModule.he.forensics || currentModule.forensics,
              timeline: currentModule.he.timeline || currentModule.timeline,
              artifacts: currentModule.he.artifacts || currentModule.artifacts
            } : currentModule;
            return (
              <motion.div 
                key={currentModule.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pb-20"
              >
                <ProgressBar activeTab={activeTab} accent={m.ac} t={t} isRtl={isRtl} hasForensics={!!m.forensics} hasTimeline={!!m.timeline} hasArtifacts={!!m.artifacts} hasMap={!!m.map} onTabChange={setActiveTab} />
                
                {/* --- Module Hero --- */}
                <div className="relative min-h-[60vh] md:min-h-[70vh] flex flex-col items-center justify-center p-6 md:p-8 text-center overflow-hidden border-b border-white/5">
                  <div className={`absolute inset-0 dg-grid opacity-40 ${m.ac === 'em' ? 'dg-grid' : 'bg-blue-primary/5'}`} />
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[100px] animate-pulse-slow pointer-events-none ${m.ac === 'em' ? 'bg-emerald-primary/5' : 'bg-blue-primary/5'}`} />
                  
                  <div className="relative z-10 max-w-4xl">
                    <Badge className={m.ac === 'em' ? 'bg-emerald-primary/5 text-emerald-primary border-emerald-primary/20 mb-8' : 'bg-blue-primary/5 text-blue-primary border-blue-primary/20 mb-8'}>
                      {m.hero.ey}
                    </Badge>
                    <h2 className="text-4xl md:text-8xl font-extrabold tracking-tighter leading-tight md:leading-[0.9] mb-8 break-words max-w-full">
                      <span className={m.ac === 'em' ? 'bg-gradient-to-br from-white to-emerald-primary bg-clip-text text-transparent' : 'bg-gradient-to-br from-white to-blue-primary bg-clip-text text-transparent'}>
                        {m.hero.title.replace(/<[^>]*>/g, '')}
                      </span>
                    </h2>
                    <p className="text-text-2 font-serif text-lg max-w-2xl mx-auto leading-relaxed mb-12">
                      {m.hero.desc}
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-12">
                      {m.hero.stats.map((s, i) => (
                        <div key={i} className="text-center">
                          <div className={`text-3xl font-mono font-bold mb-1 ${m.ac === 'em' ? 'text-emerald-primary' : 'text-blue-primary'}`}>{s.n}</div>
                          <div className="text-xs font-bold font-mono text-text-2 tracking-[0.2em] uppercase">{s.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* --- Module Content --- */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 md:pt-20">
                  {activeTab === 'Evidence' && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                      <SectionHeader 
                        ey={t.forensicCards} 
                        title={t.cumulativeEvidence} 
                        desc={t.evidenceDesc}
                        accent={m.ac}
                      />
                      <div className="grid grid-cols-1 gap-4">
                        {m.cards.map(card => (
                          <EvidenceCard key={card.id} card={card} accent={m.ac} onQuote={handleQuote} t={t} isRtl={isRtl} />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'Rebuttals' && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                      <SectionHeader 
                        ey={t.apologeticRebuttals} 
                        title={t.deconstructingDefenses} 
                        desc={t.rebuttalsDesc}
                        accent={m.ac}
                      />
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {m.rebuttals.map(reb => (
                          <RebuttalCard key={reb.id} rebuttal={reb} accent={m.ac} t={t} isRtl={isRtl} />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'Forensics' && (
                    <ForensicAnalysisView forensics={m.forensics} accent={m.ac} t={t} isRtl={isRtl} />
                  )}

                  {activeTab === 'Timeline' && m.timeline && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                      <SectionHeader 
                        ey={t.chronologicalAnalysis} 
                        title={t.timeline} 
                        desc={t.timelineDesc}
                        accent={m.ac}
                      />
                      <TimelineView events={m.timeline} isRTL={isRtl} />
                    </motion.div>
                  )}

                  {activeTab === 'Map' && m.map && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                      <SectionHeader 
                        ey={t.location} 
                        title={t.map} 
                        desc={t.mapDesc}
                        accent={m.ac}
                      />
                      <ArchaeologicalMap t={t} isRtl={isRtl} />
                    </motion.div>
                  )}

                  {activeTab === 'Artifacts' && m.artifacts && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                      <SectionHeader 
                        ey={t.physicalEvidence} 
                        title={t.artifacts} 
                        desc={t.artifactsDesc}
                        accent={m.ac}
                      />
                      <ArtifactViewer artifacts={m.artifacts} accent={m.ac} t={t} isRtl={isRtl} />
                    </motion.div>
                  )}

                  {activeTab === 'Glossary' && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                      <SectionHeader 
                        ey={t.technicalGlossary} 
                        title={t.terminologyConcepts} 
                        desc={t.glossaryDesc}
                        accent={m.ac}
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {m.glossary.map((item, i) => (
                          <GlossaryCard key={i} item={item} accent={m.ac} isRtl={isRtl} />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'Verdict' && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
                      <div className={`font-mono text-xs font-bold tracking-[0.2em] uppercase mb-8 flex items-center gap-4 ${m.ac === 'em' ? 'text-emerald-primary' : 'text-blue-primary'} ${isRtl ? 'flex-row-reverse' : ''}`}>
                        {t.finalVerdict}
                        <div className={`flex-1 h-px ${m.ac === 'em' ? 'bg-emerald-primary/20' : 'bg-blue-primary/20'}`} />
                      </div>
                      <h2 className="text-4xl md:text-5xl font-extrabold mb-10 leading-tight">{m.verdict.title}</h2>
                      <div className="font-serif text-lg text-text-2 leading-relaxed mb-16">
                        <div className="markdown-body">
                          <ReactMarkdown>{m.verdict.body}</ReactMarkdown>
                        </div>
                      </div>
                      
                      <div className="overflow-x-auto border border-white/5 rounded-lg">
                        <table className={`w-full text-left border-collapse ${isRtl ? 'text-right' : 'text-left'}`}>
                          <thead>
                            <tr className="bg-bg-3">
                              <th className={`p-4 font-mono text-xs font-bold uppercase tracking-widest text-text-2 border-b border-white/5 ${isRtl ? 'text-right' : 'text-left'}`}>{t.biblicalClaim}</th>
                              <th className={`p-4 font-mono text-xs font-bold uppercase tracking-widest text-text-2 border-b border-white/5 ${isRtl ? 'text-right' : 'text-left'}`}>{t.scientificReality}</th>
                              <th className={`p-4 font-mono text-xs font-bold uppercase tracking-widest text-text-2 border-b border-white/5 ${isRtl ? 'text-right' : 'text-left'}`}>{t.discrepancy}</th>
                              <th className={`p-4 font-mono text-xs font-bold uppercase tracking-widest text-text-2 border-b border-white/5 ${isRtl ? 'text-right' : 'text-left'}`}>{t.status}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {m.verdict.rows.map((row, i) => (
                              <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="p-4 font-serif text-sm">{row.claim}</td>
                                <td className="p-4 font-serif text-sm text-text-2">{row.reality}</td>
                                <td className="p-4 font-mono text-xs text-text-3">{row.diff}</td>
                                <td className={`p-4 font-mono text-xs font-bold ${row.status === 'FALSIFIED' ? 'text-red-primary' : 'text-amber-primary'}`}>{row.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </main>

      {/* --- Chatbot --- */}
      <div className={`fixed bottom-8 ${isRtl ? 'left-8' : 'right-8'} z-[600]`}>
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${isChatOpen ? 'bg-bg-3 border-emerald-primary rotate-90' : 'bg-bg-3 border border-emerald-primary/30 hover:bg-emerald-primary hover:text-bg group'}`}
        >
          {isChatOpen ? <X size={24} /> : <MessageSquare size={24} className="group-hover:scale-110 transition-transform" />}
        </button>
        
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className={`absolute bottom-20 ${isRtl ? 'left-0' : 'right-0'} w-[400px] max-w-[calc(100vw-4rem)] bg-bg-1 border border-emerald-primary/30 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[70vh]`}
            >
              <div className="p-4 bg-bg-3 border-b border-white/5 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-primary animate-pulse" />
                <div className="font-mono text-xs font-bold text-emerald-primary tracking-widest uppercase flex-1">{t.aiAssistant}</div>
                <button onClick={() => setIsChatOpen(false)} className="text-text-3 hover:text-text-1 transition-colors"><X size={16} /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px]">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[90%] p-4 rounded-lg font-serif text-sm leading-relaxed ${msg.role === 'user' ? 'bg-emerald-primary/10 border border-emerald-primary/20 text-text-1' : 'bg-bg-3 border border-white/5 text-text-2'}`}>
                      <div className="font-sans font-bold text-xs mb-1 uppercase tracking-wider opacity-70">
                        {msg.role === 'user' ? t.researcher : t.aiName}
                      </div>
                      <div className="markdown-body">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-bg-3 border border-white/5 p-4 rounded-lg flex gap-1 items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-primary animate-bounce" />
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-primary animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-primary animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 border-t border-white/5 bg-bg-2">
                <div className="flex gap-2">
                  <input 
                    className="flex-1 bg-bg-3 border border-white/5 rounded px-4 py-2 text-sm font-serif outline-none focus:border-emerald-primary/50 transition-colors"
                    placeholder={t.askPlaceholder}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  />
                  <button 
                    onClick={handleSendChat}
                    disabled={isTyping || !chatInput.trim()}
                    className="bg-emerald-primary text-bg font-bold px-4 rounded hover:bg-emerald-secondary transition-colors disabled:opacity-30"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showMasterTimeline && (
          <MasterTimeline 
            onClose={() => setShowMasterTimeline(false)} 
            t={t} 
            isRtl={isRtl} 
          />
        )}
        {showFloodSimulator && (
          <FloodSimulator 
            onClose={() => setShowFloodSimulator(false)} 
            isRtl={isRtl} 
          />
        )}
        {showExodusSimulator && (
          <ExodusSimulator 
            onClose={() => setShowExodusSimulator(false)} 
            isRtl={isRtl} 
          />
        )}
        {showEvolutionSimulator && (
          <EvolutionSimulator 
            onClose={() => setShowEvolutionSimulator(false)} 
            isRtl={isRtl} 
          />
        )}
        {showGodEvolutionSimulator && (
          <GodEvolutionSimulator 
            onClose={() => setShowGodEvolutionSimulator(false)} 
            isRtl={isRtl} 
          />
        )}
        {showDeepTimeSimulator && (
          <DeepTimeSimulator 
            onClose={() => setShowDeepTimeSimulator(false)} 
            isRtl={isRtl} 
          />
        )}
        {showComparativeMythology && (
          <ComparativeMythology 
            onClose={() => setShowComparativeMythology(false)} 
            isRtl={isRtl} 
          />
        )}
      </AnimatePresence>

      <footer className="relative z-10 border-t border-white/5 py-12 px-8 text-center bg-bg-1">
        <div className="font-mono text-xs text-text-2 tracking-[0.2em] uppercase mb-4">
          {t.copyright}
        </div>
        <p className="font-serif text-sm text-text-2 italic max-w-lg mx-auto leading-relaxed">
          {t.footerQuote}
        </p>
      </footer>

      <QuoteGenerator 
        isOpen={isQuoteOpen} 
        onClose={() => setIsQuoteOpen(false)} 
        initialText={quoteData.text} 
        source={quoteData.source}
        t={t}
      />
    </div>
  );
}

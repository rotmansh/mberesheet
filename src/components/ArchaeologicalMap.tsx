import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Tooltip, LayersControl, LayerGroup, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Map as MapIcon, Layers, Calendar, AlertTriangle } from 'lucide-react';

// Fix Leaflet default icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons
const siteIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const biblicalIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const anachronismIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'archaeological' | 'biblical' | 'anachronism';
  period: string;
  desc: string;
  evidence: string;
  he?: {
    name: string;
    period: string;
    desc: string;
    evidence: string;
  }
}

interface RoutePoint {
  lat: number;
  lng: number;
}

const LOCATIONS: Location[] = [
  {
    id: 'jericho',
    name: 'Jericho (Tell es-Sultan)',
    lat: 31.8700,
    lng: 35.4444,
    type: 'archaeological',
    period: 'Late Bronze Age (c. 1400 BCE)',
    desc: 'The site of the biblical battle of Jericho.',
    evidence: 'Archaeological excavations (Kathleen Kenyon) show the city was abandoned and unfortified during the supposed time of Joshua (c. 1400-1200 BCE). No walls existed to fall down.',
    he: {
      name: 'יריחו (תל א-סולטאן)',
      period: 'תקופת הברונזה המאוחרת (כ-1400 לפנה"ס)',
      desc: 'אתר הקרב המקראי על יריחו.',
      evidence: 'חפירות ארכיאולוגיות (קתלין קניון) מראות שהעיר הייתה נטושה ולא מבוצרת בתקופתו המשוערת של יהושע (1400-1200 לפנה"ס). לא היו חומות שיכלו ליפול.'
    }
  },
  {
    id: 'ai',
    name: 'Ai (Et-Tell)',
    lat: 31.9167,
    lng: 35.2667,
    type: 'archaeological',
    period: 'Early Bronze / Iron Age I',
    desc: 'Biblical city conquered by Joshua.',
    evidence: 'The site was a ruin ("Ai" means "Ruins") for over 1000 years (c. 2400-1200 BCE). It was unoccupied at the time of the biblical conquest story.',
    he: {
      name: 'העי (א-תל)',
      period: 'ברונזה קדומה / ברזל א\'',
      desc: 'העיר המקראית שנכבשה על ידי יהושע.',
      evidence: 'האתר היה חורבה ("עי" משמעו "עיי חורבות") במשך למעלה מ-1000 שנה (2400-1200 לפנה"ס). הוא לא היה מיושב בזמן סיפור הכיבוש המקראי.'
    }
  },
  {
    id: 'pi-ramesses',
    name: 'Pi-Ramesses',
    lat: 30.798,
    lng: 31.829,
    type: 'biblical',
    period: '13th Century BCE',
    desc: 'Biblical starting point of the Exodus (Rameses).',
    evidence: 'Built by Ramesses II (c. 1279–1213 BCE). Its mention in Exodus suggests a 13th-century setting, contradicting the biblical date of 1446 BCE (1 Kings 6:1).',
    he: {
      name: 'פי-רעמסס',
      period: 'המאה ה-13 לפנה"ס',
      desc: 'נקודת היציאה המקראית של יציאת מצרים (רעמסס).',
      evidence: 'נבנתה על ידי רעמסס השני (1279-1213 לפנה"ס). אזכורה בספר שמות מרמז על רקע מהמאה ה-13, בסתירה לתאריך המקראי של 1446 לפנה"ס (מלכים א\' ו\':1).'
    }
  },
  {
    id: 'kadesh-barnea',
    name: 'Kadesh Barnea (Tell el-Qudeirat)',
    lat: 30.645,
    lng: 34.421,
    type: 'archaeological',
    period: 'Iron Age II (10th Century BCE)',
    desc: 'Site where Israelites stayed for 38 years.',
    evidence: 'Excavations show no settlement before the 10th century BCE (Iron Age II). It was empty during the supposed Exodus period (Late Bronze Age).',
    he: {
      name: 'קדש ברנע (תל אל-קודיראת)',
      period: 'תקופת הברזל ב\' (המאה ה-10 לפנה"ס)',
      desc: 'האתר בו שהו בני ישראל במשך 38 שנה.',
      evidence: 'חפירות מראות שלא היה יישוב לפני המאה ה-10 לפנה"ס. המקום היה ריק בתקופת יציאת מצרים המשוערת (תקופת הברונזה המאוחרת).'
    }
  },
  {
    id: 'edom',
    name: 'Kingdom of Edom',
    lat: 30.3,
    lng: 35.5,
    type: 'anachronism',
    period: 'Iron Age II (c. 800 BCE)',
    desc: 'Kingdom that refused passage to Moses.',
    evidence: 'Archaeological surveys show Edom did not exist as a state until the 8th century BCE, centuries after the supposed Exodus.',
    he: {
      name: 'ממלכת אדום',
      period: 'תקופת הברזל ב\' (כ-800 לפנה"ס)',
      desc: 'הממלכה שסירבה לתת למשה לעבור.',
      evidence: 'סקרים ארכיאולוגיים מראים שאדום לא הייתה קיימת כמדינה עד המאה ה-8 לפנה"ס, מאות שנים אחרי יציאת מצרים המשוערת.'
    }
  },
  {
    id: 'camel-domestication',
    name: 'Timna Valley (Camel Evidence)',
    lat: 29.78,
    lng: 34.98,
    type: 'anachronism',
    period: 'c. 930 BCE',
    desc: 'Evidence for camel domestication.',
    evidence: 'Carbon dating of camel bones in Timna shows camels were not domesticated in the Levant until c. 930 BCE, making patriarchal camel caravans (Abraham, Jacob) anachronistic.',
    he: {
      name: 'בקעת תמנע (ראיות גמלים)',
      period: 'כ-930 לפנה"ס',
      desc: 'ראיות לביות הגמל.',
      evidence: 'תיארוך פחמן של עצמות גמלים בתמנע מראה שגמלים לא בויתו בלבנט עד כ-930 לפנה"ס, מה שהופך את שיירות הגמלים של האבות (אברהם, יעקב) לאנכרוניסטיות.'
    }
  },
  {
    id: 'tel-dan',
    name: 'Tel Dan',
    lat: 33.249,
    lng: 35.652,
    type: 'archaeological',
    period: '9th Century BCE',
    desc: 'Site of the "House of David" inscription.',
    evidence: 'The Tel Dan Stele provides the first extra-biblical reference to the "House of David", confirming the dynasty\'s existence but as a local kingdom, not a vast empire.',
    he: {
      name: 'תל דן',
      period: 'המאה ה-9 לפנה"ס',
      desc: 'מקום הימצאה של כתובת "בית דוד".',
      evidence: 'כתובת תל דן מספקת את האזכור החוץ-מקראי הראשון ל"בית דוד", ומאשרת את קיום השושלת אך כממלכה מקומית ולא כאימפריה עצומה.'
    }
  },
  {
    id: 'megiddo',
    name: 'Megiddo',
    lat: 32.585,
    lng: 35.185,
    type: 'archaeological',
    period: 'Iron Age II',
    desc: 'Key administrative center.',
    evidence: 'The famous "Solomonic Gates" are now dated by many scholars (Finkelstein et al.) to the Omride dynasty (9th century BCE), challenging the united monarchy\'s grandeur.',
    he: {
      name: 'מגידו',
      period: 'תקופת הברזל ב\'',
      desc: 'מרכז מנהלי מרכזי.',
      evidence: '"שערי שלמה" המפורסמים מתוארכים כיום על ידי חוקרים רבים (פינקלשטיין ואחרים) לשושלת העומרית (המאה ה-9 לפנה"ס), מה שמאתגר את פאר הממלכה המאוחדת.'
    }
  },
  {
    id: 'hazor',
    name: 'Hazor',
    lat: 33.016,
    lng: 35.567,
    type: 'archaeological',
    period: 'Late Bronze Age',
    desc: 'The "head of all those kingdoms" (Joshua 11:10).',
    evidence: 'Archaeological evidence shows a massive destruction by fire in the 13th century BCE, which some associate with Joshua, though others attribute it to internal unrest or Sea Peoples.',
    he: {
      name: 'חצור',
      period: 'תקופת הברונזה המאוחרת',
      desc: '"ראש כל הממלכות האלה" (יהושע י"א:10).',
      evidence: 'ממצאים ארכיאולוגיים מראים חורבן אדיר בשריפה במאה ה-13 לפנה"ס, שיש המקשרים אותו ליהושע, אם כי אחרים מייחסים אותו למהומות פנימיות או לגויי הים.'
    }
  },
  {
    id: 'mount-ebal',
    name: 'Mount Ebal',
    lat: 32.239,
    lng: 35.272,
    type: 'archaeological',
    period: 'Iron Age I',
    desc: 'Site of Joshua\'s Altar.',
    evidence: 'A cultic site found by Adam Zertal, identified by him as Joshua\'s altar. It dates to the early Iron Age (c. 1200 BCE) and contains kosher animal bones.',
    he: {
      name: 'הר עיבל',
      period: 'תקופת הברזל א\'',
      desc: 'מקום מזבח יהושע.',
      evidence: 'אתר פולחני שנמצא על ידי אדם זרטל, וזוהה על ידו כמזבח יהושע. הוא מתוארך לתחילת תקופת הברזל (כ-1200 לפנה"ס) ומכיל עצמות בעלי חיים כשרים.'
    }
  },
  {
    id: 'lachish',
    name: 'Lachish',
    lat: 31.565,
    lng: 34.849,
    type: 'archaeological',
    period: 'Iron Age II',
    desc: 'Major Judean city.',
    evidence: 'Destroyed by Sennacherib in 701 BCE. The "Lachish Reliefs" in Nineveh depict the siege. The site contains a siege ramp and mass grave.',
    he: {
      name: 'לכיש',
      period: 'תקופת הברזל ב\'',
      desc: 'עיר יהודאית מרכזית.',
      evidence: 'נחרבה על ידי סנחריב ב-701 לפנה"ס. תבליטי לכיש בנינווה מתארים את המצור. באתר נמצאו סוללת מצור וקבר המונים.'
    }
  }
];

const EXODUS_ROUTE: RoutePoint[] = [
  { lat: 30.798, lng: 31.829 }, // Pi-Ramesses
  { lat: 30.55, lng: 32.25 },   // Succoth (approx)
  { lat: 29.5, lng: 32.7 },     // Wilderness of Sin (approx)
  { lat: 28.5, lng: 33.9 },     // Mount Sinai (Traditional - Jebel Musa)
  { lat: 29.5, lng: 34.5 },     // Ezion-Geber
  { lat: 30.645, lng: 34.421 }, // Kadesh Barnea
  { lat: 31.8700, lng: 35.4444 } // Jericho
];

export const ArchaeologicalMap = ({ t, isRtl }: { t: any, isRtl: boolean }) => {
  const [activeLayer, setActiveLayer] = useState<'all' | 'archaeological' | 'biblical' | 'anachronism'>('all');
  const [selectedLoc, setSelectedLoc] = useState<Location | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const filteredLocations = activeLayer === 'all' 
    ? LOCATIONS 
    : LOCATIONS.filter(l => l.type === activeLayer);

  return (
    <div className="flex flex-col h-[600px] bg-bg-2 border border-white/10 rounded-xl overflow-hidden shadow-2xl relative group">
      {/* Controls Overlay */}
      <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-[1000] flex flex-col gap-2`}>
        <div className="bg-bg-1/90 backdrop-blur-md p-2 rounded-lg border border-white/10 shadow-lg">
          <div className={`font-mono text-[10px] uppercase tracking-widest text-text-2 mb-2 px-2 ${isRtl ? 'text-right' : 'text-left'}`}>
            {isRtl ? 'שכבות' : 'Layers'}
          </div>
          <div className="flex flex-col gap-1">
            <button 
              onClick={() => setActiveLayer('all')}
              className={`px-3 py-1.5 rounded text-xs font-mono ${isRtl ? 'text-right' : 'text-left'} hover:bg-white/5 transition-colors ${activeLayer === 'all' ? 'text-emerald-primary bg-emerald-primary/10' : 'text-text-2'}`}
            >
              {isRtl ? 'כל האתרים' : 'ALL SITES'}
            </button>
            <button 
              onClick={() => setActiveLayer('archaeological')}
              className={`px-3 py-1.5 rounded text-xs font-mono ${isRtl ? 'text-right flex-row-reverse' : 'text-left'} hover:bg-white/5 transition-colors flex items-center gap-2 ${activeLayer === 'archaeological' ? 'text-blue-400 bg-blue-400/10' : 'text-text-2'}`}
            >
              <div className="w-2 h-2 rounded-full bg-blue-400"></div> {isRtl ? 'ארכיאולוגיה' : 'ARCHAEOLOGY'}
            </button>
            <button 
              onClick={() => setActiveLayer('biblical')}
              className={`px-3 py-1.5 rounded text-xs font-mono ${isRtl ? 'text-right flex-row-reverse' : 'text-left'} hover:bg-white/5 transition-colors flex items-center gap-2 ${activeLayer === 'biblical' ? 'text-red-400 bg-red-400/10' : 'text-text-2'}`}
            >
              <div className="w-2 h-2 rounded-full bg-red-400"></div> {isRtl ? 'מסלול מקראי' : 'BIBLICAL ROUTE'}
            </button>
            <button 
              onClick={() => setActiveLayer('anachronism')}
              className={`px-3 py-1.5 rounded text-xs font-mono ${isRtl ? 'text-right flex-row-reverse' : 'text-left'} hover:bg-white/5 transition-colors flex items-center gap-2 ${activeLayer === 'anachronism' ? 'text-orange-400 bg-orange-400/10' : 'text-text-2'}`}
            >
              <div className="w-2 h-2 rounded-full bg-orange-400"></div> {isRtl ? 'אנכרוניזמים' : 'ANACHRONISMS'}
            </button>
          </div>
        </div>

        {/* Guide Button */}
        <button 
          onClick={() => setShowGuide(!showGuide)}
          className="bg-bg-1/90 backdrop-blur-md p-2 rounded-lg border border-white/10 shadow-lg flex items-center justify-center hover:bg-white/5 transition-colors group/btn"
          title={isRtl ? "מדריך למפה" : "Map Guide"}
        >
          <Info size={18} className="text-text-2 group-hover/btn:text-emerald-primary transition-colors" />
          <span className={`text-[10px] font-mono font-bold text-text-2 group-hover/btn:text-emerald-primary transition-colors ${isRtl ? 'mr-2' : 'ml-2'}`}>
            {isRtl ? "מדריך למפה" : "GUIDE"}
          </span>
        </button>
      </div>

      {/* Guide Overlay */}
      <AnimatePresence>
        {showGuide && (
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? -20 : 20 }}
            className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'} z-[1000] bg-bg-1/95 backdrop-blur-xl border border-white/10 rounded-lg p-6 shadow-2xl max-w-sm ${isRtl ? 'text-right' : 'text-left'}`}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold font-mono uppercase tracking-wider text-emerald-primary">
                {isRtl ? 'איך לקרוא את המפה?' : 'FORENSIC MAP GUIDE'}
              </h3>
              <button onClick={() => setShowGuide(false)} className="text-text-3 hover:text-text-1">✕</button>
            </div>
            
            <div className="space-y-4 text-sm font-serif text-text-2 leading-relaxed">
              <p>
                {isRtl 
                  ? "מפה זו משמשת ככלי חקירה להשוואה בין הטקסט המקראי לממצאים בשטח:"
                  : "This map serves as an investigative tool comparing Biblical text with physical evidence:"}
              </p>
              
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-400 mt-2 shrink-0" />
                  <div>
                    <strong className="text-red-400 font-sans block text-xs uppercase tracking-wider mb-1">
                      {isRtl ? 'המסלול המקראי' : 'BIBLICAL CLAIM'}
                    </strong>
                    {isRtl 
                      ? "נתיב הנדודים המתואר בתורה. המפה מראה כיצד הוא עובר באזורים שהיו בשליטה מצרית מלאה או ריקים מאדם בתקופה הרלוונטית."
                      : "The wandering path described in the Torah. Note how it traverses areas that were under full Egyptian control or uninhabited."}
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 shrink-0" />
                  <div>
                    <strong className="text-blue-400 font-sans block text-xs uppercase tracking-wider mb-1">
                      {isRtl ? 'המציאות הארכיאולוגית' : 'ARCHAEOLOGICAL REALITY'}
                    </strong>
                    {isRtl 
                      ? "אתרים (כמו יריחו והעי) שהתנ\"ך מתאר כערים בצורות שנכבשו, אך החפירות הוכיחו שהיו נטושות או לא מבוצרות בתקופת הכיבוש."
                      : "Sites described as fortified cities that were conquered, but excavations proved were abandoned or unfortified during the alleged conquest."}
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-400 mt-2 shrink-0" />
                  <div>
                    <strong className="text-orange-400 font-sans block text-xs uppercase tracking-wider mb-1">
                      {isRtl ? 'אנכרוניזמים (כשלים בזמן)' : 'ANACHRONISMS'}
                    </strong>
                    {isRtl 
                      ? "\"טביעות אצבע\" של כתיבה מאוחרת. אלמנטים (כמו גמלים או אדום) שמוזכרים בסיפור אך הופיעו בהיסטוריה מאות שנים מאוחר יותר."
                      : "\"Fingerprints\" of late authorship. Elements (like camels or Edom) mentioned in the story but which appeared in history centuries later."}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Panel Overlay */}
      <AnimatePresence>
        {selectedLoc && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`absolute bottom-4 left-4 right-4 z-[1000] bg-bg-1/95 backdrop-blur-xl border border-white/10 rounded-lg p-6 shadow-2xl md:max-w-md md:left-auto md:right-4 ${isRtl ? 'md:left-4 md:right-auto text-right' : 'text-left'}`}
          >
            <div className={`flex justify-between items-start mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div>
                <div className={`font-mono text-[10px] uppercase tracking-widest mb-1 
                  ${selectedLoc.type === 'archaeological' ? 'text-blue-400' : 
                    selectedLoc.type === 'biblical' ? 'text-red-400' : 'text-orange-400'}`
                }>
                  {isRtl ? 
                    (selectedLoc.type === 'archaeological' ? 'אתר ארכיאולוגי' : 
                     selectedLoc.type === 'biblical' ? 'אתר מקראי' : 'אנכרוניזם') 
                    : `${selectedLoc.type} SITE`}
                </div>
                <h3 className="text-xl font-bold">
                  {isRtl && selectedLoc.he ? selectedLoc.he.name : selectedLoc.name}
                </h3>
              </div>
              <button onClick={() => setSelectedLoc(null)} className="text-text-3 hover:text-text-1">✕</button>
            </div>
            
            <div className="space-y-4">
              <div className={`flex items-center gap-2 text-xs font-mono text-text-2 bg-white/5 p-2 rounded ${isRtl ? 'flex-row-reverse' : ''}`}>
                <Calendar size={14} />
                {isRtl && selectedLoc.he ? selectedLoc.he.period : selectedLoc.period}
              </div>
              
              <p className="text-sm font-serif text-text-2 leading-relaxed">
                {isRtl && selectedLoc.he ? selectedLoc.he.desc : selectedLoc.desc}
              </p>
              
              <div className={`bg-bg-3 border-l-2 border-emerald-primary p-3 rounded-r ${isRtl ? 'border-l-0 border-r-2 rounded-r-none rounded-l' : ''}`}>
                <div className={`font-mono text-[10px] text-emerald-primary uppercase tracking-widest mb-1 flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <AlertTriangle size={12} /> {isRtl ? 'ראיות פורנזיות' : 'FORENSIC EVIDENCE'}
                </div>
                <p className="text-xs font-serif text-text-1 leading-relaxed">
                  {isRtl && selectedLoc.he ? selectedLoc.he.evidence : selectedLoc.evidence}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MapContainer 
        center={[31.0, 35.0]} 
        zoom={7} 
        style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
        zoomControl={false}
      >
        <LayersControl position="bottomleft">
          <LayersControl.BaseLayer checked name={isRtl ? "מפה כהה" : "Dark Map"}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name={isRtl ? "לוויין" : "Satellite"}>
            <TileLayer
              attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          </LayersControl.BaseLayer>
        </LayersControl>
        
        <ZoomControl position="bottomright" />
        
        {/* Biblical Route Line */}
        {(activeLayer === 'all' || activeLayer === 'biblical') && (
          <Polyline 
            positions={EXODUS_ROUTE.map(p => [p.lat, p.lng])}
            pathOptions={{ color: '#ef4444', weight: 2, dashArray: '5, 10', opacity: 0.6 }}
          />
        )}

        {filteredLocations.map(loc => (
          <Marker 
            key={loc.id} 
            position={[loc.lat, loc.lng]}
            icon={
              loc.type === 'archaeological' ? siteIcon : 
              loc.type === 'biblical' ? biblicalIcon : anachronismIcon
            }
            eventHandlers={{
              click: () => setSelectedLoc(loc)
            }}
          >
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

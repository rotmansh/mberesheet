import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Artifact } from '../data/modules';
import { X, ZoomIn, MapPin, Clock, Camera, ExternalLink } from 'lucide-react';

interface ArtifactViewerProps {
  artifacts: Artifact[];
  accent: string;
  t: any;
  isRtl: boolean;
}

export const ArtifactViewer: React.FC<ArtifactViewerProps> = ({ artifacts, accent, t, isRtl }) => {
  const [selected, setSelected] = useState<Artifact | null>(null);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artifacts.map(art => (
          <motion.div 
            key={art.id} 
            whileHover={{ y: -5 }} 
            onClick={() => setSelected(art)} 
            className="bg-bg-2 border border-white/5 rounded-xl overflow-hidden cursor-pointer group relative"
          >
            <div className="aspect-video overflow-hidden bg-black relative">
              <img 
                src={art.image} 
                alt={art.name} 
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                <span className="font-serif font-bold text-lg text-white">{art.name}</span>
                <ZoomIn className={`text-${accent === 'em' ? 'emerald' : 'blue'}-primary opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8" 
            onClick={() => setSelected(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }} 
              onClick={e => e.stopPropagation()} 
              className="bg-bg-1 border border-white/10 rounded-2xl overflow-hidden max-w-6xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl"
            >
              <div className="shrink-0 md:flex-1 bg-black relative flex items-center justify-center h-[300px] md:h-auto min-h-[300px] md:min-h-0">
                <img 
                  src={selected.image} 
                  alt={selected.name} 
                  className="max-w-full max-h-[50vh] md:max-h-[90vh] object-contain" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div className={`flex-1 w-full md:w-96 bg-bg-2 p-6 md:p-8 flex flex-col border-t md:border-t-0 md:border-${isRtl ? 'r' : 'l'} border-white/5 overflow-y-auto min-h-0`}>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-serif font-bold">{selected.name}</h3>
                  <button onClick={() => setSelected(null)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>
                <div className="space-y-6 flex-1">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 text-text-2">
                      <Clock size={16} className={`mt-1 text-${accent === 'em' ? 'emerald' : 'blue'}-primary shrink-0`} />
                      <div>
                        <div className="text-[10px] font-mono tracking-widest uppercase opacity-50">{t.dating}</div>
                        <div className="font-medium">{selected.dating}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-text-2">
                      <MapPin size={16} className={`mt-1 text-${accent === 'em' ? 'emerald' : 'blue'}-primary shrink-0`} />
                      <div>
                        <div className="text-[10px] font-mono tracking-widest uppercase opacity-50">{t.location}</div>
                        <div className="font-medium">{selected.location}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-text-2">
                      <Camera size={16} className={`mt-1 text-${accent === 'em' ? 'emerald' : 'blue'}-primary shrink-0`} />
                      <div>
                        <div className="text-[10px] font-mono tracking-widest uppercase opacity-50">{t.credit}</div>
                        <div className="font-medium text-xs">{selected.credit}</div>
                      </div>
                    </div>
                  </div>
                  <div className="h-px w-full bg-white/5" />
                  <div>
                    <div className="text-[10px] font-mono tracking-widest uppercase opacity-50 mb-2">{t.forensicAnalysis || 'ANALYSIS'}</div>
                    <p className="text-sm text-text-2 leading-relaxed">{selected.desc}</p>
                  </div>
                  {selected.link && (
                    <div className="pt-4 mt-auto">
                      <a 
                        href={selected.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center w-full gap-2 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors border border-white/10 hover:border-${accent === 'em' ? 'emerald' : 'blue'}-primary/50 text-${accent === 'em' ? 'emerald' : 'blue'}-primary`}
                      >
                        <ExternalLink size={16} />
                        {isRtl ? 'למידע נוסף' : 'Learn More'}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

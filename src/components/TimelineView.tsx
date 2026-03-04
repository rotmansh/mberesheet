import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TimelineEvent } from '../data/modules';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface TimelineViewProps {
  events: TimelineEvent[];
  isRTL?: boolean;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ events, isRTL = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Sort events by year
  const sortedEvents = [...events].sort((a, b) => a.year - b.year);

  // Determine range
  const minYear = Math.min(...events.map(e => e.year)) - 100;
  const maxYear = Math.max(...events.map(e => e.year)) + 100;
  const totalYears = maxYear - minYear;

  // Scale factor: pixels per year
  const pixelsPerYear = 4; 
  const timelineWidth = totalYears * pixelsPerYear;

  const getPosition = (year: number) => {
    return (year - minYear) * pixelsPerYear;
  };

  const checkScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = containerRef.current.clientWidth * 0.75;
      containerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative w-full group">
      <div 
        className="w-full overflow-x-auto bg-neutral-900 py-12 custom-scrollbar" 
        ref={containerRef}
        onScroll={checkScroll}
      >
      <div 
        className="relative h-[600px] mx-auto"
        style={{ width: `${timelineWidth}px`, minWidth: '100%' }}
      >
        {/* Central Axis */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-neutral-700 transform -translate-y-1/2"></div>

        {/* Year Markers */}
        {Array.from({ length: Math.ceil(totalYears / 100) + 1 }).map((_, i) => {
          const year = minYear + i * 100;
          const left = getPosition(year);
          return (
            <div 
              key={year} 
              className="absolute top-1/2 transform -translate-y-1/2 flex flex-col items-center"
              style={{ left: `${left}px` }}
            >
              <div className="w-0.5 h-4 bg-neutral-600"></div>
              <span className="mt-2 text-xs text-neutral-500 font-mono">
                {Math.abs(year)} {year < 0 ? (isRTL ? 'לפנה"ס' : 'BCE') : (isRTL ? 'לספירה' : 'CE')}
              </span>
            </div>
          );
        })}

        {/* Events */}
        {sortedEvents.map((event, index) => {
          const left = getPosition(event.year);
          const isTop = event.side === 'top';
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: isTop ? -20 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`absolute w-64 p-4 rounded-xl border backdrop-blur-sm cursor-pointer hover:z-10 transition-all duration-300
                ${isTop 
                  ? 'bottom-[55%] border-red-500/30 bg-red-950/40 hover:bg-red-900/60' 
                  : 'top-[55%] border-blue-500/30 bg-blue-950/40 hover:bg-blue-900/60'
                }
              `}
              style={{ left: `${left}px`, transform: 'translateX(-50%)' }}
            >
              {/* Connector Line */}
              <div 
                className={`absolute left-1/2 w-0.5 h-10 bg-current opacity-50
                  ${isTop ? 'top-full bg-red-500' : 'bottom-full bg-blue-500'}
                `}
              ></div>
              
              {/* Dot on Axis */}
              <div 
                className={`absolute left-1/2 w-3 h-3 rounded-full transform -translate-x-1/2
                  ${isTop ? 'top-[calc(100%+40px)] bg-red-500' : 'bottom-[calc(100%+40px)] bg-blue-500'}
                `}
              ></div>

              <div className={`flex flex-col gap-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                <span className={`text-xs font-bold tracking-wider uppercase
                  ${isTop ? 'text-red-400' : 'text-blue-400'}
                `}>
                  {event.dateDisplay}
                </span>
                <h3 className={`font-serif text-lg leading-tight
                  ${isTop ? 'text-red-100' : 'text-blue-100'}
                `}>
                  {event.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mt-1">
                  {event.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
      </div>
    </div>
  );
};

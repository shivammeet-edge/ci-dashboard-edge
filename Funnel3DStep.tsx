
import React from 'react';

interface Funnel3DStepProps {
  widthTop: string;
  widthBottom: string;
  color: string;
  count: string;
  label: string;
  isLast?: boolean;
}

const Funnel3DStep: React.FC<Funnel3DStepProps> = ({ widthTop, widthBottom, color, count, label, isLast }) => (
  <div className="relative flex flex-col items-center -mt-6 first:mt-0 group z-10">
     <div className="absolute right-[55%] md:right-[60%] top-1/2 -translate-y-1/2 flex items-center gap-3 z-20 whitespace-nowrap">
       <div className="text-right"><div className="text-white font-bold text-lg">{count}</div><div className="text-[10px] uppercase tracking-widest text-slate-500">{label}</div></div>
       <div className="w-8 md:w-12 h-px border-t border-dashed border-slate-600"></div>
     </div>
     <div className="relative flex flex-col items-center">
        <div className="h-8 rounded-[50%] bg-gradient-to-r from-white/10 to-white/5 border border-white/10 z-20 relative shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]" style={{ width: widthTop, background: color }} />
        <div className="h-24 z-10 relative -mt-4 backdrop-blur-sm border-x border-white/5" style={{ width: widthTop, background: `linear-gradient(180deg, ${color} 0%, rgba(15,23,42,0.8) 100%)`, clipPath: `polygon(0% 0%, 100% 0%, ${50 + (parseInt(widthBottom)/parseInt(widthTop))*50}% 100%, ${50 - (parseInt(widthBottom)/parseInt(widthTop))*50}% 100%)` }} />
        {!isLast && <div className="absolute bottom-0 h-4 rounded-[50%] z-20" style={{ width: widthBottom, background: color, filter: 'brightness(0.7)' }} />}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-80 group-hover:opacity-100 transition-opacity"><div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></div></div>
     </div>
  </div>
);

export default Funnel3DStep;


import React from 'react';
import type { Competitor } from '../../types';

const CompetitorRow: React.FC<Competitor> = ({ name, hired, speed }) => (
  <div className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors group">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-xs group-hover:text-white group-hover:bg-blue-600 transition-colors">{name.charAt(0)}</div>
      <div><h5 className="text-sm font-medium text-white">{name}</h5><span className="text-xs text-slate-500">NxtWave Edge Partner</span></div>
    </div>
    <div className="text-right grid grid-cols-2 gap-8">
      <div><p className="text-xs text-slate-500">Feb Hires</p><p className="text-sm font-bold text-white">{hired}</p></div>
      <div><p className="text-xs text-slate-500">Avg Speed</p><p className="text-sm font-bold text-blue-400">{speed}</p></div>
    </div>
  </div>
);

export default CompetitorRow;


import React from 'react';
import { Users } from 'lucide-react';
import type { Stack } from '../../types';

interface StackCardProps {
  stack: Stack;
}

const StackCard: React.FC<StackCardProps> = ({ stack }) => (
  <div className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors">
    <div className="flex justify-between items-start mb-2">
      <h4 className="font-bold text-white text-sm">{stack.name}</h4>
      <div className="flex items-center gap-1.5 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
         <Users className="w-3 h-3 text-blue-400" />
         <span className="text-[10px] font-medium text-blue-300">{stack.available}</span>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 mt-3 border-t border-white/5 pt-2">
      <div>
        <p className="text-[10px] text-slate-500 uppercase tracking-wider">Avg CTC</p>
        <p className="text-xs font-medium text-white mt-0.5">{stack.avgCtc}</p>
      </div>
      <div className="text-right">
        <p className="text-[10px] text-slate-500 uppercase tracking-wider">Fill Time</p>
        <p className="text-xs font-medium text-green-400 mt-0.5">{stack.fillTime}</p>
      </div>
    </div>
  </div>
);

export default StackCard;

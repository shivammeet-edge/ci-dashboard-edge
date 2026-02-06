
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { THEME } from '../../constants';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subtext?: string;
  highlight?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, label, value, subtext, highlight = false }) => (
  <div className={`p-6 rounded-xl border backdrop-blur-md transition-all duration-300 hover:scale-[1.02] ${THEME.cardBg} ${highlight ? 'border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.15)]' : THEME.cardBorder}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${highlight ? 'bg-blue-500/10' : 'bg-white/5'}`}>
        <Icon className={`w-6 h-6 ${highlight ? THEME.primary : THEME.textMuted}`} />
      </div>
      {highlight && <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-1 rounded">Top 0.1% Talent</span>}
    </div>
    <h3 className={`text-3xl font-bold mb-1 ${THEME.textMain}`}>{value}</h3>
    <p className={`text-sm font-medium ${THEME.textMuted}`}>{label}</p>
    {subtext && <p className={`text-xs mt-3 ${highlight ? 'text-blue-300' : 'text-slate-500'}`}>{subtext}</p>}
  </div>
);

export default StatCard;

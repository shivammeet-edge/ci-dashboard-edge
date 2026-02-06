
import React from 'react';
import { Users, GraduationCap, Briefcase, Lock } from 'lucide-react';
import type { Candidate } from '../../types';

interface CandidateCardProps {
  candidate: Candidate;
  onViewProfile: (candidate: Candidate) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, onViewProfile }) => {
  return (
    <div className="group relative bg-[#111827]/60 backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border border-white/10 text-white font-bold text-lg shadow-inner">
            <Users className="w-6 h-6 text-slate-400" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              {candidate.id}
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wide">
                Verified
              </span>
            </h3>
            <p className="text-slate-400 text-sm">{candidate.role}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[#00FFA3] font-bold text-2xl leading-none">{candidate.score}/100</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider">Edge Score</div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-2">
          <GraduationCap className="w-4 h-4 text-slate-500 mt-0.5" />
          <div>
            <p className="text-white text-sm font-medium">{candidate.college}</p>
            <p className="text-xs text-slate-500">Top 100 NIRF College</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {candidate.stack.map((tech, idx) => (
            <span key={idx} className="px-2 py-1 rounded bg-[#1A2333] border border-white/10 text-xs text-blue-200">
              {tech}
            </span>
          ))}
        </div>

        <div className="p-3 bg-white/5 rounded-lg border border-white/5">
          <p className="text-xs text-slate-300 leading-relaxed flex gap-2">
            <Briefcase className="w-3 h-3 text-slate-500 mt-0.5 flex-shrink-0" />
            {candidate.project}
          </p>
        </div>
      </div>

      <div className="h-px w-full bg-white/10 my-4"></div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00FFA3] animate-pulse"></div>
          <span className="text-xs text-[#00FFA3] font-medium">{candidate.availability}</span>
        </div>
        <button 
          onClick={() => onViewProfile(candidate)}
          className="flex items-center gap-1.5 text-blue-400 text-xs font-bold hover:text-white transition-colors group-hover:underline decoration-blue-500/30 underline-offset-4"
        >
          View Full Profile <Lock className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;

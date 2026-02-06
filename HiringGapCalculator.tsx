
import React, { useState } from 'react';
import { Calculator, Building2, Globe2, Coins } from 'lucide-react';
import { THEME } from '../../constants';

const HiringGapCalculator = () => {
  const [hires, setHires] = useState(5);
  const [method, setMethod] = useState('campus'); 

  const CAMPUS = { logistics: 200000, assessment: 22500, interview: 20000, doc: 3500, totalPerHire: 235000 };
  const OFF_CAMPUS = { portal: 75000, screening: 30000, assessment: 35000, interview: 12500, totalPerHire: 155000 };
  const EDGE_OPS_COST = 5000; 

  const currentConfig = method === 'campus' ? CAMPUS : OFF_CAMPUS;
  const traditionalCost = currentConfig.totalPerHire * hires;
  const edgeCost = EDGE_OPS_COST * hires;
  const savings = traditionalCost - edgeCost;

  return (
    <div className={`mt-8 rounded-2xl border ${THEME.cardBorder} bg-gradient-to-r from-[#0B1221] to-[#1e3a8a]/10 overflow-hidden`}>
      <div className="p-8 pb-4">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-500" />
              Operational Cost Saver
            </h3>
            <div className="space-y-6">
              <div className="flex bg-[#050A15] p-1 rounded-lg border border-white/10">
                <button onClick={() => setMethod('campus')} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${method === 'campus' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}><Building2 className="w-4 h-4" /> Campus Hiring</button>
                <button onClick={() => setMethod('off-campus')} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${method === 'off-campus' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}><Globe2 className="w-4 h-4" /> Off-Campus</button>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-4 flex justify-between"><span>Number of Hires Planned</span><span className="text-white font-bold">{hires} Engineers</span></label>
                <input type="range" min="1" max="50" value={hires} onChange={(e) => setHires(parseInt(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" />
              </div>
              <div className="bg-white/5 rounded-xl p-4 space-y-3 border border-white/5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{method === 'campus' ? 'Traditional Campus Costs' : 'Traditional Off-Campus Costs'} (Per Hire)</p>
                <div className="flex justify-between text-sm font-bold text-white"><span>Total Cost Per Hire</span><span>₹{(currentConfig.totalPerHire / 100000).toFixed(2)} Lakh</span></div>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-blue-500/5 rounded-2xl border border-blue-500/20 p-8 relative overflow-hidden text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
              <p className="text-slate-400 text-sm mb-2 uppercase tracking-widest font-bold">Projected Operational Savings</p>
              <h4 className="text-5xl font-bold text-white mb-2 tracking-tight">₹ {(savings / 100000).toFixed(2)} Lakh</h4>
              <p className="text-green-400 text-sm font-medium mb-8 flex items-center justify-center gap-2"><Coins className="w-4 h-4" /> Save {(savings / traditionalCost * 100).toFixed(0)}% on operational waste</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HiringGapCalculator;

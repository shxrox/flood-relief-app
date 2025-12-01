import React from 'react';

const StatsGrid = ({ sosRequests, rescueTeams }) => {
  return (
    <div className="grid grid-cols-2 gap-3 mb-2">
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center hover:border-red-200 transition-colors group">
        <div className="text-3xl font-black text-red-500 group-hover:scale-110 transition-transform">
            {sosRequests.filter(r => r.status === 'open').length}
        </div>
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Pending SOS</div>
      </div>
      
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center hover:border-emerald-200 transition-colors group">
        <div className="text-3xl font-black text-emerald-500 group-hover:scale-110 transition-transform">
            {rescueTeams.filter(t => t.status === 'idle').length}
        </div>
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Teams Ready</div>
      </div>
    </div>
  );
};

export default StatsGrid;
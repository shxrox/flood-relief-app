import React from 'react';

const LiveFeed = ({ sosRequests }) => {
  return (
    <div className="flex-1 flex flex-col">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 pl-1">Recent Activities</h3>
      <div className="space-y-3 overflow-y-auto pr-2 pb-4">
        {sosRequests.map((request) => (
          <div 
            key={request._id} 
            className={`
                group p-4 rounded-xl border transition-all duration-200 
                ${request.status === 'assigned' 
                    ? 'bg-slate-50 border-slate-100 opacity-75' 
                    : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200'
                }
            `}
          >
            <div className="flex justify-between items-start mb-2">
              <span 
                className={`
                    text-[10px] font-extrabold px-2 py-1 rounded-md tracking-wide
                    ${request.severity === 'critical' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}
                `}
              >
                {request.severity.toUpperCase()}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {new Date(request.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            
            <p className="text-sm text-slate-700 font-medium leading-relaxed mb-2">
                {request.description}
            </p>

            <div className="flex justify-between items-center pt-2 border-t border-slate-50">
               <span className="text-[10px] text-slate-400">ID: {request._id.slice(-6)}</span>
               {request.status === 'assigned' && (
                   <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                       <span>✓</span> Dispatched
                   </span>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveFeed;
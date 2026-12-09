import React from 'react';

export default function RiskAgentsGrid({ activeAudit, setHighlightedPhrase }) {
  if (!activeAudit) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Commercial Agent */}
      <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-[#1f2937] pb-2">
          <span className="text-xs font-bold tracking-wide text-amber-400 uppercase">Commercial</span>
          <span className="text-xs font-mono font-bold px-1.5 py-0.5 bg-[#090d16] border border-[#1f2937] rounded text-white">
            {activeAudit.agentOne?.computedScore || 0}
          </span>
        </div>
        <p className="text-xs text-[#9ca3af] leading-relaxed whitespace-pre-wrap min-h-[80px]">
          {activeAudit.agentOne?.summary || 'No breakdown logged.'}
        </p>
        <div>
          <h5 className="text-[9px] font-bold uppercase tracking-wider text-[#4b5563] mb-1.5">Exposure Highlights</h5>
          <ul className="text-[10px] space-y-1 text-slate-300 font-mono">
            {activeAudit.agentOne?.riskyPhrases?.map((p, idx) => (
              <li 
                key={idx} onClick={() => setHighlightedPhrase(p)}
                className="bg-[#090d16] p-1.5 rounded border border-[#1f2937] hover:border-blue-500/60 hover:text-white cursor-pointer transition-all truncate"
                title="Click to view phrase highlighted red inside the source inspector above"
              >
                ⚠ "{p}"
              </li>
            )) || <li className="italic text-[#4b5563]">None logged</li>}
          </ul>
        </div>
      </div>

      {/* Compliance Agent */}
      <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-[#1f2937] pb-2">
          <span className="text-xs font-bold tracking-wide text-emerald-400 uppercase">Compliance</span>
          <span className="text-xs font-mono font-bold px-1.5 py-0.5 bg-[#090d16] border border-[#1f2937] rounded text-white">
            {activeAudit.agentTwo?.computedScore || 0}
          </span>
        </div>
        <p className="text-xs text-[#9ca3af] leading-relaxed whitespace-pre-wrap min-h-[80px]">
          {activeAudit.agentTwo?.summary || 'No breakdown logged.'}
        </p>
        <div>
          <h5 className="text-[9px] font-bold uppercase tracking-wider text-[#4b5563] mb-1.5">Compliance Gaps</h5>
          <ul className="text-[10px] space-y-1 text-slate-300 font-mono">
            {activeAudit.agentTwo?.riskyPhrases?.map((p, idx) => (
              <li 
                key={idx} onClick={() => setHighlightedPhrase(p)}
                className="bg-[#090d16] p-1.5 rounded border border-[#1f2937] hover:border-blue-500/60 hover:text-white cursor-pointer transition-all truncate"
                title="Click to view phrase highlighted red inside the source inspector above"
              >
                ⚠ "{p}"
              </li>
            )) || <li className="italic text-[#4b5563]">None logged</li>}
          </ul>
        </div>
      </div>

      {/* Adversarial Counsel */}
      <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-[#1f2937] pb-2">
          <span className="text-xs font-bold tracking-wide text-red-400 uppercase">Adversarial</span>
          <span className="text-xs font-mono font-bold px-1.5 py-0.5 bg-[#090d16] border border-[#1f2937] rounded text-white">
            {activeAudit.agentThree?.computedScore || 0}
          </span>
        </div>
        <p className="text-xs text-[#9ca3af] leading-relaxed whitespace-pre-wrap min-h-[80px]">
          {activeAudit.agentThree?.summary || 'No breakdown logged.'}
        </p>
        <div>
          <h5 className="text-[9px] font-bold uppercase tracking-wider text-[#4b5563] mb-1.5">Hidden Traps</h5>
          <ul className="text-[10px] space-y-1 text-slate-300 font-mono">
            {activeAudit.agentThree?.riskyPhrases?.map((p, idx) => (
              <li 
                key={idx} onClick={() => setHighlightedPhrase(p)}
                className="bg-[#090d16] p-1.5 rounded border border-[#1f2937] hover:border-blue-500/60 hover:text-white cursor-pointer transition-all truncate"
                title="Click to view phrase highlighted red inside the source inspector above"
              >
                ⚠ "{p}"
              </li>
            )) || <li className="italic text-[#4b5563]">None logged</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

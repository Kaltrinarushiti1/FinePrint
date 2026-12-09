import React from 'react';

export default function AuditHistory({
  audits,
  activeAudit,
  setActiveAudit,
  handleDeleteAudit,
  isAdminView,
  analytics
}) {
  return (
    <>
      {/*Audit Logs History*/}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#4b5563] mb-2">
            Logs History
          </h3>
          {audits.length === 0 ? (
            <p className="text-xs text-[#4b5563] italic">No prior records logged.</p>
          ) : (
            <div className="space-y-1">
              {audits.map((item) => (
                <div
                  key={item._id}
                  onClick={() => {
                    if (!isAdminView) {
                      setActiveAudit(item);
                    }
                  }}
                  className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs transition-colors ${activeAudit?._id === item._id && !isAdminView
                      ? 'bg-blue-600/20 border border-blue-500/40 text-white'
                      : 'hover:bg-[#1f2937] text-[#9ca3af]'
                    }`}
                >
                  <span className="truncate max-w-[140px] font-medium">
                    {item.documentName || 'Unnamed Contract'}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteAudit(item._id, e);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-[#4b5563] hover:text-red-400 transition-opacity px-1"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {analytics && (
        <div className="border-t border-[#1f2937] pt-4 mt-2 space-y-2">
          <h4 className="text-[9px] font-bold uppercase tracking-widest text-[#4b5563]">
            System Metrics
          </h4>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-[#090d16] p-2 rounded border border-[#1f2937]">
              <div className="text-[10px] text-[#9ca3af]">Total Files</div>
              <div className="text-sm font-bold text-white">{analytics.totalAudits || 0}</div>
            </div>
            <div className="bg-[#090d16] p-2 rounded border border-[#1f2937]">
              <div className="text-[10px] text-[#9ca3af]">Avg Risk</div>
              <div className="text-sm font-bold text-blue-400">{analytics.averageRiskScore || 0}%</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
